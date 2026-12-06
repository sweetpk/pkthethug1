/**
 * Zero-dependency glTF 2.0 (.glb) Arena Generator for Thaye-Thaye.
 * Reads ./public/assets/arena_spec.json (Z-up) and outputs ./public/assets/fps_arena.glb (Y-up).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const SPEC_PATH = path.join(ROOT_DIR, "public", "assets", "arena_spec.json");
const OUT_GLB_PATH = path.join(ROOT_DIR, "public", "assets", "fps_arena.glb");

function toYUp([x, y, z]) {
  return [x, z, -y];
}

function rotZSpec([x, y, z], deg) {
  if (!deg) return [x, y, z];
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [x * c - y * s, x * s + y * c, z];
}

function addVec(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function subVec(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function norm(v) {
  const len = Math.hypot(v[0], v[1], v[2]);
  return len > 1e-8 ? [v[0] / len, v[1] / len, v[2] / len] : [0, 1, 0];
}

class FlatMeshBuilder {
  constructor() {
    this.positions = [];
    this.normals = [];
    this.indices = [];
  }

  /**
   * Adds a triangle using Z-up spec vertices (converted to Y-up).
   */
  addTriSpec(aSpec, bSpec, cSpec) {
    const a = toYUp(aSpec);
    const b = toYUp(bSpec);
    const c = toYUp(cSpec);
    const n = norm(cross(subVec(b, a), subVec(c, a)));
    const base = this.positions.length / 3;
    this.positions.push(...a, ...b, ...c);
    this.normals.push(...n, ...n, ...n);
    this.indices.push(base, base + 1, base + 2);
  }

  addQuadSpec(p0, p1, p2, p3) {
    this.addTriSpec(p0, p1, p2);
    this.addTriSpec(p0, p2, p3);
  }

  /**
   * Adds a 2D CCW polygon in XY extruded from z0 to z1, transformed by rotZ and center.
   */
  addExtrudedPolySpec(polyXY, z0, z1, center = [0, 0, 0], rotZ = 0) {
    const xf = (x, y, z) => addVec(rotZSpec([x, y, z], rotZ), center);
    const n = polyXY.length;

    // Bottom cap (reversed winding, normal -Z)
    const bot = polyXY.map(([x, y]) => xf(x, y, z0));
    for (let i = 1; i < n - 1; i++) {
      this.addTriSpec(bot[0], bot[i + 1], bot[i]);
    }

    // Top cap (CCW winding, normal +Z)
    const top = polyXY.map(([x, y]) => xf(x, y, z1));
    for (let i = 1; i < n - 1; i++) {
      this.addTriSpec(top[0], top[i], top[i + 1]);
    }

    // Side quads
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      this.addQuadSpec(bot[i], bot[j], top[j], top[i]);
    }
  }

  addBoxSpec(size, center = [0, 0, 0], rotZ = 0) {
    const hx = size[0] * 0.5;
    const hy = size[1] * 0.5;
    const hz = size[2] * 0.5;
    const poly = [
      [-hx, -hy],
      [hx, -hy],
      [hx, hy],
      [-hx, hy],
    ];
    this.addExtrudedPolySpec(poly, -hz, hz, center, rotZ);
  }

  addChamferBoxSpec(size, chamfer, center = [0, 0, 0], rotZ = 0) {
    const hx = size[0] * 0.5;
    const hy = size[1] * 0.5;
    const hz = size[2] * 0.5;
    const c = Math.max(0.01, Math.min(chamfer || 0.1, hx * 0.9, hy * 0.9));
    const poly = [
      [hx - c, -hy],
      [hx, -hy + c],
      [hx, hy - c],
      [hx - c, hy],
      [-hx + c, hy],
      [-hx, hy - c],
      [-hx, -hy + c],
      [-hx + c, -hy],
    ];
    this.addExtrudedPolySpec(poly, -hz, hz, center, rotZ);
  }

  addCylinderSpec(rBot, rTop, height, segments = 12, center = [0, 0, 0], rotZ = 0) {
    const hz = height * 0.5;
    const xf = (x, y, z) => addVec(rotZSpec([x, y, z], rotZ), center);
    const bot = [];
    const top = [];
    for (let i = 0; i < segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      bot.push(xf(ca * rBot, sa * rBot, -hz));
      top.push(xf(ca * rTop, sa * rTop, hz));
    }
    const botC = xf(0, 0, -hz);
    const topC = xf(0, 0, hz);

    for (let i = 0; i < segments; i++) {
      const j = (i + 1) % segments;
      this.addTriSpec(botC, bot[j], bot[i]);
      this.addTriSpec(topC, top[i], top[j]);
      this.addQuadSpec(bot[i], bot[j], top[j], top[i]);
    }
  }

  /**
   * Solid wedge ramp centered at `center` (base at z=0), rising from -length/2 (z=0) to +length/2 (z=height).
   */
  addRampSpec(width, length, height, center = [0, 0, 0], rotZ = 0) {
    const hx = length * 0.5;
    const hy = width * 0.5;
    const xf = (x, y, z) => addVec(rotZSpec([x, y, z], rotZ), center);

    const b0 = xf(-hx, -hy, 0);
    const b1 = xf(hx, -hy, 0);
    const b2 = xf(hx, hy, 0);
    const b3 = xf(-hx, hy, 0);
    const t1 = xf(hx, -hy, height);
    const t2 = xf(hx, hy, height);

    // Bottom
    this.addQuadSpec(b0, b3, b2, b1);
    // Back vertical face (+X)
    this.addQuadSpec(b1, b2, t2, t1);
    // Sloped top face
    this.addQuadSpec(b0, t1, t2, b3);
    // Side triangles
    this.addTriSpec(b0, b1, t1);
    this.addTriSpec(b3, t2, b2);
  }

  addStairsSpec(width, length, height, steps = 10, center = [0, 0, 0], rotZ = 0) {
    const stepLen = length / steps;
    const stepH = height / steps;
    for (let i = 0; i < steps; i++) {
      const h = (i + 1) * stepH;
      const localX = -length * 0.5 + (i + 0.5) * stepLen;
      const worldCenter = addVec(rotZSpec([localX, 0, h * 0.5], rotZ), center);
      this.addBoxSpec([stepLen + 0.002, width, h], worldCenter, rotZ);
    }
  }

  addSlopedBridgeSpec(start, end, width, thickness) {
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const dz = end[2] - start[2];
    const lenXY = Math.hypot(dx, dy) || 1;
    const perpX = (-dy / lenXY) * (width * 0.5);
    const perpY = (dx / lenXY) * (width * 0.5);

    const sLTop = [start[0] + perpX, start[1] + perpY, start[2]];
    const sRTop = [start[0] - perpX, start[1] - perpY, start[2]];
    const eLTop = [end[0] + perpX, end[1] + perpY, end[2]];
    const eRTop = [end[0] - perpX, end[1] - perpY, end[2]];

    const sLBot = [sLTop[0], sLTop[1], sLTop[2] - thickness];
    const sRBot = [sRTop[0], sRTop[1], sRTop[2] - thickness];
    const eLBot = [eLTop[0], eLTop[1], eLTop[2] - thickness];
    const eRBot = [eRTop[0], eRTop[1], eRTop[2] - thickness];

    // Top, Bottom, Start cap, End cap, Left side, Right side
    this.addQuadSpec(sRTop, eRTop, eLTop, sLTop);
    this.addQuadSpec(sLBot, eLBot, eRBot, sRBot);
    this.addQuadSpec(sLBot, sRBot, sRTop, sLTop);
    this.addQuadSpec(eRBot, eLBot, eLTop, eRTop);
    this.addQuadSpec(sLBot, sLTop, eLTop, eLBot);
    this.addQuadSpec(eRBot, eRTop, sRTop, sRBot);
  }

  addSlopedBarSpec(start, end, barW, barH) {
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const lenXY = Math.hypot(dx, dy) || 1;
    const perpX = (-dy / lenXY) * (barW * 0.5);
    const perpY = (dx / lenXY) * (barW * 0.5);
    const hz = barH * 0.5;

    const sLT = [start[0] + perpX, start[1] + perpY, start[2] + hz];
    const sRT = [start[0] - perpX, start[1] - perpY, start[2] + hz];
    const eLT = [end[0] + perpX, end[1] + perpY, end[2] + hz];
    const eRT = [end[0] - perpX, end[1] - perpY, end[2] + hz];
    const sLB = [sLT[0], sLT[1], start[2] - hz];
    const sRB = [sRT[0], sRT[1], start[2] - hz];
    const eLB = [eLT[0], eLT[1], end[2] - hz];
    const eRB = [eRT[0], eRT[1], end[2] - hz];

    this.addQuadSpec(sRT, eRT, eLT, sLT);
    this.addQuadSpec(sLB, eLB, eRB, sRB);
    this.addQuadSpec(sLB, sRB, sRT, sLT);
    this.addQuadSpec(eRB, eLB, eLT, eRT);
    this.addQuadSpec(sLB, sLT, eLT, eLB);
    this.addQuadSpec(eRB, eRT, sRT, sRB);
  }

  addRailingSpec(start, end, height, posts = 3) {
    const postCount = Math.max(2, posts);
    const postSize = 0.08;
    for (let i = 0; i < postCount; i++) {
      const t = i / (postCount - 1);
      const px = start[0] + (end[0] - start[0]) * t;
      const py = start[1] + (end[1] - start[1]) * t;
      const pz = start[2] + (end[2] - start[2]) * t;
      this.addBoxSpec([postSize, postSize, height], [px, py, pz + height * 0.5], 0);
    }
    this.addSlopedBarSpec(
      [start[0], start[1], start[2] + height - 0.03],
      [end[0], end[1], end[2] + height - 0.03],
      0.08,
      0.07
    );
    this.addSlopedBarSpec(
      [start[0], start[1], start[2] + height * 0.52],
      [end[0], end[1], end[2] + height * 0.52],
      0.06,
      0.05
    );
  }

  addJerseyBarrierSpec(length, center = [0, 0, 0], rotZ = 0) {
    const hx = length * 0.5;
    const xf = (x, y, z) => addVec(rotZSpec([x, y, z], rotZ), center);
    // Cross-section in YZ (Y right, Z up), CCW looking from +X
    const profile = [
      [-0.31, 0.0],
      [0.31, 0.0],
      [0.31, 0.16],
      [0.19, 0.34],
      [0.12, 1.05],
      [-0.12, 1.05],
      [-0.19, 0.34],
      [-0.31, 0.16],
    ];
    const m = profile.length;
    const negX = profile.map(([y, z]) => xf(-hx, y, z));
    const posX = profile.map(([y, z]) => xf(hx, y, z));

    // -X cap (normal -X)
    for (let i = 1; i < m - 1; i++) {
      this.addTriSpec(negX[0], negX[i + 1], negX[i]);
    }
    // +X cap (normal +X)
    for (let i = 1; i < m - 1; i++) {
      this.addTriSpec(posX[0], posX[i], posX[i + 1]);
    }
    // Perimeter quads
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m;
      this.addQuadSpec(negX[i], negX[j], posX[j], posX[i]);
    }
  }

  addFrameSpec(size, thickness, centerZ, rotZ = 0, centerXY = [0, 0]) {
    const [sx, sy, sz] = size;
    const t = thickness;
    const hx = sx * 0.5 - t * 0.5;
    const hy = sy * 0.5 - t * 0.5;
    const hz = sz * 0.5 - t * 0.5;
    const c = [centerXY[0], centerXY[1], centerZ];

    const addLocal = (ls, lp) => {
      const worldP = addVec(rotZSpec(lp, rotZ), c);
      this.addBoxSpec(ls, worldP, rotZ);
    };

    // 4 vertical corner posts
    for (const sxSign of [-1, 1]) {
      for (const sySign of [-1, 1]) {
        addLocal([t, t, sz], [sxSign * hx, sySign * hy, 0]);
      }
    }
    // 4 X-rails (top & bottom)
    for (const sySign of [-1, 1]) {
      for (const szSign of [-1, 1]) {
        addLocal([sx - 2 * t, t, t], [0, sySign * hy, szSign * hz]);
      }
    }
    // 4 Y-rails (top & bottom)
    for (const sxSign of [-1, 1]) {
      for (const szSign of [-1, 1]) {
        addLocal([t, sy - 2 * t, t], [sxSign * hx, 0, szSign * hz]);
      }
    }
  }
}

function buildSpecItems(spec) {
  const meshEntries = [];

  for (const items of Object.values(spec.collections)) {
    for (const item of items) {
      const t = item.type;
      if (t === "box") {
        const mb = new FlatMeshBuilder();
        mb.addBoxSpec(item.size, item.center, item.rotZ || 0);
        meshEntries.push({ name: item.name, material: item.material, mb });
      } else if (t === "chamfer_box") {
        const mb = new FlatMeshBuilder();
        mb.addChamferBoxSpec(item.size, item.chamfer, item.center, item.rotZ || 0);
        meshEntries.push({ name: item.name, material: item.material, mb });
      } else if (t === "cylinder") {
        const mb = new FlatMeshBuilder();
        mb.addCylinderSpec(
          item.radiusBottom,
          item.radiusTop,
          item.height,
          item.segments || 12,
          item.center,
          item.rotZ || 0
        );
        meshEntries.push({ name: item.name, material: item.material, mb });
      } else if (t === "ramp") {
        const mb = new FlatMeshBuilder();
        mb.addRampSpec(item.width, item.length, item.height, item.center, item.rotZ || 0);
        meshEntries.push({ name: item.name, material: item.material, mb });
      } else if (t === "stairs") {
        const mb = new FlatMeshBuilder();
        mb.addStairsSpec(item.width, item.length, item.height, item.steps || 10, item.center, item.rotZ || 0);
        meshEntries.push({ name: item.name, material: item.material, mb });
      } else if (t === "sloped_bridge") {
        const mb = new FlatMeshBuilder();
        mb.addSlopedBridgeSpec(item.start, item.end, item.width, item.thickness);
        meshEntries.push({ name: item.name, material: item.material, mb });
      } else if (t === "railing") {
        const mb = new FlatMeshBuilder();
        mb.addRailingSpec(item.start, item.end, item.height, item.posts || 3);
        meshEntries.push({ name: item.name, material: item.material, mb });
      } else if (t === "jersey_barrier") {
        const mb = new FlatMeshBuilder();
        mb.addJerseyBarrierSpec(item.length, item.center, item.rotZ || 0);
        meshEntries.push({ name: item.name, material: item.material, mb });
      } else if (t === "container") {
        const [sx, sy, sz] = item.size;
        const body = new FlatMeshBuilder();
        const cz = item.center[2] + sz * 0.5;
        body.addBoxSpec([sx - 0.14, sy - 0.14, sz - 0.12], [item.center[0], item.center[1], cz], item.rotZ || 0);
        // Subtle vertical corrugation ribs on long faces
        const ribCount = 6;
        for (let r = 0; r < ribCount; r++) {
          const rx = -sx * 0.36 + (r / (ribCount - 1)) * (sx * 0.72);
          for (const side of [-1, 1]) {
            const p = addVec(
              rotZSpec([rx, side * (sy * 0.5 - 0.05), sz * 0.5], item.rotZ || 0),
              [item.center[0], item.center[1], item.center[2]]
            );
            body.addBoxSpec([0.12, 0.05, sz - 0.28], p, item.rotZ || 0);
          }
        }
        meshEntries.push({ name: item.name, material: item.material, mb: body });

        const frame = new FlatMeshBuilder();
        frame.addFrameSpec(item.size, 0.12, cz, item.rotZ || 0, [item.center[0], item.center[1]]);
        meshEntries.push({
          name: `${item.name}_Frame`,
          material: item.frame_material || "steel_dark",
          mb: frame,
        });
      } else if (t === "crate") {
        const [sx, sy, sz] = item.size;
        const cz = item.center[2] + sz * 0.5;
        const body = new FlatMeshBuilder();
        body.addBoxSpec([sx - 0.08, sy - 0.08, sz - 0.08], [item.center[0], item.center[1], cz], item.rotZ || 0);
        meshEntries.push({ name: item.name, material: item.material, mb: body });

        const trim = new FlatMeshBuilder();
        trim.addFrameSpec(item.size, 0.08, cz, item.rotZ || 0, [item.center[0], item.center[1]]);
        meshEntries.push({
          name: `${item.name}_Trim`,
          material: item.trim_material || "steel_dark",
          mb: trim,
        });
      } else {
        throw new Error(`Unsupported arena spec item type: ${t} (${item.name})`);
      }
    }
  }

  return meshEntries;
}

function exportGLB(spec, meshEntries, outPath) {
  const matNames = Object.keys(spec.materials);
  const matIndexByName = new Map(matNames.map((n, i) => [n, i]));

  const gltfMaterials = matNames.map((name) => {
    const m = spec.materials[name];
    const matDef = {
      name,
      pbrMetallicRoughness: {
        baseColorFactor: m.color,
        metallicFactor: m.metallic ?? 0.1,
        roughnessFactor: m.roughness ?? 0.7,
      },
    };
    if (m.emissive) {
      matDef.emissiveFactor = m.emissive;
    }
    return matDef;
  });

  const bufferChunks = [];
  let byteOffset = 0;
  const bufferViews = [];
  const accessors = [];
  const meshes = [];
  const nodes = [];

  const appendChunk = (typedArray, target) => {
    const raw = Buffer.from(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
    const pad = (4 - (raw.length % 4)) % 4;
    const chunk = pad ? Buffer.concat([raw, Buffer.alloc(pad)]) : raw;
    const bvIdx = bufferViews.length;
    bufferViews.push({
      buffer: 0,
      byteOffset,
      byteLength: raw.length,
      target,
    });
    bufferChunks.push(chunk);
    byteOffset += chunk.length;
    return bvIdx;
  };

  for (const entry of meshEntries) {
    const { name, material, mb } = entry;
    const matIdx = matIndexByName.get(material);
    if (matIdx === undefined) {
      throw new Error(`Unknown material "${material}" on mesh "${name}"`);
    }

    const posArr = new Float32Array(mb.positions);
    const normArr = new Float32Array(mb.normals);
    const idxArr = new Uint32Array(mb.indices);

    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < posArr.length; i += 3) {
      for (let k = 0; k < 3; k++) {
        if (posArr[i + k] < min[k]) min[k] = posArr[i + k];
        if (posArr[i + k] > max[k]) max[k] = posArr[i + k];
      }
    }

    const bvPos = appendChunk(posArr, 34962);
    const bvNorm = appendChunk(normArr, 34962);
    const bvIdx = appendChunk(idxArr, 34963);

    const accPos = accessors.length;
    accessors.push({
      bufferView: bvPos,
      componentType: 5126,
      count: posArr.length / 3,
      type: "VEC3",
      min,
      max,
    });

    const accNorm = accessors.length;
    accessors.push({
      bufferView: bvNorm,
      componentType: 5126,
      count: normArr.length / 3,
      type: "VEC3",
    });

    const accIdx = accessors.length;
    accessors.push({
      bufferView: bvIdx,
      componentType: 5125,
      count: idxArr.length,
      type: "SCALAR",
    });

    const meshIdx = meshes.length;
    meshes.push({
      name,
      primitives: [
        {
          attributes: { POSITION: accPos, NORMAL: accNorm },
          indices: accIdx,
          material: matIdx,
        },
      ],
    });

    nodes.push({ name, mesh: meshIdx });
  }

  const binBuf = Buffer.concat(bufferChunks);
  const gltf = {
    asset: { version: "2.0", generator: "FoundryArenaGen/2.0" },
    scene: 0,
    scenes: [{ name: "Foundry_Arena", nodes: nodes.map((_, i) => i) }],
    nodes,
    meshes,
    materials: gltfMaterials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuf.length }],
  };

  let jsonBuf = Buffer.from(JSON.stringify(gltf), "utf8");
  const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
  if (jsonPad) {
    jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);
  }

  const totalLength = 12 + 8 + jsonBuf.length + 8 + binBuf.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // glTF
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonHdr = Buffer.alloc(8);
  jsonHdr.writeUInt32LE(jsonBuf.length, 0);
  jsonHdr.writeUInt32LE(0x4e4f534a, 4); // JSON

  const binHdr = Buffer.alloc(8);
  binHdr.writeUInt32LE(binBuf.length, 0);
  binHdr.writeUInt32LE(0x004e4942, 4); // BIN

  const glb = Buffer.concat([header, jsonHdr, jsonBuf, binHdr, binBuf]);
  fs.writeFileSync(outPath, glb);
  console.log(`Generated ${outPath}: ${nodes.length} meshes, ${(glb.length / 1024).toFixed(1)} KB`);
}

const spec = JSON.parse(fs.readFileSync(SPEC_PATH, "utf8"));
const meshEntries = buildSpecItems(spec);
exportGLB(spec, meshEntries, OUT_GLB_PATH);
