import * as THREE from "three";

const GRAVITY = -21.0;
const FIXED_DT = 1 / 60;
const MAX_DECALS = 100;
const MAX_BLOOD_DROPS = 210;

const _zAxis = new THREE.Vector3(0, 0, 1);

function updateNodeWorld(node) {
  node.updateMatrix();
  if (node.parent) {
    node.matrixWorld.multiplyMatrices(node.parent.matrixWorld, node.matrix);
  } else {
    node.matrixWorld.copy(node.matrix);
  }
}

export class RagdollSystem {
  constructor(scene, arena, charFactory) {
    this.scene = scene;
    this.arena = arena;
    this.charFactory = charFactory;

    this.ragdolls = [];
    this.limbs = [];
    this.droppedWeapons = [];
    this.bloodDrops = [];
    this.accumulator = 0;

    // Shared instanced cel-shaded blood droplets (1 draw call for all 210 drops)
    this.dropGeo = new THREE.SphereGeometry(0.038, 5, 4);
    this.dropMat = new THREE.MeshBasicMaterial({ color: 0xa80810 });
    this.bloodInstMesh = new THREE.InstancedMesh(this.dropGeo, this.dropMat, MAX_BLOOD_DROPS);
    this.bloodInstMesh.frustumCulled = false;
    this.bloodInstMesh.count = 0;
    this.scene.add(this.bloodInstMesh);

    // Shared instanced ring buffer for floor & wall blood splatters (1 draw call for all 100 decals)
    this.unitDecalGeo = new THREE.CircleGeometry(1.0, 10);
    this.decalMat = new THREE.MeshBasicMaterial({
      color: 0x6b0308,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    this.decalInstMesh = new THREE.InstancedMesh(this.unitDecalGeo, this.decalMat, MAX_DECALS);
    this.decalInstMesh.frustumCulled = false;
    this.decalInstMesh.count = 0;
    this.scene.add(this.decalInstMesh);
    this.decalWriteIdx = 0;
    this.decalCount = 0;

    // Zero-allocation physics & bone sync scratch objects
    this._dummy = new THREE.Object3D();
    this._floorEuler = new THREE.Euler(0, 0, 0, "YXZ");
    this._tmpVel = new THREE.Vector3();
    this._bPos = new THREE.Vector3();
    this._bVel = new THREE.Vector3();
    this._vUp = new THREE.Vector3();
    this._vRight = new THREE.Vector3();
    this._vFwd = new THREE.Vector3();
    this._vOrthoRight = new THREE.Vector3();
    this._vLocalHips = new THREE.Vector3();
    this._vDirInParent = new THREE.Vector3();
    this._qParent = new THREE.Quaternion();
    this._qTargetWorld = new THREE.Quaternion();
    this._qTargetBasis = new THREE.Quaternion();
    this._qDelta = new THREE.Quaternion();
    this._mBasis = new THREE.Matrix4();
    this._vDecalPos = new THREE.Vector3();
  }

  /**
   * Converts a dying character's skeleton into a fixed-timestep Verlet physics ragdoll.
   */
  spawnRagdoll(charInst, hitImpulse, hitBoneZone = "chest", initVel = new THREE.Vector3(), droppedWeaponMesh = null) {
    // Disable frustum culling while ragdoll bones tumble away from root.position
    if (charInst.skinnedMeshes) {
      for (const sm of charInst.skinnedMeshes) sm.frustumCulled = false;
    }
    if (charInst.outlineMesh) {
      charInst.outlineMesh.frustumCulled = false;
    }
    charInst.root.updateMatrixWorld(true);

    // Detach held weapons from right & left hands
    if (charInst.weaponMount) {
      while (charInst.weaponMount.children.length > 0) {
        charInst.weaponMount.remove(charInst.weaponMount.children[0]);
      }
    }
    if (charInst.leftWeaponMount) {
      while (charInst.leftWeaponMount.children.length > 0) {
        charInst.leftWeaponMount.remove(charInst.leftWeaponMount.children[0]);
      }
    }

    const getBoneWorld = (name, fallback) => {
      const b = charInst.bones[name];
      const v = fallback ? fallback.clone() : new THREE.Vector3();
      if (b) b.getWorldPosition(v);
      return v;
    };

    // Sample joint world positions directly from the live animated Mixamo pose
    const pHips = getBoneWorld("mixamorigHips");
    const pChest = getBoneWorld("mixamorigSpine2");
    const pHead = getBoneWorld("mixamorigHeadTop_End", pChest.clone().add(new THREE.Vector3(0, 0.44, 0)));
    const pShoulderL = getBoneWorld("mixamorigLeftArm");
    const pElbowL = getBoneWorld("mixamorigLeftForeArm");
    const pHandL = getBoneWorld("mixamorigLeftHandIndex1", getBoneWorld("mixamorigLeftHand"));
    const pShoulderR = getBoneWorld("mixamorigRightArm");
    const pElbowR = getBoneWorld("mixamorigRightForeArm");
    const pHandR = getBoneWorld("mixamorigRightHandIndex1", getBoneWorld("mixamorigRightHand"));
    const pHipL = getBoneWorld("mixamorigLeftUpLeg");
    const pKneeL = getBoneWorld("mixamorigLeftLeg");
    const pFootL = getBoneWorld("mixamorigLeftFoot");
    const pHipR = getBoneWorld("mixamorigRightUpLeg");
    const pKneeR = getBoneWorld("mixamorigRightLeg");
    const pFootR = getBoneWorld("mixamorigRightFoot");

    if (droppedWeaponMesh) {
      this.spawnDroppedWeapon(droppedWeaponMesh, pHandR, initVel, hitImpulse);
    }

    // Clamp initial character velocity & lethal impulse so constraints never snap violently
    const clampedInitVel = initVel.clone().clampLength(0, 6.5);
    const clampedImpulse = hitImpulse.clone().clampLength(0, 11.5);

    const makeNode = (pos, radius = 0.085, weight = 1.0, disabled = false) => ({
      pos: pos.clone(),
      prev: pos.clone().addScaledVector(clampedInitVel, -FIXED_DT),
      radius,
      weight,
      disabled,
      bloodied: false,
      grounded: false,
    });

    const sev = charInst.severedZones;
    const nodes = {
      hips: makeNode(pHips, 0.14, 1.5),
      chest: makeNode(pChest, 0.16, 1.5),
      head: makeNode(pHead, 0.12, 0.9, sev.has("head")),
      shoulderL: makeNode(pShoulderL, 0.09, 1.0),
      elbowL: makeNode(pElbowL, 0.075, 0.7, sev.has("leftArm")),
      handL: makeNode(pHandL, 0.065, 0.5, sev.has("leftArm")),
      shoulderR: makeNode(pShoulderR, 0.09, 1.0),
      elbowR: makeNode(pElbowR, 0.075, 0.7, sev.has("rightArm")),
      handR: makeNode(pHandR, 0.065, 0.5, sev.has("rightArm")),
      hipL: makeNode(pHipL, 0.10, 1.1),
      kneeL: makeNode(pKneeL, 0.085, 0.85, sev.has("leftLeg")),
      footL: makeNode(pFootL, 0.075, 0.65, sev.has("leftLeg")),
      hipR: makeNode(pHipR, 0.10, 1.1),
      kneeR: makeNode(pKneeR, 0.085, 0.85, sev.has("rightLeg")),
      footR: makeNode(pFootR, 0.075, 0.65, sev.has("rightLeg")),
    };

    // Apply smooth, physically balanced knockback impulse (at FIXED_DT)
    const addVel = (node, scale) => {
      if (node.disabled) return;
      node.prev.addScaledVector(clampedImpulse, -FIXED_DT * scale);
    };
    addVel(nodes.chest, 0.92);
    addVel(nodes.hips, 0.72);
    addVel(nodes.shoulderL, 0.78);
    addVel(nodes.shoulderR, 0.78);
    addVel(nodes.hipL, 0.62);
    addVel(nodes.hipR, 0.62);
    if (hitBoneZone === "head") addVel(nodes.head, 1.35);
    else if (hitBoneZone === "leftArm") addVel(nodes.elbowL, 1.25);
    else if (hitBoneZone === "rightArm") addVel(nodes.elbowR, 1.25);
    else if (hitBoneZone === "leftLeg") addVel(nodes.kneeL, 1.15);
    else if (hitBoneZone === "rightLeg") addVel(nodes.kneeR, 1.15);
    else addVel(nodes.head, 0.75);

    // Distance constraints (with min/max bounds to preserve human anatomy without folding)
    const link = (a, b, stiffness = 0.95, minScale = 1.0, maxScale = 1.0) => {
      const nA = nodes[a];
      const nB = nodes[b];
      if (nA.disabled || nB.disabled) return null;
      return {
        a: nA,
        b: nB,
        dist: Math.max(0.05, nA.pos.distanceTo(nB.pos)),
        stiffness,
        minScale,
        maxScale,
      };
    };

    const constraints = [
      // Core skeleton segments
      link("hips", "chest", 0.98, 0.95, 1.05),
      link("chest", "head", 0.92, 0.90, 1.05),
      link("chest", "shoulderL", 0.98, 0.95, 1.05),
      link("chest", "shoulderR", 0.98, 0.95, 1.05),
      link("shoulderL", "shoulderR", 0.98, 0.94, 1.04),
      link("shoulderL", "elbowL", 0.98, 0.96, 1.04),
      link("elbowL", "handL", 0.95, 0.94, 1.05),
      link("shoulderR", "elbowR", 0.98, 0.96, 1.04),
      link("elbowR", "handR", 0.95, 0.94, 1.05),
      link("hips", "hipL", 0.98, 0.95, 1.05),
      link("hips", "hipR", 0.98, 0.95, 1.05),
      link("hipL", "hipR", 0.98, 0.94, 1.04),
      link("hipL", "kneeL", 0.98, 0.96, 1.04),
      link("kneeL", "footL", 0.95, 0.94, 1.05),
      link("hipR", "kneeR", 0.98, 0.96, 1.04),
      link("kneeR", "footR", 0.95, 0.94, 1.05),
      // Cross-bracing anti-collapse constraints
      link("hips", "shoulderL", 0.85, 0.88, 1.10),
      link("hips", "shoulderR", 0.85, 0.88, 1.10),
      link("shoulderL", "hipR", 0.72, 0.85, 1.14),
      link("shoulderR", "hipL", 0.72, 0.85, 1.14),
      link("hips", "head", 0.75, 0.82, 1.08),
      link("chest", "hipL", 0.80, 0.88, 1.10),
      link("chest", "hipR", 0.80, 0.88, 1.10),
      // Keep knees & elbows from collapsing through torso
      link("kneeL", "kneeR", 0.45, 0.65, 2.6),
      link("hips", "footL", 0.40, 0.55, 1.15),
      link("hips", "footR", 0.40, 0.55, 1.15),
    ].filter(Boolean);

    // Reset intermediate torso/collar bones to neutral rest so torso doesn't stay weirdly twisted
    for (const bName of [
      "mixamorigSpine",
      "mixamorigSpine1",
      "mixamorigSpine2",
      "mixamorigNeck",
      "mixamorigLeftShoulder",
      "mixamorigRightShoulder",
    ]) {
      const b = charInst.bones[bName];
      const r = charInst.restPose[bName];
      if (b && r) b.quaternion.copy(r.quat);
    }
    this.charFactory.syncAllSkeletons(charInst);
    charInst.root.updateMatrixWorld(true);

    // Precompute rest-pose directions in parent-local space for direct parent->child bone alignment
    const bonePairs = [
      ["mixamorigNeck", "mixamorigHead", nodes.chest, nodes.head, "head"],
      ["mixamorigLeftArm", "mixamorigLeftForeArm", nodes.shoulderL, nodes.elbowL, "leftArm"],
      ["mixamorigLeftForeArm", "mixamorigLeftHand", nodes.elbowL, nodes.handL, "leftArm"],
      ["mixamorigRightArm", "mixamorigRightForeArm", nodes.shoulderR, nodes.elbowR, "rightArm"],
      ["mixamorigRightForeArm", "mixamorigRightHand", nodes.elbowR, nodes.handR, "rightArm"],
      ["mixamorigLeftUpLeg", "mixamorigLeftLeg", nodes.hipL, nodes.kneeL, "leftLeg"],
      ["mixamorigLeftLeg", "mixamorigLeftFoot", nodes.kneeL, nodes.footL, "leftLeg"],
      ["mixamorigRightUpLeg", "mixamorigRightLeg", nodes.hipR, nodes.kneeR, "rightLeg"],
      ["mixamorigRightLeg", "mixamorigRightFoot", nodes.kneeR, nodes.footR, "rightLeg"],
    ];

    const aligners = [];
    for (const [bName, childName, nA, nB, zone] of bonePairs) {
      if (sev.has(zone)) continue;
      const bone = charInst.bones[bName];
      const rest = charInst.restPose[bName];
      const childRest = charInst.restPose[childName];
      if (!bone || !rest || !childRest) continue;

      const restDirInParent = childRest.pos.clone().applyQuaternion(rest.quat).normalize();
      aligners.push({
        bone,
        restQuat: rest.quat.clone(),
        restDirInParent,
        nA,
        nB,
      });
    }

    // Compute clean spine root basis from current rest-aligned upper torso
    const spineBone = charInst.bones["mixamorigHips"];
    const spineParent = spineBone?.parent;
    const up0 = nodes.chest.pos.clone().sub(nodes.hips.pos).normalize();
    const right0 = nodes.shoulderR.pos.clone().sub(nodes.shoulderL.pos).normalize();
    const fwd0 = new THREE.Vector3().crossVectors(up0, right0).normalize();
    if (fwd0.lengthSq() < 0.01) fwd0.set(0, 0, -1);
    const orthoRight0 = new THREE.Vector3().crossVectors(fwd0, up0).normalize();
    const restBasisQuat = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(orthoRight0, up0, fwd0)
    );
    const spineInitWorldQuat = new THREE.Quaternion();
    if (spineBone) spineBone.getWorldQuaternion(spineInitWorldQuat);
    const basisToSpineQuat = restBasisQuat.clone().invert().multiply(spineInitWorldQuat);

    this.ragdolls.push({
      charInst,
      nodes,
      nodeList: Object.values(nodes).filter((n) => !n.disabled),
      constraints,
      aligners,
      spineBone,
      spineParent,
      basisToSpineQuat,
      lastFwd: fwd0.clone(),
      sleepTimer: 0,
      sleeping: false,
      age: 0,
      ttl: 11.0,
    });
  }

  spawnDroppedWeapon(weaponMesh, pos, initVel, hitImpulse) {
    weaponMesh.position.copy(pos);
    weaponMesh.rotation.set(Math.random() * 3, Math.random() * 6, Math.random() * 3);
    this.scene.add(weaponMesh);
    const vel = initVel
      .clone()
      .multiplyScalar(0.5)
      .addScaledVector(hitImpulse, 0.22)
      .add(new THREE.Vector3((Math.random() - 0.5) * 2.5, 2.4 + Math.random() * 1.8, (Math.random() - 0.5) * 2.5));
    this.droppedWeapons.push({
      mesh: weaponMesh,
      pos: weaponMesh.position,
      vel,
      angVel: new THREE.Vector3((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12),
      sleeping: false,
      age: 0,
      ttl: 9.0,
    });
  }

  /**
   * Spawns a bloody severed limb or head chunk with bounce physics & blood trail.
   */
  spawnSeveredLimb(charInst, zoneName, worldPos, impulseVel) {
    const limbMesh = this.charFactory.createSeveredLimbMesh(charInst, zoneName);
    if (!limbMesh) return;

    limbMesh.position.copy(worldPos);
    limbMesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    this.scene.add(limbMesh);

    const vel = impulseVel
      .clone()
      .clampLength(0, 8.0)
      .add(new THREE.Vector3((Math.random() - 0.5) * 4.2, 2.8 + Math.random() * 3.2, (Math.random() - 0.5) * 4.2));

    this.limbs.push({
      mesh: limbMesh,
      pos: limbMesh.position,
      vel,
      angVel: new THREE.Vector3(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 16
      ),
      radius: zoneName === "head" ? 0.13 : 0.09,
      sleeping: false,
      age: 0,
      ttl: 11.0,
      dripTimer: 0,
    });

    this.spawnBloodBurst(worldPos, vel.clone().multiplyScalar(0.5), 18, true);
  }

  spawnBloodBurst(pos, dirVel = new THREE.Vector3(), count = 10, heavy = false) {
    const spread = heavy ? 5.2 : 3.2;
    for (let i = 0; i < count; i++) {
      if (this.bloodDrops.length >= MAX_BLOOD_DROPS) {
        this.bloodDrops.shift();
      }
      const s = heavy ? 0.7 + Math.random() * 1.1 : 0.44 + Math.random() * 0.72;
      this.bloodDrops.push({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        vx: dirVel.x + (Math.random() - 0.5) * spread,
        vy: dirVel.y + 1.2 + Math.random() * (heavy ? 4.2 : 2.6),
        vz: dirVel.z + (Math.random() - 0.5) * spread,
        scale: s,
        age: 0,
        ttl: 1.4,
        splatted: false,
      });
    }
  }

  _writeDecalMatrix() {
    this._dummy.updateMatrix();
    this.decalInstMesh.setMatrixAt(this.decalWriteIdx, this._dummy.matrix);
    this.decalWriteIdx = (this.decalWriteIdx + 1) % MAX_DECALS;
    if (this.decalCount < MAX_DECALS) this.decalCount++;
    this.decalInstMesh.count = this.decalCount;
    this.decalInstMesh.instanceMatrix.needsUpdate = true;
  }

  spawnBloodDecal(pos, scale = 1.0) {
    this._dummy.position.set(pos.x, pos.y + 0.016, pos.z);
    this._floorEuler.set(-Math.PI / 2, Math.random() * Math.PI * 2, 0);
    this._dummy.quaternion.setFromEuler(this._floorEuler);
    const sx = 0.45 * scale * (0.7 + Math.random() * 0.7);
    const sz = 0.45 * scale * (0.7 + Math.random() * 0.7);
    this._dummy.scale.set(sx, sz, 1);
    this._writeDecalMatrix();
  }

  spawnWallBloodSplatter(point, normal, scale = 1.0) {
    this._dummy.position.copy(point).addScaledVector(normal, 0.018);
    this._dummy.quaternion.setFromUnitVectors(_zAxis, normal);
    this._dummy.rotateZ(Math.random() * Math.PI * 2);
    const sx = 0.38 * scale * (0.75 + Math.random() * 0.65);
    const sy = 0.38 * scale * (0.75 + Math.random() * 0.8);
    this._dummy.scale.set(sx, sy, 1);
    this._writeDecalMatrix();
  }

  update(dt) {
    const clampedDt = Math.min(dt, 0.05);
    this.accumulator += clampedDt;

    // Fixed 60Hz ragdoll & physics step for 100% consistent behavior across framerates
    let steps = 0;
    while (this.accumulator >= FIXED_DT && steps < 3) {
      this._stepRagdolls(FIXED_DT);
      this.accumulator -= FIXED_DT;
      steps++;
    }

    // Update severed limbs, dropped weapons, and blood droplets
    this._updatePropsAndBlood(clampedDt);
  }

  _stepRagdolls(dt) {
    const tmpVel = this._tmpVel;
    const decalPos = this._vDecalPos;

    for (let i = this.ragdolls.length - 1; i >= 0; i--) {
      const r = this.ragdolls[i];
      r.age += dt;
      if (r.age >= r.ttl) {
        this.scene.remove(r.charInst.root);
        this.charFactory.disposeCharacter(r.charInst);
        this.ragdolls.splice(i, 1);
        continue;
      }

      if (r.age > r.ttl - 1.0) {
        r.charInst.root.position.y -= dt * 0.85;
        continue;
      }

      if (r.sleeping) continue;

      // Verlet integration with gentle air drag & settle sleep damping
      let allGrounded = true;
      let maxSpeedSq = 0;
      for (const n of r.nodeList) {
        let vx = n.pos.x - n.prev.x;
        let vy = n.pos.y - n.prev.y;
        let vz = n.pos.z - n.prev.z;

        const drag = n.grounded ? 0.86 : 0.988;
        vx *= drag;
        vy *= drag;
        vz *= drag;

        const v2 = vx * vx + vy * vy + vz * vz;
        if (v2 > maxSpeedSq) maxSpeedSq = v2;
        if (!n.grounded) allGrounded = false;

        // Micro-sleep on floor to eliminate jitter
        if (n.grounded && v2 < 0.000018) {
          vx = 0;
          vy = 0;
          vz = 0;
        }

        n.prev.copy(n.pos);
        n.pos.x += vx;
        n.pos.y += vy + GRAVITY * dt * dt;
        n.pos.z += vz;
        n.grounded = false;
      }

      // 6 constraint iterations + arena collisions
      for (let iter = 0; iter < 6; iter++) {
        for (const c of r.constraints) {
          const dx = c.b.pos.x - c.a.pos.x;
          const dy = c.b.pos.y - c.a.pos.y;
          const dz = c.b.pos.z - c.a.pos.z;
          const d = Math.hypot(dx, dy, dz) || 1e-6;
          const minD = c.dist * c.minScale;
          const maxD = c.dist * c.maxScale;
          let target = d;
          if (d < minD) target = minD;
          else if (d > maxD) target = maxD;
          if (target === d) continue;

          const diff = ((d - target) / d) * c.stiffness;
          const wSum = c.a.weight + c.b.weight;
          const wA = c.b.weight / wSum;
          const wB = c.a.weight / wSum;
          c.a.pos.x += dx * diff * wA;
          c.a.pos.y += dy * diff * wA;
          c.a.pos.z += dz * diff * wA;
          c.b.pos.x -= dx * diff * wB;
          c.b.pos.y -= dy * diff * wB;
          c.b.pos.z -= dz * diff * wB;
        }

        for (const n of r.nodeList) {
          tmpVel.subVectors(n.pos, n.prev).divideScalar(dt);
          const speedSqBefore = tmpVel.lengthSq();
          const hit = this.arena.resolveSphere(n.pos, tmpVel, n.radius, 0.14, 0.72);
          if (hit) {
            n.grounded = true;
            n.prev.copy(n.pos).addScaledVector(tmpVel, -dt);
            if (!n.bloodied && speedSqBefore > 5.76) {
              n.bloodied = true;
              decalPos.set(n.pos.x, n.pos.y - n.radius, n.pos.z);
              this.spawnBloodDecal(decalPos, 0.78);
            }
          }
        }
      }

      if (r.age > 0.6 && allGrounded && maxSpeedSq < 0.00004) {
        r.sleepTimer += dt;
        if (r.sleepTimer >= 0.35) r.sleeping = true;
      } else {
        r.sleepTimer = 0;
      }

      this._syncRagdollBones(r);
    }
  }

  _updatePropsAndBlood(dt) {
    const decalPos = this._vDecalPos;
    const bPos = this._bPos;
    const bVel = this._bVel;

    for (let i = this.droppedWeapons.length - 1; i >= 0; i--) {
      const w = this.droppedWeapons[i];
      w.age += dt;
      if (w.age >= w.ttl) {
        this.scene.remove(w.mesh);
        this.droppedWeapons.splice(i, 1);
        continue;
      }
      if (w.sleeping) continue;
      w.vel.y += GRAVITY * dt;
      w.pos.addScaledVector(w.vel, dt);
      w.mesh.rotation.x += w.angVel.x * dt;
      w.mesh.rotation.y += w.angVel.y * dt;
      w.mesh.rotation.z += w.angVel.z * dt;
      const hit = this.arena.resolveSphere(w.pos, w.vel, 0.12, 0.28, 0.74);
      if (hit) {
        w.angVel.multiplyScalar(0.65);
        if (w.vel.lengthSq() < 0.002 && w.angVel.lengthSq() < 0.02) {
          w.sleeping = true;
        }
      }
    }

    for (let i = this.limbs.length - 1; i >= 0; i--) {
      const l = this.limbs[i];
      l.age += dt;
      if (l.age >= l.ttl) {
        this.scene.remove(l.mesh);
        this.limbs.splice(i, 1);
        continue;
      }
      if (l.sleeping) continue;

      l.vel.y += GRAVITY * dt;
      l.pos.addScaledVector(l.vel, dt);
      l.mesh.rotation.x += l.angVel.x * dt;
      l.mesh.rotation.y += l.angVel.y * dt;
      l.mesh.rotation.z += l.angVel.z * dt;

      const hit = this.arena.resolveSphere(l.pos, l.vel, l.radius, 0.34, 0.78);
      if (hit) {
        l.angVel.multiplyScalar(0.75);
        if (l.vel.lengthSq() > 3.24) {
          decalPos.set(l.pos.x, l.pos.y - l.radius, l.pos.z);
          this.spawnBloodDecal(decalPos, 0.42);
        } else if (l.vel.lengthSq() < 0.002 && l.angVel.lengthSq() < 0.02) {
          l.sleeping = true;
        }
      }

      l.dripTimer += dt;
      if (l.age < 1.8 && l.vel.lengthSq() > 2.25 && l.dripTimer > 0.11) {
        l.dripTimer = 0;
        bVel.copy(l.vel).multiplyScalar(0.25);
        this.spawnBloodBurst(l.pos, bVel, 1, false);
      }
    }

    const dummy = this._dummy;
    dummy.quaternion.set(0, 0, 0, 1);
    const hadDrops = this.bloodInstMesh.count > 0;
    for (let i = this.bloodDrops.length - 1; i >= 0; i--) {
      const b = this.bloodDrops[i];
      b.age += dt;
      if (b.age >= b.ttl) {
        const last = this.bloodDrops.length - 1;
        if (i !== last) this.bloodDrops[i] = this.bloodDrops[last];
        this.bloodDrops.pop();
        continue;
      }
      if (!b.splatted) {
        b.vy += GRAVITY * dt;
        bPos.set(b.x + b.vx * dt, b.y + b.vy * dt, b.z + b.vz * dt);
        bVel.set(b.vx, b.vy, b.vz);
        const hit = this.arena.resolveSphere(bPos, bVel, 0.03, 0.1, 0.5);
        b.x = bPos.x;
        b.y = bPos.y;
        b.z = bPos.z;
        b.vx = bVel.x;
        b.vy = bVel.y;
        b.vz = bVel.z;
        if (hit) {
          b.splatted = true;
          if (Math.random() < 0.34) {
            this.spawnBloodDecal(bPos, 0.30 + Math.random() * 0.32);
          }
          b.age = Math.max(b.age, b.ttl - 0.15);
        }
      }
      dummy.position.set(b.x, b.y, b.z);
      dummy.scale.setScalar(b.scale);
      dummy.updateMatrix();
      this.bloodInstMesh.setMatrixAt(i, dummy.matrix);
    }
    this.bloodInstMesh.count = this.bloodDrops.length;
    if (this.bloodDrops.length > 0 || hadDrops) {
      this.bloodInstMesh.instanceMatrix.needsUpdate = true;
    }
  }

  _syncRagdollBones(r) {
    const { spineBone, spineParent, nodes, aligners, basisToSpineQuat, lastFwd } = r;
    if (!spineBone || !spineParent) return;

    const localHips = this._vLocalHips.copy(nodes.hips.pos);
    spineParent.worldToLocal(localHips);
    spineBone.position.copy(localHips);

    const up = this._vUp.subVectors(nodes.chest.pos, nodes.hips.pos);
    const right = this._vRight.subVectors(nodes.shoulderR.pos, nodes.shoulderL.pos);
    if (up.lengthSq() > 0.02 && right.lengthSq() > 0.02) {
      up.normalize();
      right.normalize();
      const fwd = this._vFwd.crossVectors(up, right);
      if (fwd.lengthSq() < 0.04) {
        fwd.copy(lastFwd);
      } else {
        fwd.normalize();
        lastFwd.copy(fwd);
      }
      const orthoRight = this._vOrthoRight.crossVectors(fwd, up).normalize();
      this._mBasis.makeBasis(orthoRight, up, fwd);
      this._qTargetBasis.setFromRotationMatrix(this._mBasis);
      this._qTargetWorld.copy(this._qTargetBasis).multiply(basisToSpineQuat);
      spineParent.getWorldQuaternion(this._qParent);
      spineBone.quaternion.copy(this._qParent.invert().multiply(this._qTargetWorld));
    }

    updateNodeWorld(spineBone);
    spineBone.updateMatrixWorld(true);

    const qParent = this._qParent;
    const dirInParent = this._vDirInParent;
    const deltaQuat = this._qDelta;

    for (let i = 0; i < aligners.length; i++) {
      const al = aligners[i];
      const bone = al.bone;
      if (!bone.parent) continue;
      bone.parent.getWorldQuaternion(qParent);

      dirInParent.subVectors(al.nB.pos, al.nA.pos);
      if (dirInParent.lengthSq() < 1e-6) continue;
      dirInParent.normalize().applyQuaternion(qParent.invert());

      deltaQuat.setFromUnitVectors(al.restDirInParent, dirInParent);
      bone.quaternion.copy(deltaQuat).multiply(al.restQuat);
      updateNodeWorld(bone);
    }

    spineBone.updateMatrixWorld(true);
  }

  clearAll() {
    for (const r of this.ragdolls) {
      this.scene.remove(r.charInst.root);
      this.charFactory.disposeCharacter(r.charInst);
    }
    for (const l of this.limbs) this.scene.remove(l.mesh);
    for (const w of this.droppedWeapons) this.scene.remove(w.mesh);
    this.ragdolls.length = 0;
    this.limbs.length = 0;
    this.droppedWeapons.length = 0;
    this.bloodDrops.length = 0;
    this.bloodInstMesh.count = 0;
    this.bloodInstMesh.instanceMatrix.needsUpdate = true;
    this.decalCount = 0;
    this.decalWriteIdx = 0;
    this.decalInstMesh.count = 0;
    this.decalInstMesh.instanceMatrix.needsUpdate = true;
  }
}
