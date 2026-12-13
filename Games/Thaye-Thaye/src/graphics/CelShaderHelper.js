import * as THREE from "three";

let sharedGradientMap = null;
let sharedEdgeMat = null;
let sharedSkinnedOutlineMat = null;
const outlineGeoCache = new WeakMap();

export function getToonGradientMap() {
  if (sharedGradientMap) return sharedGradientMap;
  // 3-band crisp cel-shading ramp (deep shadow, clean midtone, bright highlight)
  const data = new Uint8Array([
    112, 112, 112, 255,
    182, 182, 182, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  sharedGradientMap = tex;
  return tex;
}

export function toToonMaterial(origMat, opts = {}) {
  const color = origMat?.color ? origMat.color.clone() : new THREE.Color(0xcccccc);
  const origIntensity = origMat?.emissiveIntensity ?? 1.0;
  const rawEmissive = !opts.ignoreEmissive && origIntensity > 0.01 && origMat?.emissive
    ? origMat.emissive.clone()
    : new THREE.Color(0x000000);
  const hasEmissive = rawEmissive.r > 0.02 || rawEmissive.g > 0.02 || rawEmissive.b > 0.02;

  const mat = new THREE.MeshToonMaterial({
    name: origMat?.name || "",
    color,
    gradientMap: getToonGradientMap(),
    emissive: rawEmissive,
    emissiveIntensity: hasEmissive ? (opts.emissiveIntensity ?? 1.45) : 0,
    transparent: origMat?.transparent ?? false,
    opacity: origMat?.opacity ?? 1.0,
    side: origMat?.side ?? THREE.FrontSide,
  });
  return mat;
}

export function getInkEdgeMaterial() {
  if (sharedEdgeMat) return sharedEdgeMat;
  sharedEdgeMat = new THREE.LineBasicMaterial({
    color: 0x0b0f17,
    transparent: true,
    opacity: 0.85,
  });
  return sharedEdgeMat;
}

/**
 * Adds crisp comic-book ink line edges onto a static or rigid mesh.
 */
export function addInkEdges(mesh, thresholdAngle = 24) {
  if (!mesh?.geometry) return;
  const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const lines = new THREE.LineSegments(edgesGeo, getInkEdgeMaterial());
  lines.name = `${mesh.name}_InkEdges`;
  lines.renderOrder = 1;
  mesh.add(lines);
}

export function buildSmoothOutlineGeometry(srcGeo) {
  const geo = srcGeo.clone();
  geo.clearGroups();
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  if (!pos || !norm) return geo;

  const accum = new Map();
  const keys = new Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const key = `${Math.round(pos.getX(i) * 1000)}_${Math.round(pos.getY(i) * 1000)}_${Math.round(pos.getZ(i) * 1000)}`;
    keys[i] = key;
    let v = accum.get(key);
    if (!v) {
      v = [0, 0, 0];
      accum.set(key, v);
    }
    v[0] += norm.getX(i);
    v[1] += norm.getY(i);
    v[2] += norm.getZ(i);
  }

  const smooth = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const v = accum.get(keys[i]);
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    smooth[i * 3] = v[0] / len;
    smooth[i * 3 + 1] = v[1] / len;
    smooth[i * 3 + 2] = v[2] / len;
  }
  geo.setAttribute("normal", new THREE.BufferAttribute(smooth, 3));
  return geo;
}

export function getSkinnedOutlineMaterial(outlineWidth = 0.0055) {
  if (!sharedSkinnedOutlineMat) {
    sharedSkinnedOutlineMat = new THREE.MeshBasicMaterial({
      color: 0x0a0d14,
      side: THREE.BackSide,
    });
    sharedSkinnedOutlineMat.onBeforeCompile = (shader) => {
      shader.uniforms.uOutlineWidth = { value: outlineWidth };
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nuniform float uOutlineWidth;"
        )
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
          vec3 viewNorm = normalize( transformedNormal );
          vec4 clipNorm = projectionMatrix * vec4( viewNorm, 0.0 );
          vec2 offsetDir = length( clipNorm.xy ) > 0.0001 ? normalize( clipNorm.xy ) : vec2( 0.0, 1.0 );
          gl_Position.xy += offsetDir * uOutlineWidth * gl_Position.w;`
        );
    };
  }
  return sharedSkinnedOutlineMat;
}

/**
 * Adds a view-space extruded BackSide ink outline SkinnedMesh sharing the character's skeleton.
 */
export function addSkinnedInkOutline(skinnedMesh, outlineWidth = 0.0065) {
  const mat = getSkinnedOutlineMaterial(outlineWidth);

  let outlineGeo = outlineGeoCache.get(skinnedMesh.geometry);
  if (!outlineGeo) {
    outlineGeo = buildSmoothOutlineGeometry(skinnedMesh.geometry);
    outlineGeoCache.set(skinnedMesh.geometry, outlineGeo);
  }
  const outlineMesh = new THREE.SkinnedMesh(outlineGeo, mat);
  outlineMesh.name = `${skinnedMesh.name}_Outline`;
  outlineMesh.position.copy(skinnedMesh.position);
  outlineMesh.quaternion.copy(skinnedMesh.quaternion);
  outlineMesh.scale.copy(skinnedMesh.scale);
  outlineMesh.frustumCulled = false;
  outlineMesh.castShadow = false;
  outlineMesh.receiveShadow = false;
  outlineMesh.bind(skinnedMesh.skeleton, skinnedMesh.bindMatrix);
  if (skinnedMesh.parent) {
    skinnedMesh.parent.add(outlineMesh);
  }
  return outlineMesh;
}

/**
 * Merges an array of `{ geo, matrix }` static meshes into a single non-indexed BufferGeometry,
 * preserving correct winding order under negative-determinant transforms.
 */
export function mergeStaticGeometries(parts) {
  const expanded = [];
  let totalVerts = 0;
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  const normMat = new THREE.Matrix3();

  for (const { geo, matrix } of parts) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const idx = geo.index;
    const count = idx ? idx.count : pos.count;
    const pArr = new Float32Array(count * 3);
    const nArr = new Float32Array(count * 3);
    const flipWinding = matrix.determinant() < 0;
    normMat.getNormalMatrix(matrix);

    if (flipWinding) {
      for (let i = 0; i < count; i += 3) {
        const srcIndices = [
          idx ? idx.getX(i) : i,
          idx ? idx.getX(i + 2) : i + 2,
          idx ? idx.getX(i + 1) : i + 1,
        ];
        for (let k = 0; k < 3; k++) {
          const vi = srcIndices[k];
          const dst = i + k;
          v.fromBufferAttribute(pos, vi).applyMatrix4(matrix);
          pArr[dst * 3] = v.x;
          pArr[dst * 3 + 1] = v.y;
          pArr[dst * 3 + 2] = v.z;
          if (norm) {
            n.fromBufferAttribute(norm, vi).applyMatrix3(normMat).normalize();
            nArr[dst * 3] = n.x;
            nArr[dst * 3 + 1] = n.y;
            nArr[dst * 3 + 2] = n.z;
          }
        }
      }
    } else {
      for (let i = 0; i < count; i++) {
        const vi = idx ? idx.getX(i) : i;
        v.fromBufferAttribute(pos, vi).applyMatrix4(matrix);
        pArr[i * 3] = v.x;
        pArr[i * 3 + 1] = v.y;
        pArr[i * 3 + 2] = v.z;
        if (norm) {
          n.fromBufferAttribute(norm, vi).applyMatrix3(normMat).normalize();
          nArr[i * 3] = n.x;
          nArr[i * 3 + 1] = n.y;
          nArr[i * 3 + 2] = n.z;
        }
      }
    }
    expanded.push({ pArr, nArr, count });
    totalVerts += count;
  }

  const outPos = new Float32Array(totalVerts * 3);
  const outNorm = new Float32Array(totalVerts * 3);
  let off = 0;
  for (const e of expanded) {
    outPos.set(e.pArr, off);
    outNorm.set(e.nArr, off);
    off += e.count * 3;
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(outPos, 3));
  merged.setAttribute("normal", new THREE.BufferAttribute(outNorm, 3));
  return merged;
}

/**
 * Merges transformed EdgesGeometry vertex buffers from `{ geo, matrix, threshold }` parts
 * into a single LineSegments BufferGeometry.
 */
export function mergeStaticEdges(parts) {
  const chunks = [];
  let totalFloats = 0;
  const v = new THREE.Vector3();

  for (const { geo, matrix, threshold = 26 } of parts) {
    const eGeo = new THREE.EdgesGeometry(geo, threshold);
    const pos = eGeo.attributes.position;
    if (pos && pos.count > 0) {
      const arr = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(matrix);
        arr[i * 3] = v.x;
        arr[i * 3 + 1] = v.y;
        arr[i * 3 + 2] = v.z;
      }
      chunks.push(arr);
      totalFloats += arr.length;
    }
    eGeo.dispose();
  }

  const out = new Float32Array(totalFloats);
  let off = 0;
  for (const arr of chunks) {
    out.set(arr, off);
    off += arr.length;
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(out, 3));
  return merged;
}

export function getMaterialSignature(mat, extraKey = "") {
  const c = mat?.color ? mat.color.getHexString() : "cccccc";
  const em = (mat?.emissiveIntensity ?? 1.0) > 0.01 && mat?.emissive ? mat.emissive.getHexString() : "000000";
  const ei = em !== "000000" ? (mat?.emissiveIntensity ?? 1.0).toFixed(2) : "0";
  const op = (mat?.opacity ?? 1.0).toFixed(2);
  const tr = mat?.transparent ? "1" : "0";
  const sd = mat?.side ?? THREE.FrontSide;
  return `${c}_${em}_${ei}_${op}_${tr}_${sd}_${extraKey}`;
}
