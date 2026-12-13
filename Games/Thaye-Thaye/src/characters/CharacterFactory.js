import * as THREE from "three";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import {
  getToonGradientMap,
  buildSmoothOutlineGeometry,
  getSkinnedOutlineMaterial,
} from "../graphics/CelShaderHelper.js";

export const BOT_PALETTES = [
  {
    name: "CRIMSON",
    hex: "#ef4444",
    color: 0xef4444,
    armor: 0xdc2626,
    visor: 0xff5a36,
  },
  {
    name: "COBALT",
    hex: "#3b82f6",
    color: 0x3b82f6,
    armor: 0x2563eb,
    visor: 0x38e8ff,
  },
  {
    name: "TOXIC",
    hex: "#84cc16",
    color: 0x84cc16,
    armor: 0x65a30d,
    visor: 0xbef264,
  },
  {
    name: "SOLAR",
    hex: "#fb923c",
    color: 0xfb923c,
    armor: 0xea580c,
    visor: 0xfde047,
  },
];

export const MP_PALETTES = [
  {
    name: "CYAN",
    hex: "#24d8ff",
    color: 0x24d8ff,
    armor: 0xfacc15,
    visor: 0x1ee8ff,
  },
  ...BOT_PALETTES,
];

export const LIMB_ZONES = {
  head: {
    bones: ["mixamorigHead", "mixamorigHeadTop_End"],
    rootBone: "mixamorigHead",
    stumpParent: "mixamorigNeck",
    radius: 0.11,
  },
  leftArm: {
    bones: [
      "mixamorigLeftArm",
      "mixamorigLeftForeArm",
      "mixamorigLeftHand",
      "mixamorigLeftHandThumb1",
      "mixamorigLeftHandThumb2",
      "mixamorigLeftHandThumb3",
      "mixamorigLeftHandThumb4",
      "mixamorigLeftHandIndex1",
      "mixamorigLeftHandIndex2",
      "mixamorigLeftHandIndex3",
      "mixamorigLeftHandIndex4",
    ],
    rootBone: "mixamorigLeftArm",
    stumpParent: "mixamorigLeftShoulder",
    radius: 0.068,
  },
  rightArm: {
    bones: [
      "mixamorigRightArm",
      "mixamorigRightForeArm",
      "mixamorigRightHand",
      "mixamorigRightHandThumb1",
      "mixamorigRightHandThumb2",
      "mixamorigRightHandThumb3",
      "mixamorigRightHandThumb4",
      "mixamorigRightHandIndex1",
      "mixamorigRightHandIndex2",
      "mixamorigRightHandIndex3",
      "mixamorigRightHandIndex4",
    ],
    rootBone: "mixamorigRightArm",
    stumpParent: "mixamorigRightShoulder",
    radius: 0.068,
  },
  leftLeg: {
    bones: [
      "mixamorigLeftUpLeg",
      "mixamorigLeftLeg",
      "mixamorigLeftFoot",
      "mixamorigLeftToeBase",
      "mixamorigLeftToe_End",
    ],
    rootBone: "mixamorigLeftUpLeg",
    stumpParent: "mixamorigHips",
    radius: 0.09,
  },
  rightLeg: {
    bones: [
      "mixamorigRightUpLeg",
      "mixamorigRightLeg",
      "mixamorigRightFoot",
      "mixamorigRightToeBase",
      "mixamorigRightToe_End",
    ],
    rootBone: "mixamorigRightUpLeg",
    stumpParent: "mixamorigHips",
    radius: 0.09,
  },
};

const OPERATIVE_BASE_COLORS = {
  Op_Armor_Primary: { color: 0x2676d8, emissive: 0x000000 },
  Op_Fabric_Dark:   { color: 0x343a46, emissive: 0x000000 },
  Op_Boots_Belt:    { color: 0x222630, emissive: 0x000000 },
  Op_Skin:          { color: 0xd9a380, emissive: 0x000000 },
  Op_Metal:         { color: 0x6f7785, emissive: 0x000000 },
  Op_Visor:         { color: 0x1ee8ff, emissive: 0x1ee8ff, emissiveIntensity: 1.35 },
};

// Shared cel-shaded gore materials for stumps & marrow
export const GORE_FLESH_MAT = new THREE.MeshToonMaterial({
  color: 0xa80b12,
  emissive: 0x380004,
  gradientMap: getToonGradientMap(),
});

export const GORE_BONE_MAT = new THREE.MeshToonMaterial({
  color: 0xf2e8cf,
  gradientMap: getToonGradientMap(),
});

/**
 * Loads the Mixamo-rigged Tactical Operative FBX, handles multi-skeleton sync across
 * its 6 mesh parts, applies cel-shaded toon materials + seamless BackSide ink outlines,
 * and pre-extracts anatomical limb chunks for bloody dismemberment.
 */
export class CharacterFactory {
  constructor() {
    this.template = null;
    this.goreGeos = {};
    this.paletteCache = new Map();
  }

  _getGoreGeos(zoneName, radius) {
    if (!this.goreGeos[zoneName]) {
      this.goreGeos[zoneName] = {
        capFlesh: new THREE.SphereGeometry(radius * 0.72, 8, 6),
        capBone: new THREE.CylinderGeometry(radius * 0.22, radius * 0.22, radius * 0.65, 6),
        stumpFlesh: new THREE.SphereGeometry(radius * 0.78, 8, 6),
        stumpBone: new THREE.CylinderGeometry(radius * 0.2, radius * 0.22, radius * 0.75, 6),
      };
    }
    return this.goreGeos[zoneName];
  }

  disposeCharacter(charInst) {
    if (!charInst) return;
    // Only dispose per-instance Skeleton GPU DataTexture; materials & geometries are shared
    charInst.skeleton?.dispose?.();
  }

  async load() {
    const loader = new FBXLoader();
    const fbx = await loader.loadAsync("./assets/tactical_operative.fbx");
    this.template = this._prepareTemplate(fbx);
  }

  _prepareTemplate(fbxRoot) {
    fbxRoot.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(fbxRoot);
    const height = Math.max(0.01, box.max.y - box.min.y);
    const scaleFactor = 1.78 / height;
    fbxRoot.scale.multiplyScalar(scaleFactor);
    fbxRoot.updateMatrixWorld(true);

    const box2 = new THREE.Box3().setFromObject(fbxRoot);
    fbxRoot.position.y -= box2.min.y;
    fbxRoot.updateMatrixWorld(true);

    // Check facing direction via mixamorigLeftToeBase vs mixamorigLeftFoot
    let footPos = new THREE.Vector3();
    let toePos = new THREE.Vector3();
    const skinnedMeshes = [];
    const primaryBones = {};

    fbxRoot.traverse((obj) => {
      if (obj.isSkinnedMesh && obj.geometry.attributes.position.count > 0) {
        skinnedMeshes.push(obj);
      }
      if (obj.isBone) {
        if (!primaryBones[obj.name]) primaryBones[obj.name] = obj;
        if (obj.name === "mixamorigLeftFoot") obj.getWorldPosition(footPos);
        if (obj.name === "mixamorigLeftToeBase") obj.getWorldPosition(toePos);
      }
    });

    const facingZ = toePos.z - footPos.z;
    const faceFlipY = facingZ > 0 ? Math.PI : 0;

    // Pre-extract limb geometries across all 6 SkinnedMeshes for dismemberment
    const limbSubGeoms = this._extractLimbGeometries(skinnedMeshes, primaryBones);

    // Strip duplicate leaf bones so only 1 clean 41-bone Mixamo hierarchy remains
    const removeDups = (node) => {
      for (let i = node.children.length - 1; i >= 0; i--) {
        const ch = node.children[i];
        if (ch.isBone && ch.name === node.name) {
          node.remove(ch);
        } else if (ch.isBone) {
          removeDups(ch);
        }
      }
    };
    const canonicalBones = [];
    const boneNameToIdx = new Map();
    const invByName = new Map();
    for (const sm of skinnedMeshes) {
      sm.skeleton.bones.forEach((b, idx) => {
        if (!invByName.has(b.name)) {
          invByName.set(b.name, sm.skeleton.boneInverses[idx].clone());
        }
      });
    }

    const boneTemplateRoot = new THREE.Group();
    boneTemplateRoot.name = "OperativeSkeletonRoot";
    boneTemplateRoot.position.copy(fbxRoot.position);
    boneTemplateRoot.rotation.copy(fbxRoot.rotation);
    boneTemplateRoot.scale.copy(fbxRoot.scale);

    const rootBone = fbxRoot.children.find((c) => c.isBone);
    if (rootBone) {
      fbxRoot.remove(rootBone);
      removeDups(rootBone);
      boneTemplateRoot.add(rootBone);
    }
    boneTemplateRoot.updateMatrixWorld(true);
    boneTemplateRoot.traverse((obj) => {
      if (obj.isBone && !boneNameToIdx.has(obj.name)) {
        boneNameToIdx.set(obj.name, canonicalBones.length);
        canonicalBones.push(obj);
      }
    });
    const canonicalBoneInverses = canonicalBones.map((b) => {
      const inv = invByName.get(b.name);
      return inv ? inv.clone() : b.matrixWorld.clone().invert();
    });

    // Expand & remap each non-empty SkinnedMesh to the unified 41-bone index table
    const expandSkinned = (sm) => {
      const src = sm.geometry;
      const pos = src.attributes.position;
      const norm = src.attributes.normal;
      const si = src.attributes.skinIndex;
      const sw = src.attributes.skinWeight;
      const idx = src.index;
      const count = idx ? idx.count : pos.count;
      const remap = sm.skeleton.bones.map((b) => boneNameToIdx.get(b.name) ?? 0);

      const pArr = new Float32Array(count * 3);
      const nArr = new Float32Array(count * 3);
      const siArr = new Uint16Array(count * 4);
      const swArr = new Float32Array(count * 4);

      for (let i = 0; i < count; i++) {
        const vi = idx ? idx.getX(i) : i;
        pArr[i * 3] = pos.getX(vi);
        pArr[i * 3 + 1] = pos.getY(vi);
        pArr[i * 3 + 2] = pos.getZ(vi);
        if (norm) {
          nArr[i * 3] = norm.getX(vi);
          nArr[i * 3 + 1] = norm.getY(vi);
          nArr[i * 3 + 2] = norm.getZ(vi);
        }
        siArr[i * 4] = remap[si.getX(vi)] ?? 0;
        siArr[i * 4 + 1] = remap[si.getY(vi)] ?? 0;
        siArr[i * 4 + 2] = remap[si.getZ(vi)] ?? 0;
        siArr[i * 4 + 3] = remap[si.getW(vi)] ?? 0;
        swArr[i * 4] = sw.getX(vi);
        swArr[i * 4 + 1] = sw.getY(vi);
        swArr[i * 4 + 2] = sw.getZ(vi);
        swArr[i * 4 + 3] = sw.getW(vi);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pArr, 3));
      g.setAttribute("normal", new THREE.BufferAttribute(nArr, 3));
      g.setAttribute("skinIndex", new THREE.BufferAttribute(siArr, 4));
      g.setAttribute("skinWeight", new THREE.BufferAttribute(swArr, 4));
      return g;
    };

    const concatSkinned = (parts) => {
      let total = 0;
      for (const p of parts) total += p.attributes.position.count;
      const pArr = new Float32Array(total * 3);
      const nArr = new Float32Array(total * 3);
      const siArr = new Uint16Array(total * 4);
      const swArr = new Float32Array(total * 4);
      let vOff = 0;
      for (const p of parts) {
        const c = p.attributes.position.count;
        pArr.set(p.attributes.position.array, vOff * 3);
        nArr.set(p.attributes.normal.array, vOff * 3);
        siArr.set(p.attributes.skinIndex.array, vOff * 4);
        swArr.set(p.attributes.skinWeight.array, vOff * 4);
        vOff += c;
      }
      const out = new THREE.BufferGeometry();
      out.setAttribute("position", new THREE.BufferAttribute(pArr, 3));
      out.setAttribute("normal", new THREE.BufferAttribute(nArr, 3));
      out.setAttribute("skinIndex", new THREE.BufferAttribute(siArr, 4));
      out.setAttribute("skinWeight", new THREE.BufferAttribute(swArr, 4));
      out.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 2.2);
      return out;
    };

    const bodyParts = [];
    const outlineParts = [];
    let visorGeo = null;
    for (const sm of skinnedMeshes) {
      const remapped = expandSkinned(sm);
      const smoothed = buildSmoothOutlineGeometry(remapped);
      outlineParts.push(smoothed);
      if (sm.name === "Op_Visor") {
        visorGeo = remapped;
        visorGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 2.2);
      } else {
        bodyParts.push({ name: sm.name, geo: remapped, count: remapped.attributes.position.count });
      }
    }

    const unifiedBodyBaseGeo = concatSkinned(bodyParts.map((b) => b.geo));
    const unifiedOutlineGeo = concatSkinned(outlineParts);
    const bodyColorSpans = [];
    let spanOff = 0;
    for (const b of bodyParts) {
      bodyColorSpans.push({ name: b.name, start: spanOff, count: b.count });
      spanOff += b.count;
    }

    // Release temporary pre-merge geometries
    for (const b of bodyParts) b.geo.dispose();
    for (const o of outlineParts) o.dispose();
    fbxRoot.traverse((o) => {
      if (o.isMesh || o.isSkinnedMesh) {
        o.geometry?.dispose?.();
        if (Array.isArray(o.material)) o.material.forEach((m) => m?.dispose?.());
        else o.material?.dispose?.();
      }
    });

    return {
      boneTemplateRoot,
      canonicalBoneInverses,
      canonicalBoneNames: canonicalBones.map((b) => b.name),
      unifiedBodyBaseGeo,
      bodyColorSpans,
      visorGeo,
      unifiedOutlineGeo,
      identityMat: new THREE.Matrix4().identity(),
      faceFlipY,
      scaleFactor,
      limbSubGeoms,
    };
  }

  _getPaletteResources(palette = null) {
    const armorHex = palette?.armor ?? OPERATIVE_BASE_COLORS.Op_Armor_Primary.color;
    const visorHex = palette?.visor ?? OPERATIVE_BASE_COLORS.Op_Visor.color;
    const key = `${armorHex}_${visorHex}`;
    const cached = this.paletteCache.get(key);
    if (cached) return cached;

    const tpl = this.template;
    const gradMap = getToonGradientMap();

    // Clone unified base geometry and bake palette vertex colors
    const bodyGeo = new THREE.BufferGeometry();
    bodyGeo.setAttribute("position", tpl.unifiedBodyBaseGeo.attributes.position);
    bodyGeo.setAttribute("normal", tpl.unifiedBodyBaseGeo.attributes.normal);
    bodyGeo.setAttribute("skinIndex", tpl.unifiedBodyBaseGeo.attributes.skinIndex);
    bodyGeo.setAttribute("skinWeight", tpl.unifiedBodyBaseGeo.attributes.skinWeight);
    const vertCount = tpl.unifiedBodyBaseGeo.attributes.position.count;
    const colArr = new Float32Array(vertCount * 3);
    const tmpCol = new THREE.Color();

    for (const span of tpl.bodyColorSpans) {
      const baseCfg = OPERATIVE_BASE_COLORS[span.name] || { color: 0x888888 };
      const hex = span.name === "Op_Armor_Primary" ? armorHex : baseCfg.color;
      tmpCol.setHex(hex);
      const end = span.start + span.count;
      for (let v = span.start; v < end; v++) {
        colArr[v * 3] = tmpCol.r;
        colArr[v * 3 + 1] = tmpCol.g;
        colArr[v * 3 + 2] = tmpCol.b;
      }
    }
    bodyGeo.setAttribute("color", new THREE.BufferAttribute(colArr, 3));
    bodyGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 2.2);

    const bodyMat = new THREE.MeshToonMaterial({
      name: "Op_UnifiedBody",
      color: 0xffffff,
      vertexColors: true,
      gradientMap: gradMap,
    });

    const visorMat = new THREE.MeshToonMaterial({
      name: "Op_Visor",
      color: visorHex,
      emissive: visorHex,
      emissiveIntensity: OPERATIVE_BASE_COLORS.Op_Visor.emissiveIntensity ?? 1.35,
      gradientMap: gradMap,
    });

    // Cached per-part materials for severed limbs (shared, never disposed per spawn)
    const meshMaterials = {};
    for (const [partName, cfg] of Object.entries(OPERATIVE_BASE_COLORS)) {
      if (partName === "Op_Visor") {
        meshMaterials[partName] = visorMat;
      } else {
        const cHex = partName === "Op_Armor_Primary" ? armorHex : cfg.color;
        meshMaterials[partName] = new THREE.MeshToonMaterial({
          name: partName,
          color: cHex,
          emissive: cfg.emissive,
          emissiveIntensity: cfg.emissiveIntensity ?? 0,
          gradientMap: gradMap,
        });
      }
    }

    const res = {
      bodyGeo,
      bodyMat,
      visorMat,
      outlineMat: getSkinnedOutlineMaterial(0.0055),
      meshMaterials,
    };
    this.paletteCache.set(key, res);
    return res;
  }

  /**
   * Partitions triangles from all SkinnedMeshes by dominant Mixamo bone weight
   * into standalone BufferGeometries per limb zone.
   */
  _extractLimbGeometries(skinnedMeshes, primaryBones) {
    const buckets = {};
    for (const z of Object.keys(LIMB_ZONES)) buckets[z] = new Map(); // meshName -> { pos: [], norm: [] }

    const vTmp = new THREE.Vector3();
    const nTmp = new THREE.Vector3();

    for (const sm of skinnedMeshes) {
      const geom = sm.geometry;
      const bones = sm.skeleton.bones;
      const posAttr = geom.attributes.position;
      const normAttr = geom.attributes.normal;
      const skinIdxAttr = geom.attributes.skinIndex;
      const skinWtAttr = geom.attributes.skinWeight;
      const indexAttr = geom.index;
      if (!posAttr || !skinIdxAttr || !skinWtAttr) continue;

      const boneToZone = new Map();
      for (const [zoneName, cfg] of Object.entries(LIMB_ZONES)) {
        for (const bName of cfg.bones) {
          bones.forEach((b, idx) => {
            if (b.name === bName) boneToZone.set(idx, zoneName);
          });
        }
      }

      sm.updateMatrixWorld(true);
      const meshMat = sm.matrixWorld;
      const normMat = new THREE.Matrix3().getNormalMatrix(meshMat);
      const triCount = indexAttr ? indexAttr.count / 3 : posAttr.count / 3;

      for (let t = 0; t < triCount; t++) {
        const i0 = indexAttr ? indexAttr.getX(t * 3) : t * 3;
        const i1 = indexAttr ? indexAttr.getX(t * 3 + 1) : t * 3 + 1;
        const i2 = indexAttr ? indexAttr.getX(t * 3 + 2) : t * 3 + 2;

        const zoneScores = {};
        for (const vi of [i0, i1, i2]) {
          const si = [skinIdxAttr.getX(vi), skinIdxAttr.getY(vi), skinIdxAttr.getZ(vi), skinIdxAttr.getW(vi)];
          const sw = [skinWtAttr.getX(vi), skinWtAttr.getY(vi), skinWtAttr.getZ(vi), skinWtAttr.getW(vi)];
          for (let k = 0; k < 4; k++) {
            const z = boneToZone.get(si[k]);
            if (z && sw[k] > 0) {
              zoneScores[z] = (zoneScores[z] || 0) + sw[k];
            }
          }
        }

        let bestZone = null;
        let bestScore = 1.15;
        for (const [z, sc] of Object.entries(zoneScores)) {
          if (sc > bestScore) {
            bestScore = sc;
            bestZone = z;
          }
        }
        if (!bestZone) continue;

        const map = buckets[bestZone];
        if (!map.has(sm.name)) map.set(sm.name, { pos: [], norm: [] });
        const b = map.get(sm.name);

        for (const vi of [i0, i1, i2]) {
          vTmp.fromBufferAttribute(posAttr, vi).applyMatrix4(meshMat);
          nTmp.fromBufferAttribute(normAttr, vi).applyMatrix3(normMat).normalize();
          b.pos.push(vTmp.x, vTmp.y, vTmp.z);
          b.norm.push(nTmp.x, nTmp.y, nTmp.z);
        }
      }
    }

    const result = {};
    for (const [zoneName, cfg] of Object.entries(LIMB_ZONES)) {
      const rootBone = primaryBones[cfg.rootBone];
      const pivot = new THREE.Vector3();
      if (rootBone) rootBone.getWorldPosition(pivot);

      const parts = [];
      for (const [meshName, data] of buckets[zoneName].entries()) {
        if (data.pos.length === 0) continue;
        for (let i = 0; i < data.pos.length; i += 3) {
          data.pos[i] -= pivot.x;
          data.pos[i + 1] -= pivot.y;
          data.pos[i + 2] -= pivot.z;
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(data.pos, 3));
        g.setAttribute("normal", new THREE.Float32BufferAttribute(data.norm, 3));
        parts.push({ meshName, geometry: g });
      }
      result[zoneName] = { parts, radius: cfg.radius };
    }

    return result;
  }

  /**
   * Creates an independent rigged operative instance with unified 41-bone skeleton
   * and 3 draw calls (unified body + visor + merged unlit outline).
   */
  createCharacter(_gender, palette = null) {
    const tpl = this.template;
    const pal = this._getPaletteResources(palette);
    const clone = tpl.boneTemplateRoot.clone(true);

    const wrapper = new THREE.Group();
    const modelWrap = new THREE.Group();
    modelWrap.rotation.y = tpl.faceFlipY;
    modelWrap.add(clone);
    wrapper.add(modelWrap);

    const bones = {};
    const bonesAll = {};
    const restPose = {};
    clone.traverse((obj) => {
      if (obj.isBone && !bones[obj.name]) {
        bones[obj.name] = obj;
        bonesAll[obj.name] = [obj];
        restPose[obj.name] = {
          pos: obj.position.clone(),
          quat: obj.quaternion.clone(),
          scale: obj.scale.clone(),
        };
      }
    });

    const skeletonBones = tpl.canonicalBoneNames.map((n) => bones[n]);
    const skeleton = new THREE.Skeleton(skeletonBones, tpl.canonicalBoneInverses);

    const bodyMesh = new THREE.SkinnedMesh(pal.bodyGeo, pal.bodyMat);
    bodyMesh.name = "Op_UnifiedBody";
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    bodyMesh.frustumCulled = true;
    clone.add(bodyMesh);
    bodyMesh.bind(skeleton, tpl.identityMat);

    const visorMesh = new THREE.SkinnedMesh(tpl.visorGeo, pal.visorMat);
    visorMesh.name = "Op_Visor";
    visorMesh.castShadow = true;
    visorMesh.receiveShadow = true;
    visorMesh.frustumCulled = true;
    clone.add(visorMesh);
    visorMesh.bind(skeleton, tpl.identityMat);

    const outlineMesh = new THREE.SkinnedMesh(tpl.unifiedOutlineGeo, pal.outlineMat);
    outlineMesh.name = "Op_Outline";
    outlineMesh.castShadow = false;
    outlineMesh.receiveShadow = false;
    outlineMesh.frustumCulled = true;
    clone.add(outlineMesh);
    outlineMesh.bind(skeleton, tpl.identityMat);

    const skinnedMeshes = [bodyMesh, visorMesh];
    wrapper.updateMatrixWorld(true);

    // Weapon mount points attached to canonical right & left hands
    const weaponMount = new THREE.Group();
    const handWorldScale = new THREE.Vector3(1, 1, 1);
    if (bones["mixamorigRightHand"]) {
      bones["mixamorigRightHand"].add(weaponMount);
      bones["mixamorigRightHand"].getWorldScale(handWorldScale);
    }

    const leftWeaponMount = new THREE.Group();
    const leftHandWorldScale = new THREE.Vector3(1, 1, 1);
    if (bones["mixamorigLeftHand"]) {
      bones["mixamorigLeftHand"].add(leftWeaponMount);
      bones["mixamorigLeftHand"].getWorldScale(leftHandWorldScale);
    }

    return {
      root: wrapper,
      modelWrap,
      fbxRoot: clone,
      skeleton,
      skinnedMeshes,
      outlineMesh,
      meshMaterials: pal.meshMaterials,
      bones,
      bonesAll,
      restPose,
      weaponMount,
      handWorldScale,
      leftWeaponMount,
      leftHandWorldScale,
      template: tpl,
      severedZones: new Set(),
      stumpNodes: [],
    };
  }

  /**
   * No-op: Mixamo nested cluster bones inherit their parent canonical bone automatically.
   */
  syncAllSkeletons(_charInst) {}

  /**
   * Builds a standalone mesh group for a severed limb using the operative's actual materials.
   */
  createSeveredLimbMesh(charInst, zoneName) {
    const sub = charInst.template.limbSubGeoms[zoneName];
    if (!sub || sub.parts.length === 0) return null;

    const group = new THREE.Group();
    for (const p of sub.parts) {
      const m = charInst.meshMaterials[p.meshName] || charInst.skinnedMeshes[0]?.material;
      const mesh = new THREE.Mesh(p.geometry, m);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }

    const gg = this._getGoreGeos(zoneName, sub.radius);
    const cap = new THREE.Mesh(gg.capFlesh, GORE_FLESH_MAT);
    cap.scale.set(1, 0.55, 1);
    const boneNub = new THREE.Mesh(gg.capBone, GORE_BONE_MAT);
    group.add(cap, boneNub);

    return group;
  }

  /**
   * Severs a limb or head across all skeleton copies and attaches a bloody stump cap.
   */
  severLimbOnSkeleton(charInst, zoneName) {
    if (charInst.severedZones.has(zoneName)) return false;
    const cfg = LIMB_ZONES[zoneName];
    if (!cfg) return false;
    const primaryRoot = charInst.bones[cfg.rootBone];
    if (!primaryRoot) return false;

    charInst.severedZones.add(zoneName);
    primaryRoot.scale.set(0.0001, 0.0001, 0.0001);
    const parentBone = charInst.bones[cfg.stumpParent] || primaryRoot.parent;
    if (parentBone) {
      const gg = this._getGoreGeos(zoneName, cfg.radius);
      const stump = new THREE.Group();
      const flesh = new THREE.Mesh(gg.stumpFlesh, GORE_FLESH_MAT);
      const bone = new THREE.Mesh(gg.stumpBone, GORE_BONE_MAT);
      const wp = new THREE.Vector3();
      const ws = new THREE.Vector3();
      parentBone.getWorldScale(ws);
      const invS = ws.x > 1e-5 ? 1.0 / ws.x : 1.0;
      stump.scale.setScalar(invS);

      primaryRoot.getWorldPosition(wp);
      parentBone.worldToLocal(wp);
      stump.position.copy(wp);

      stump.add(flesh, bone);
      parentBone.add(stump);
      charInst.stumpNodes.push(stump);
    }

    return true;
  }
}
