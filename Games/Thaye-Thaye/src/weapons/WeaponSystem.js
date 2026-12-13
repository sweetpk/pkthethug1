import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {
  toToonMaterial,
  getInkEdgeMaterial,
  mergeStaticGeometries,
  mergeStaticEdges,
  getMaterialSignature,
} from "../graphics/CelShaderHelper.js";

export const WEAPON_STATS = {
  knife: {
    id: "knife",
    label: "KNIFE",
    slot: 1,
    damage: 75,
    headMult: 1.85,
    fireRate: 0.34,
    auto: false,
    range: 2.85,
    pellets: 1,
    spread: 0.0,
    adsSpread: 0.0,
    magSize: Infinity,
    reserveMax: Infinity,
    reloadTime: 0,
    recoilPitch: 0.015,
    recoilYaw: 0.01,
    impulse: 5.5,
    hitKnockback: 3.6,
    dismemberChance: 0.95,
    tracerColor: 0x38bdf8,
  },
  rifle: {
    id: "rifle",
    label: "RIFLE",
    slot: 2,
    damage: 24,
    headMult: 2.0,
    fireRate: 0.095,
    auto: true,
    range: 75,
    pellets: 1,
    spread: 0.016,
    adsSpread: 0.004,
    magSize: 30,
    reserveMax: 150,
    reloadTime: 1.25,
    recoilPitch: 0.022,
    recoilYaw: 0.008,
    impulse: 4.6,
    hitKnockback: 1.6,
    dismemberChance: 0.45,
    tracerColor: 0x38e8ff,
  },
  shotgun: {
    id: "shotgun",
    label: "SHOTGUN",
    slot: 3,
    damage: 14,
    headMult: 1.75,
    fireRate: 0.66,
    auto: false,
    range: 42,
    pellets: 9,
    spread: 0.068,
    adsSpread: 0.044,
    magSize: 6,
    reserveMax: 30,
    reloadTime: 1.55,
    recoilPitch: 0.145,
    recoilYaw: 0.042,
    impulse: 8.6,
    hitKnockback: 4.8,
    dismemberChance: 0.95,
    tracerColor: 0xffaa2b,
  },
  revolver: {
    id: "revolver",
    label: "REVOLVER",
    slot: 4,
    damage: 58,
    headMult: 2.15,
    fireRate: 0.24,
    auto: true,
    range: 68,
    pellets: 1,
    spread: 0.011,
    adsSpread: 0.0015,
    magSize: 6,
    reserveMax: 36,
    reloadTime: 1.45,
    recoilPitch: 0.115,
    recoilYaw: 0.030,
    impulse: 6.8,
    hitKnockback: 3.4,
    dismemberChance: 0.85,
    tracerColor: 0xffd166,
  },
  grenade: {
    id: "grenade",
    label: "M69 FRAG",
    slot: 5,
    damage: 135,
    headMult: 1.0,
    fireRate: 0.78,
    auto: false,
    range: 28,
    pellets: 1,
    spread: 0.0,
    adsSpread: 0.0,
    magSize: 4,
    reserveMax: 4,
    reloadTime: 0,
    recoilPitch: 0.03,
    recoilYaw: 0.01,
    impulse: 11.0,
    hitKnockback: 7.5,
    dismemberChance: 1.0,
    tracerColor: 0xff5a28,
  },
};

export class WeaponSystem {
  constructor(scene, camera) {
    this.scene = scene;
    this.camera = camera;
    this.templates = {};
    this.shells = [];
    this.sparks = [];
    this.grenades = [];

    // First-person viewmodel rig attached to camera
    this.vmRoot = new THREE.Group();
    this.camera.add(this.vmRoot);

    this.vmWeapons = {};
    this.vmMuzzleObj = {};
    this.vmMuzzlePos = {};
    this.muzzleFlashMesh = null;
    this.muzzleLight = null;
    this.flashTimer = 0;
    this.tpsMuzzleFlash = null;
    this.tpsMuzzleLight = null;
    this.tpsFlashTimer = 0;

    // Viewmodel animation state
    this.bobPhase = 0;
    this.recoilZ = 0;
    this.recoilPitch = 0;
    this.slashAnim = 0;
    this.throwAnim = 0;
    this.fireHoldTimer = 0;
    this.sprintTilt = 0;
    this.switchDrop = 0;
    this.adsAlpha = 0;
    this.swayX = 0;
    this.swayY = 0;

    // Shared instanced FX meshes (zero per-shot Mesh / Geometry allocations)
    this.sparkGeo = new THREE.BoxGeometry(0.032, 0.032, 0.032);
    this.sparkMat = new THREE.MeshBasicMaterial({ color: 0xffc64b });
    this.sparkInstMesh = new THREE.InstancedMesh(this.sparkGeo, this.sparkMat, 96);
    this.sparkInstMesh.frustumCulled = false;
    this.sparkInstMesh.count = 0;
    this.scene.add(this.sparkInstMesh);

    this.blastGeo = new THREE.IcosahedronGeometry(1, 2);
    this.ringGeo = new THREE.RingGeometry(0.82, 1.0, 24);
    this.ringGeo.rotateX(-Math.PI / 2);

    this.shellGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.038, 6);
    this.brassMat = new THREE.MeshBasicMaterial({ color: 0xe6b83c });
    this.shotShellMat = new THREE.MeshBasicMaterial({ color: 0xd92620 });
    this.brassShellInst = new THREE.InstancedMesh(this.shellGeo, this.brassMat, 36);
    this.brassShellInst.frustumCulled = false;
    this.brassShellInst.count = 0;
    this.shotShellInst = new THREE.InstancedMesh(this.shellGeo, this.shotShellMat, 36);
    this.shotShellInst.frustumCulled = false;
    this.shotShellInst.count = 0;
    this.scene.add(this.brassShellInst, this.shotShellInst);

    // Pre-allocated tracer line pool (32 slots)
    this.tracerPool = [];
    for (let i = 0; i < 32; i++) {
      const arr = new Float32Array(6);
      const geo = new THREE.BufferGeometry();
      const posAttr = new THREE.BufferAttribute(arr, 3);
      geo.setAttribute("position", posAttr);
      const mat = new THREE.LineBasicMaterial({
        color: 0x38e8ff,
        transparent: true,
        opacity: 0.9,
      });
      const line = new THREE.Line(geo, mat);
      line.visible = false;
      line.frustumCulled = false;
      this.scene.add(line);
      this.tracerPool.push({ line, mat, posAttr, arr, age: 0, ttl: 0.085, active: false });
    }

    // Pre-allocated explosion blast pool (6 slots)
    this.blastPool = [];
    for (let i = 0; i < 6; i++) {
      const fireballMat = new THREE.MeshBasicMaterial({
        color: 0xffb32c,
        transparent: true,
        opacity: 0.95,
      });
      const fireball = new THREE.Mesh(this.blastGeo, fireballMat);
      fireball.visible = false;
      fireball.frustumCulled = false;

      const waveMat = new THREE.MeshBasicMaterial({
        color: 0xff4b24,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const wave = new THREE.Mesh(this.ringGeo, waveMat);
      wave.visible = false;
      wave.frustumCulled = false;

      this.scene.add(fireball, wave);
      this.blastPool.push({ fireball, fireballMat, wave, waveMat, age: 0, ttl: 0.42, active: false });
    }

    // Scratch temporaries
    this._dummy = new THREE.Object3D();
    this._vmHipPos = new THREE.Vector3();
    this._vmAdsPos = new THREE.Vector3();
    this._tmpMuzzle = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
    this._tmpUp = new THREE.Vector3();
    this._tmpLocalPort = new THREE.Vector3();
    this._tmpSparkPos = new THREE.Vector3();
    this._tmpSparkNorm = new THREE.Vector3();
  }

  _mergeWeaponTemplate(id, rawTpl) {
    rawTpl.updateMatrixWorld(true);
    const buckets = new Map();
    const edgeParts = [];
    const oldMeshes = [];
    let muzzleWorldPos = null;

    const muzzleObj = rawTpl.getObjectByName("MuzzlePoint");
    if (muzzleObj) {
      muzzleWorldPos = new THREE.Vector3();
      muzzleObj.getWorldPosition(muzzleWorldPos);
    }

    rawTpl.traverse((o) => {
      if (!o.isMesh) return;
      oldMeshes.push(o);
      const m = o.matrixWorld.clone();
      const sig = getMaterialSignature(o.material);
      let bucket = buckets.get(sig);
      if (!bucket) {
        bucket = { origMat: o.material, parts: [] };
        buckets.set(sig, bucket);
      }
      bucket.parts.push({ geo: o.geometry, matrix: m });
      edgeParts.push({ geo: o.geometry, matrix: m, threshold: 26 });
    });

    const mergedGroup = new THREE.Group();
    mergedGroup.name = rawTpl.name || id;
    for (const bucket of buckets.values()) {
      const geo = mergeStaticGeometries(bucket.parts);
      const mat = toToonMaterial(bucket.origMat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mergedGroup.add(mesh);
    }
    if (edgeParts.length > 0) {
      const edges = new THREE.LineSegments(mergeStaticEdges(edgeParts), getInkEdgeMaterial());
      edges.name = `${id}_MergedInkEdges`;
      edges.renderOrder = 1;
      mergedGroup.add(edges);
    }
    if (muzzleWorldPos) {
      const mp = new THREE.Object3D();
      mp.name = "MuzzlePoint";
      mp.position.copy(muzzleWorldPos);
      mergedGroup.add(mp);
    }

    for (const o of oldMeshes) {
      o.geometry?.dispose?.();
      if (Array.isArray(o.material)) o.material.forEach((mt) => mt?.dispose?.());
      else o.material?.dispose?.();
    }
    return mergedGroup;
  }

  async load() {
    const loader = new GLTFLoader();
    const [knife, rifle, shotgun, revolver, grenade] = await Promise.all([
      loader.loadAsync("./assets/weapons/knife.glb"),
      loader.loadAsync("./assets/weapons/rifle.glb"),
      loader.loadAsync("./assets/weapons/shotgun.glb"),
      loader.loadAsync("./assets/weapons/revolver.glb"),
      loader.loadAsync("./assets/weapons/grenade.glb"),
    ]);

    const rawTemplates = {
      knife: knife.scene,
      rifle: rifle.scene,
      shotgun: shotgun.scene,
      revolver: revolver.scene,
      grenade: grenade.scene,
    };

    for (const [id, rawTpl] of Object.entries(rawTemplates)) {
      const merged = this._mergeWeaponTemplate(id, rawTpl);
      this.templates[id] = merged;

      const vm = merged.clone(true);
      vm.visible = false;
      this.vmRoot.add(vm);
      this.vmWeapons[id] = vm;
      const muzzle = vm.getObjectByName("MuzzlePoint") || null;
      this.vmMuzzleObj[id] = muzzle;
      this.vmMuzzlePos[id] = muzzle ? muzzle.position.clone() : null;
    }

    // Muzzle flash sprite + point light
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffd269,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const flashGroup = new THREE.Group();
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.18), flashMat);
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.18), flashMat);
    p2.rotation.z = Math.PI / 4;
    flashGroup.add(p1, p2);
    flashGroup.visible = false;
    this.vmRoot.add(flashGroup);
    this.muzzleFlashMesh = flashGroup;

    this.muzzleLight = new THREE.PointLight(0xffb84d, 0, 7.0);
    this.vmRoot.add(this.muzzleLight);

    // 3rd-person world-space muzzle flash + point light
    this.tpsMuzzleFlash = flashGroup.clone();
    this.tpsMuzzleFlash.visible = false;
    this.scene.add(this.tpsMuzzleFlash);
    this.tpsMuzzleLight = new THREE.PointLight(0xffb84d, 0, 7.5);
    this.scene.add(this.tpsMuzzleLight);

    // Glowing cyan crescent slash arc for melee swings
    const arcGeo = new THREE.RingGeometry(0.18, 0.28, 20, 1, -0.5, Math.PI * 0.9);
    this.slashArcMat = new THREE.MeshBasicMaterial({
      color: 0x38e8ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.slashArcMesh = new THREE.Mesh(arcGeo, this.slashArcMat);
    this.slashArcMesh.position.set(0.02, -0.05, -0.55);
    this.slashArcMesh.visible = false;
    this.vmRoot.add(this.slashArcMesh);
  }

  /**
   * Clones a 3rd-person weapon mesh sized and oriented for a character's hand.R bone.
   */
  createThirdPersonModel(weaponId) {
    const tpl = this.templates[weaponId];
    if (!tpl) return new THREE.Group();
    const clone = tpl.clone(true);
    clone.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });
    return clone;
  }

  attachToCharacterHand(charInst, weaponId, hand = "right") {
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
    if (!weaponId) return;

    const useLeft = hand === "left";
    const mount = useLeft ? charInst.leftWeaponMount : charInst.weaponMount;
    if (!mount) return;

    const mesh = this.createThirdPersonModel(weaponId);
    // Compensate for FBX bone scale so weapon stays true 1:1 meter size
    // Orientation is kept aligned straight forward along character aim by ProceduralAnimator
    const ws = (useLeft ? charInst.leftHandWorldScale : charInst.handWorldScale) || new THREE.Vector3(1, 1, 1);
    const invS = ws.x > 1e-5 ? 1.0 / ws.x : 1.0;
    mesh.scale.setScalar(invS);
    mount.add(mesh);
  }

  setActiveViewmodel(weaponId, visible = true) {
    for (const [id, vm] of Object.entries(this.vmWeapons)) {
      vm.visible = visible && id === weaponId;
    }
    if (!visible) {
      this.flashTimer = 0;
      if (this.muzzleFlashMesh) this.muzzleFlashMesh.visible = false;
      if (this.muzzleLight) this.muzzleLight.intensity = 0;
      if (this.slashArcMesh) this.slashArcMesh.visible = false;
    }
  }

  addSway(dx, dy) {
    this.swayX = THREE.MathUtils.clamp(this.swayX - dx * 0.00018, -0.028, 0.028);
    this.swayY = THREE.MathUtils.clamp(this.swayY + dy * 0.00018, -0.025, 0.025);
  }

  triggerFireFX(weaponId, thirdPersonChar = null, leftHanded = false) {
    this.fireHoldTimer = 0.36;
    if (weaponId === "knife") {
      this.slashAnim = 1.0;
      if (!thirdPersonChar && this.slashArcMesh) {
        this.slashLeftHanded = !!leftHanded;
        this.slashArcMesh.visible = true;
        this.slashArcMesh.position.x = leftHanded ? -0.02 : 0.02;
        this.slashArcMesh.rotation.set(0.35, leftHanded ? 0.25 : -0.25, leftHanded ? 0.45 : -0.45);
        this.slashArcMesh.scale.set(leftHanded ? -0.85 : 0.85, 0.85, 1);
        this.slashArcMat.opacity = 0.85;
      }
      return;
    }
    if (weaponId === "grenade") {
      this.throwAnim = 1.0;
      return;
    }
    const adsScale = 1 - this.adsAlpha * 0.30;
    this.recoilZ = (weaponId === "shotgun" ? 0.17 : weaponId === "revolver" ? 0.12 : 0.048) * adsScale;
    this.recoilPitch = (weaponId === "shotgun" ? 0.30 : weaponId === "revolver" ? 0.38 : 0.055) * adsScale;

    if (thirdPersonChar) {
      if (weaponId === "rifle" || weaponId === "shotgun") {
        const tpsGun = thirdPersonChar.weaponMount?.children?.[0];
        if (tpsGun) {
          thirdPersonChar.root.updateMatrixWorld(true);
          this._spawnShellCasing(weaponId, tpsGun, thirdPersonChar.root.quaternion, true);
        }
      }
      return;
    }

    this.flashTimer = 0.048;

    const vm = this.vmWeapons[weaponId];
    if (vm && this.muzzleFlashMesh) {
      const cachedMuzzle = this.vmMuzzlePos[weaponId];
      if (cachedMuzzle) this._tmpMuzzle.copy(cachedMuzzle);
      else this._tmpMuzzle.set(0, 0.05, -0.66);
      this.muzzleFlashMesh.position.copy(vm.position).add(this._tmpMuzzle);
      this.muzzleFlashMesh.rotation.z = Math.random() * Math.PI;
      this.muzzleFlashMesh.scale.setScalar(weaponId === "shotgun" ? 1.55 : weaponId === "revolver" ? 1.25 : 0.95);
      this.muzzleFlashMesh.visible = true;
      this.muzzleLight.position.copy(this.muzzleFlashMesh.position);
      this.muzzleLight.intensity = weaponId === "shotgun" ? 9 : weaponId === "revolver" ? 7 : 5;
      if (weaponId === "rifle" || weaponId === "shotgun") {
        this._spawnShellCasing(weaponId, vm, this.camera.quaternion, false);
      }
    }
  }

  _spawnShellCasing(weaponId, gunObj, basisQuat, isThirdPerson = false) {
    if (this.shells.length >= 36) {
      this.shells.shift();
    }
    const isShotgun = weaponId === "shotgun";
    const tpsMult = isThirdPerson ? 1.2 : 1.0;
    const sx = isShotgun ? 1.45 * tpsMult : tpsMult;
    const sy = isShotgun ? 1.4 * tpsMult : tpsMult;
    const sz = isShotgun ? 1.45 * tpsMult : tpsMult;

    this._tmpLocalPort.set(
      isThirdPerson ? 0.03 : 0.04,
      isThirdPerson ? 0.05 : 0.04,
      isThirdPerson ? -0.08 : -0.07
    );
    gunObj.localToWorld(this._tmpLocalPort);

    this._tmpRight.set(1, 0, 0).applyQuaternion(basisQuat);
    this._tmpUp.set(0, 1, 0).applyQuaternion(basisQuat);
    const rSpeed = 1.8 + Math.random() * 0.9;
    const uSpeed = 1.5 + Math.random() * 0.7;

    this.shells.push({
      isShotgun,
      x: this._tmpLocalPort.x,
      y: this._tmpLocalPort.y,
      z: this._tmpLocalPort.z,
      rx: Math.random() * 3,
      ry: Math.random() * 3,
      rz: Math.random() * 3,
      sx,
      sy,
      sz,
      vx: this._tmpRight.x * rSpeed + this._tmpUp.x * uSpeed,
      vy: this._tmpRight.y * rSpeed + this._tmpUp.y * uSpeed,
      vz: this._tmpRight.z * rSpeed + this._tmpUp.z * uSpeed,
      ax: 14,
      ay: 18,
      az: 12,
      age: 0,
      ttl: 1.8,
    });
  }

  triggerSwitch() {
    this.switchDrop = 0.22;
  }

  triggerThirdPersonFlash(pos, dir, weaponId) {
    if (!this.tpsMuzzleFlash || !this.tpsMuzzleLight) return;
    this.tpsFlashTimer = 0.052;
    this.tpsMuzzleFlash.position.copy(pos);
    this.tpsMuzzleFlash.lookAt(pos.x + dir.x, pos.y + dir.y, pos.z + dir.z);
    this.tpsMuzzleFlash.rotateZ(Math.random() * Math.PI);
    this.tpsMuzzleFlash.scale.setScalar(
      weaponId === "shotgun" ? 1.8 : weaponId === "revolver" ? 1.45 : 1.05
    );
    this.tpsMuzzleFlash.visible = true;
    this.tpsMuzzleLight.position.copy(pos);
    this.tpsMuzzleLight.intensity = weaponId === "shotgun" ? 9.5 : weaponId === "revolver" ? 7.5 : 5.5;
  }

  updateViewmodel(dt, weaponId, moveSpeed, grounded, isSprinting, isADS, isReloading, reloadProg, leftHanded = false) {
    this.swayX = THREE.MathUtils.lerp(this.swayX, 0, Math.min(1, dt * 12));
    this.swayY = THREE.MathUtils.lerp(this.swayY, 0, Math.min(1, dt * 12));
    this.recoilZ = THREE.MathUtils.lerp(this.recoilZ, 0, Math.min(1, dt * 16));
    this.recoilPitch = THREE.MathUtils.lerp(this.recoilPitch, 0, Math.min(1, dt * 14));
    this.switchDrop = THREE.MathUtils.lerp(this.switchDrop, 0, Math.min(1, dt * 11));
    this.slashAnim = Math.max(0, this.slashAnim - dt * 4.2);
    this.throwAnim = Math.max(0, this.throwAnim - dt * 2.8);
    this.fireHoldTimer = Math.max(0, this.fireHoldTimer - dt);

    const targetAds = isADS && weaponId !== "knife" && weaponId !== "grenade" && !isReloading && !isSprinting ? 1 : 0;
    this.adsAlpha = THREE.MathUtils.lerp(this.adsAlpha, targetAds, Math.min(1, dt * 14));

    const wantSprintCarry =
      isSprinting &&
      this.adsAlpha < 0.1 &&
      this.fireHoldTimer <= 0 &&
      !isReloading &&
      this.slashAnim <= 0 &&
      this.throwAnim <= 0;
    const tiltSpeed = wantSprintCarry ? 10 : 28;
    this.sprintTilt = THREE.MathUtils.lerp(this.sprintTilt, wantSprintCarry ? 1 : 0, Math.min(1, dt * tiltSpeed));

    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) {
        if (this.muzzleFlashMesh) this.muzzleFlashMesh.visible = false;
        if (this.muzzleLight) this.muzzleLight.intensity = 0;
      }
    }

    const vm = this.vmWeapons[weaponId];
    if (!vm) return;

    const bobAmp = grounded && moveSpeed > 0.3 ? Math.min(1, moveSpeed / 6.5) * (1 - this.adsAlpha * 0.72) : 0;
    if (bobAmp > 0.02) {
      this.bobPhase += dt * (isSprinting ? 13 : 9.2);
    } else {
      this.bobPhase += dt * 1.6;
    }

    const bobX = Math.cos(this.bobPhase * 0.5) * 0.011 * bobAmp + Math.sin(this.bobPhase * 0.5) * 0.0018 * (1 - this.adsAlpha * 0.8);
    const bobY =
      Math.abs(Math.sin(this.bobPhase)) * 0.012 * bobAmp +
      Math.sin(this.bobPhase) * (0.0022 * (1 - this.adsAlpha * 0.8));

    const isLeftKnife = !!leftHanded && weaponId === "knife";
    const sideSign = isLeftKnife ? -1 : 1;

    // Base hip & ADS offsets per weapon (reused scratch vectors)
    const hipPos = this._vmHipPos;
    const adsPos = this._vmAdsPos;
    if (weaponId === "knife") {
      hipPos.set(0.24 * sideSign, -0.22, -0.34);
      adsPos.copy(hipPos);
    } else if (weaponId === "grenade") {
      hipPos.set(0.22, -0.20, -0.34);
      adsPos.copy(hipPos);
    } else if (weaponId === "revolver") {
      hipPos.set(0.22, -0.20, -0.32);
      adsPos.set(0.0, -0.121, -0.23);
    } else if (weaponId === "shotgun") {
      hipPos.set(0.22, -0.21, -0.30);
      adsPos.set(0.0, -0.112, -0.22);
    } else {
      hipPos.set(0.21, -0.20, -0.29);
      adsPos.set(0.0, -0.109, -0.21);
    }

    const pos = hipPos.lerp(adsPos, this.adsAlpha);
    pos.x += bobX + this.swayX * (1 - this.adsAlpha * 0.6);
    pos.y += bobY + this.swayY * (1 - this.adsAlpha * 0.6) - this.switchDrop;
    pos.z += this.recoilZ;

    vm.position.copy(pos);
    vm.rotation.set(this.recoilPitch, 0, 0);

    if (weaponId === "knife") {
      vm.rotation.set(0.32, -0.35 * sideSign, 0.25 * sideSign);
      if (this.slashAnim > 0) {
        const p = 1 - this.slashAnim; // 0 -> 1
        const swing = Math.sin(p * Math.PI);
        vm.position.x -= (swing * 0.34 - (p < 0.2 ? 0.06 : 0)) * sideSign;
        vm.position.y -= swing * 0.08;
        vm.position.z -= swing * 0.22;
        vm.rotation.z += swing * 1.65 * sideSign;
        vm.rotation.y += swing * 1.15 * sideSign;
        vm.rotation.x -= swing * 0.85;

        if (this.slashArcMesh) {
          const arcSign = this.slashLeftHanded ? -1 : 1;
          const arcScale = 0.85 + p * 0.45;
          this.slashArcMesh.rotation.z = (-0.8 + p * 2.2) * arcSign;
          this.slashArcMesh.scale.set(arcSign * arcScale, arcScale, 1);
          this.slashArcMat.opacity = Math.max(0, (1 - p) * 0.85);
        }
      } else if (this.slashArcMesh) {
        this.slashArcMesh.visible = false;
      }
    } else if (weaponId === "grenade") {
      vm.rotation.set(0.15, -0.3, 0.1);
      if (this.throwAnim > 0) {
        const p = 1 - this.throwAnim;
        const fwd = Math.sin(p * Math.PI);
        vm.position.z -= fwd * 0.28;
        vm.position.y -= fwd * 0.14;
        vm.rotation.x -= fwd * 1.25;
      }
    } else if (isReloading) {
      const dip = Math.sin(reloadProg * Math.PI);
      vm.position.y -= dip * 0.14;
      vm.rotation.x -= dip * 0.52;
      vm.rotation.z += dip * 0.35;
    }

    if (this.sprintTilt > 0.005) {
      vm.rotation.y += 0.42 * this.sprintTilt * sideSign;
      vm.rotation.x -= 0.18 * this.sprintTilt;
      vm.position.x += 0.03 * this.sprintTilt * sideSign;
    }
  }

  getMuzzleWorldPos(weaponId, fallbackPos, fallbackDir) {
    const vm = this.vmWeapons[weaponId];
    if (vm && vm.visible) {
      const muzzle = this.vmMuzzleObj[weaponId];
      if (muzzle) {
        const out = new THREE.Vector3();
        muzzle.getWorldPosition(out);
        return out;
      }
    }
    return fallbackPos.clone().addScaledVector(fallbackDir, 0.65).add(new THREE.Vector3(0, -0.12, 0));
  }

  spawnTracer(start, end, color = 0x38e8ff) {
    let slot = null;
    let oldest = this.tracerPool[0];
    for (let i = 0; i < this.tracerPool.length; i++) {
      const t = this.tracerPool[i];
      if (!t.active) {
        slot = t;
        break;
      }
      if (t.age > oldest.age) oldest = t;
    }
    if (!slot) slot = oldest;

    const arr = slot.arr;
    arr[0] = start.x;
    arr[1] = start.y;
    arr[2] = start.z;
    arr[3] = end.x;
    arr[4] = end.y;
    arr[5] = end.z;
    slot.posAttr.needsUpdate = true;
    slot.mat.color.setHex(color);
    slot.mat.opacity = 0.9;
    slot.age = 0;
    slot.ttl = 0.085;
    slot.active = true;
    slot.line.visible = true;
  }

  spawnImpactSparks(pos, normal, count = 6) {
    for (let i = 0; i < count; i++) {
      if (this.sparks.length >= 96) {
        this.sparks.shift();
      }
      const speed = 2.2 + Math.random() * 3.5;
      this.sparks.push({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        vx: normal.x * speed + (Math.random() - 0.5) * 4,
        vy: normal.y * speed + Math.random() * 3.2,
        vz: normal.z * speed + (Math.random() - 0.5) * 4,
        age: 0,
        ttl: 0.25 + Math.random() * 0.18,
      });
    }
  }

  spawnGrenade(origin, dir, thrower, inheritVel = new THREE.Vector3(), gid = null) {
    const mesh = this.createThirdPersonModel("grenade");
    mesh.scale.setScalar(1.35);
    mesh.position.copy(origin);
    this.scene.add(mesh);

    const vel = dir
      .clone()
      .multiplyScalar(17.2)
      .add(new THREE.Vector3(0, 3.1, 0))
      .addScaledVector(inheritVel, 0.35);

    this.grenades.push({
      gid,
      mesh,
      pos: origin.clone(),
      vel,
      angVel: new THREE.Vector3(10, 7, 13),
      thrower,
      fuse: 1.65,
      bounceCooldown: 0,
    });
  }

  removeGrenadeById(gid) {
    if (gid == null) return false;
    const idx = this.grenades.findIndex((g) => g.gid === gid);
    if (idx === -1) return false;
    const [g] = this.grenades.splice(idx, 1);
    this.scene.remove(g.mesh);
    return true;
  }

  spawnExplosion(pos) {
    // Cel-shaded core fireball + expanding blast sphere + ground scorch ring (pooled)
    let slot = null;
    let oldest = this.blastPool[0];
    for (let i = 0; i < this.blastPool.length; i++) {
      const b = this.blastPool[i];
      if (!b.active) {
        slot = b;
        break;
      }
      if (b.age > oldest.age) oldest = b;
    }
    if (!slot) slot = oldest;

    slot.fireball.position.copy(pos);
    slot.fireball.scale.setScalar(0.5);
    slot.fireballMat.color.setHex(0xffb32c);
    slot.fireballMat.opacity = 0.95;
    slot.fireball.visible = true;

    slot.wave.position.set(pos.x, Math.max(0.05, pos.y), pos.z);
    slot.wave.scale.setScalar(0.6);
    slot.waveMat.opacity = 0.72;
    slot.wave.visible = true;

    slot.age = 0;
    slot.ttl = 0.42;
    slot.active = true;

    this._tmpSparkPos.set(pos.x, pos.y + 0.25, pos.z);
    this._tmpSparkNorm.set(0, 1, 0);
    this.spawnImpactSparks(this._tmpSparkPos, this._tmpSparkNorm, 22);
  }

  clearProjectiles() {
    for (let i = 0; i < this.tracerPool.length; i++) {
      const t = this.tracerPool[i];
      t.active = false;
      t.line.visible = false;
    }
    this.sparks.length = 0;
    this.sparkInstMesh.count = 0;
    this.sparkInstMesh.instanceMatrix.needsUpdate = true;
    this.shells.length = 0;
    this.brassShellInst.count = 0;
    this.brassShellInst.instanceMatrix.needsUpdate = true;
    this.shotShellInst.count = 0;
    this.shotShellInst.instanceMatrix.needsUpdate = true;
    for (const g of this.grenades) this.scene.remove(g.mesh);
    this.grenades.length = 0;
    for (let i = 0; i < this.blastPool.length; i++) {
      const b = this.blastPool[i];
      b.active = false;
      b.fireball.visible = false;
      b.wave.visible = false;
    }
    this.flashTimer = 0;
    if (this.muzzleFlashMesh) this.muzzleFlashMesh.visible = false;
    if (this.muzzleLight) this.muzzleLight.intensity = 0;
    if (this.slashArcMesh) this.slashArcMesh.visible = false;
    this.tpsFlashTimer = 0;
    if (this.tpsMuzzleFlash) this.tpsMuzzleFlash.visible = false;
    if (this.tpsMuzzleLight) this.tpsMuzzleLight.intensity = 0;
  }

  updateFX(dt, arena = null, onDetonate = null, onBounce = null) {
    if (this.tpsFlashTimer > 0) {
      this.tpsFlashTimer -= dt;
      if (this.tpsFlashTimer <= 0) {
        if (this.tpsMuzzleFlash) this.tpsMuzzleFlash.visible = false;
        if (this.tpsMuzzleLight) this.tpsMuzzleLight.intensity = 0;
      }
    }

    for (let i = 0; i < this.tracerPool.length; i++) {
      const t = this.tracerPool[i];
      if (!t.active) continue;
      t.age += dt;
      if (t.age >= t.ttl) {
        t.active = false;
        t.line.visible = false;
      } else {
        t.mat.opacity = 1.0 - t.age / t.ttl;
      }
    }

    const dummy = this._dummy;
    dummy.rotation.set(0, 0, 0);
    const hadSparks = this.sparkInstMesh.count > 0;
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.age += dt;
      if (s.age >= s.ttl) {
        const last = this.sparks.length - 1;
        if (i !== last) this.sparks[i] = this.sparks[last];
        this.sparks.pop();
      } else {
        s.vy -= 15 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;
        dummy.position.set(s.x, s.y, s.z);
        dummy.scale.setScalar(1 - s.age / s.ttl);
        dummy.updateMatrix();
        this.sparkInstMesh.setMatrixAt(i, dummy.matrix);
      }
    }
    this.sparkInstMesh.count = this.sparks.length;
    if (this.sparks.length > 0 || hadSparks) {
      this.sparkInstMesh.instanceMatrix.needsUpdate = true;
    }

    const hadBrass = this.brassShellInst.count > 0;
    const hadShot = this.shotShellInst.count > 0;
    let brassCount = 0;
    let shotCount = 0;
    for (let i = this.shells.length - 1; i >= 0; i--) {
      const sh = this.shells[i];
      sh.age += dt;
      if (sh.age >= sh.ttl) {
        const last = this.shells.length - 1;
        if (i !== last) this.shells[i] = this.shells[last];
        this.shells.pop();
        continue;
      }
      sh.vy -= 16 * dt;
      sh.x += sh.vx * dt;
      sh.y += sh.vy * dt;
      sh.z += sh.vz * dt;
      sh.rx += sh.ax * dt;
      sh.ry += sh.ay * dt;
      sh.rz += sh.az * dt;
      if (sh.y < 0.02) {
        sh.y = 0.02;
        sh.vy = Math.abs(sh.vy) * 0.45;
        sh.vx *= 0.72;
        sh.vz *= 0.72;
        sh.ax *= 0.6;
        sh.ay *= 0.6;
        sh.az *= 0.6;
      }
      dummy.position.set(sh.x, sh.y, sh.z);
      dummy.rotation.set(sh.rx, sh.ry, sh.rz);
      dummy.scale.set(sh.sx, sh.sy, sh.sz);
      dummy.updateMatrix();
      if (sh.isShotgun) {
        if (shotCount < 36) this.shotShellInst.setMatrixAt(shotCount++, dummy.matrix);
      } else {
        if (brassCount < 36) this.brassShellInst.setMatrixAt(brassCount++, dummy.matrix);
      }
    }
    this.brassShellInst.count = brassCount;
    this.shotShellInst.count = shotCount;
    if (brassCount > 0 || hadBrass) this.brassShellInst.instanceMatrix.needsUpdate = true;
    if (shotCount > 0 || hadShot) this.shotShellInst.instanceMatrix.needsUpdate = true;

    for (let i = this.grenades.length - 1; i >= 0; i--) {
      const g = this.grenades[i];
      g.fuse -= dt;
      g.bounceCooldown = Math.max(0, g.bounceCooldown - dt);
      g.vel.y -= 18.5 * dt;
      g.pos.addScaledVector(g.vel, dt);
      g.mesh.position.copy(g.pos);
      g.mesh.rotation.x += g.angVel.x * dt;
      g.mesh.rotation.y += g.angVel.y * dt;
      g.mesh.rotation.z += g.angVel.z * dt;

      if (arena) {
        const hit = arena.resolveSphere(g.pos, g.vel, 0.12, 0.48, 0.76);
        if (hit) {
          g.mesh.position.copy(g.pos);
          g.angVel.multiplyScalar(0.75);
          if (g.bounceCooldown <= 0 && g.vel.length() > 1.8) {
            g.bounceCooldown = 0.14;
            onBounce?.(g.pos);
          }
        }
      }

      if (g.fuse <= 0) {
        this.scene.remove(g.mesh);
        this.grenades.splice(i, 1);
        this.spawnExplosion(g.pos);
        onDetonate?.(g);
      }
    }

    for (let i = 0; i < this.blastPool.length; i++) {
      const b = this.blastPool[i];
      if (!b.active) continue;
      b.age += dt;
      if (b.age >= b.ttl) {
        b.active = false;
        b.fireball.visible = false;
        b.wave.visible = false;
      } else {
        const t = b.age / b.ttl;
        const fScale = 0.5 + Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.5) * 3.8;
        b.fireball.scale.setScalar(fScale);
        b.fireballMat.opacity = Math.max(0, 1 - t * 1.15);
        b.fireballMat.color.setHex(t < 0.25 ? 0xffe47a : t < 0.55 ? 0xff7b24 : 0x524b4a);

        b.wave.scale.setScalar(0.6 + t * 5.8);
        b.waveMat.opacity = Math.max(0, 0.78 * (1 - t));
      }
    }
  }
}
