import * as THREE from "three";
import { WEAPON_STATS } from "../weapons/WeaponSystem.js";
import { ProceduralAnimator } from "../characters/ProceduralAnimator.js";

const _oc = new THREE.Vector3();
const _bpCenter = new THREE.Vector3();

const HIT_SPHERE_SPECS = [
  ["mixamorigHead", "head", 0.17, 0.11],
  ["mixamorigSpine2", "chest", 0.24, 0],
  ["mixamorigSpine", "chest", 0.22, 0],
  ["mixamorigLeftForeArm", "leftArm", 0.15, 0],
  ["mixamorigLeftArm", "leftArm", 0.15, 0],
  ["mixamorigRightForeArm", "rightArm", 0.15, 0],
  ["mixamorigRightArm", "rightArm", 0.15, 0],
  ["mixamorigLeftUpLeg", "leftLeg", 0.17, -0.05],
  ["mixamorigLeftLeg", "leftLeg", 0.15, -0.05],
  ["mixamorigRightUpLeg", "rightLeg", 0.17, -0.05],
  ["mixamorigRightLeg", "rightLeg", 0.15, -0.05],
];

export class Combatant {
  constructor({ id, name, isPlayer, isRemote = false, isHuman = isPlayer, spawnArmor = null, gender, palette, charFactory, weaponSystem, scene }) {
    this.id = id;
    this.name = name;
    this.isPlayer = isPlayer;
    this.isRemote = !!isRemote;
    this.isHuman = isHuman;
    this.spawnArmor = spawnArmor ?? (this.isPlayer ? 75 : 50);
    this.gender = gender;
    this.palette = palette;
    this.charFactory = charFactory;
    this.weaponSystem = weaponSystem;
    this.scene = scene;

    this.alive = true;
    this.respawnTimer = 0;
    this.spawnProtectTimer = 0;
    this.hp = 100;
    this.armor = this.spawnArmor;
    this.kills = 0;
    this.deaths = 0;
    this.gibs = 0;
    this.limbDmg = { leftArm: 0, rightArm: 0, leftLeg: 0, rightLeg: 0 };
    this.bleedRate = 0;
    this.bleedDripTimer = 0;
    this.lastAttacker = null;

    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.pitch = 0;
    this.grounded = false;
    this.onSteel = false;
    this.isSprinting = false;
    this.isCrouching = false;
    this.crouchAlpha = 0;
    this.radius = 0.36;
    this.height = 1.76;

    // Remote network interpolation targets
    this.netTargetPos = null;
    this.netTargetVel = new THREE.Vector3();
    this.netTargetYaw = 0;
    this.netTargetPitch = 0;
    this.netTargetCrouch = 0;
    this.netTargetGrounded = true;
    this.netTargetSprinting = false;
    this.netTargetReloading = false;
    this.netTargetReloadProg = 0;

    // Weapon state
    this.activeWeapon = "rifle";
    this.fireCooldown = 0;
    this.reloadTimer = 0;
    this.isReloading = false;
    this.ammo = {};
    this.resetAmmo();

    // Character visuals (3rd person)
    this.charInst = null;
    this.animator = null;
    this.stepDist = 0;
    this.nameCanvas = null;
    this.nameCtx = null;
    this.nameTex = null;
    this.nameSprite = null;
    this._nameplateLosTimer = Math.random() * 0.10;

    // Pre-allocated per-frame hitbox cache
    this._hitSphereSlots = HIT_SPHERE_SPECS.map(([boneName, zone, radius, yOffset]) => ({
      boneName,
      zone,
      radius,
      yOffset,
      center: new THREE.Vector3(),
    }));
    this._fallbackSpheres = [
      { zone: "head", center: new THREE.Vector3(), radius: 0.21 },
      { zone: "chest", center: new THREE.Vector3(), radius: 0.30 },
      { zone: "chest", center: new THREE.Vector3(), radius: 0.28 },
    ];
    this._hitSpheresActive = [];
    this._hitSpheresDirty = true;

    if (!this.isPlayer) {
      this._initNameplate();
    }
    this._buildCharacter();
  }

  _initNameplate() {
    this.nameCanvas = document.createElement("canvas");
    this.nameCanvas.width = 160;
    this.nameCanvas.height = 44;
    this.nameCtx = this.nameCanvas.getContext("2d");
    this.nameTex = new THREE.CanvasTexture(this.nameCanvas);
    const mat = new THREE.SpriteMaterial({ map: this.nameTex, transparent: true, depthTest: true });
    this.nameSprite = new THREE.Sprite(mat);
    this.nameSprite.scale.set(0.95, 0.26, 1);
    this.nameSprite.position.set(0, 2.02, 0);
    this._redrawNameplate();
  }

  _redrawNameplate() {
    if (!this.nameCtx || !this.nameTex) return;
    const ctx = this.nameCtx;
    ctx.clearRect(0, 0, 160, 44);
    // Pill backdrop
    ctx.fillStyle = "rgba(10, 14, 22, 0.78)";
    ctx.fillRect(14, 2, 132, 38);
    ctx.strokeStyle = this.palette?.hex || "#ffffff";
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 2, 132, 38);

    // Name
    ctx.fillStyle = this.palette?.hex || "#ffffff";
    ctx.font = "900 15px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(this.name, 80, 19);

    // HP bar
    const ratio = Math.max(0, Math.min(1, this.hp / 100));
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(24, 26, 112, 8);
    ctx.fillStyle = ratio > 0.35 ? "#4ade80" : "#ef4444";
    ctx.fillRect(24, 26, Math.round(112 * ratio), 8);

    this.nameTex.needsUpdate = true;
  }

  _buildCharacter() {
    if (this.charInst) {
      if (this.charInst.root.parent) {
        this.scene.remove(this.charInst.root);
      }
      this.charFactory.disposeCharacter(this.charInst);
    }
    this.charInst = this.charFactory.createCharacter(this.gender, this.palette);
    this.animator = new ProceduralAnimator(this.charInst);
    this.weaponSystem.attachToCharacterHand(this.charInst, this.activeWeapon);
    if (this.nameSprite) {
      this.charInst.root.add(this.nameSprite);
      this.nameSprite.visible = true;
      this._redrawNameplate();
    }
    this.scene.add(this.charInst.root);
  }

  resetAmmo() {
    this.ammo = {
      knife: { mag: Infinity, reserve: Infinity },
      rifle: { mag: WEAPON_STATS.rifle.magSize, reserve: 120 },
      shotgun: { mag: WEAPON_STATS.shotgun.magSize, reserve: 18 },
      revolver: { mag: WEAPON_STATS.revolver.magSize, reserve: 24 },
      grenade: { mag: 3, reserve: 0 },
    };
  }

  spawnAt(spawnPos, yaw) {
    this.alive = true;
    this.spawnProtectTimer = 1.6;
    this.hp = 100;
    this.armor = this.spawnArmor;
    this.pos.copy(spawnPos);
    this.vel.set(0, 0, 0);
    this.yaw = yaw;
    this.pitch = 0;
    this.isCrouching = false;
    this.crouchAlpha = 0;
    this.height = 1.76;
    this.fireCooldown = 0.25;
    this.isReloading = false;
    this.reloadTimer = 0;
    this.activeWeapon = "rifle";
    this.limbDmg = { leftArm: 0, rightArm: 0, leftLeg: 0, rightLeg: 0 };
    this.bleedRate = 0;
    this.bleedDripTimer = 0;
    this.lastAttacker = null;
    this.netTargetPos = spawnPos.clone();
    this.netTargetVel.set(0, 0, 0);
    this.netTargetYaw = yaw;
    this.netTargetPitch = 0;
    this.netTargetCrouch = 0;
    this.netTargetGrounded = true;
    this.netTargetSprinting = false;
    this.netTargetReloading = false;
    this.netTargetReloadProg = 0;
    this.resetAmmo();

    this._buildCharacter();
    this.syncTransform();
    if (this.animator) {
      this.updateAnimation(0.016);
    }
    this._hitSpheresDirty = true;
  }

  switchWeapon(weaponId) {
    if (!this.canUseWeapon(weaponId) || weaponId === this.activeWeapon) return false;
    this.activeWeapon = weaponId;
    this.isReloading = false;
    this.reloadTimer = 0;
    this.fireCooldown = Math.max(this.fireCooldown, 0.18);
    if (this.charInst) {
      if (this.hasRightArm()) {
        this.weaponSystem.attachToCharacterHand(this.charInst, weaponId, "right");
      } else if (this.hasLeftArm() && weaponId === "knife") {
        this.weaponSystem.attachToCharacterHand(this.charInst, "knife", "left");
      }
    }
    return true;
  }

  startReload() {
    const st = WEAPON_STATS[this.activeWeapon];
    const am = this.ammo[this.activeWeapon];
    if (this.isReloading || st.reloadTime <= 0) return false;
    if (am.mag >= st.magSize || am.reserve <= 0) return false;
    this.isReloading = true;
    this.reloadTimer = st.reloadTime;
    return true;
  }

  finishReload() {
    const st = WEAPON_STATS[this.activeWeapon];
    const am = this.ammo[this.activeWeapon];
    const needed = st.magSize - am.mag;
    const take = Math.min(needed, am.reserve);
    am.mag += take;
    am.reserve -= take;
    this.isReloading = false;
    this.reloadTimer = 0;
  }

  syncTransform() {
    if (!this.charInst) return;
    this.charInst.root.position.copy(this.pos);
    this.charInst.root.rotation.y = this.yaw;
    this._hitSpheresDirty = true;
  }

  updateTimers(dt) {
    if (this.spawnProtectTimer > 0) this.spawnProtectTimer = Math.max(0, this.spawnProtectTimer - dt);
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    if (this.isReloading) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) {
        this.finishReload();
      }
    }
  }

  updateAnimation(dt) {
    if (!this.charInst || !this.animator || !this.alive) return;
    const st = WEAPON_STATS[this.activeWeapon];
    const reloadProg = this.isReloading && st.reloadTime > 0 ? 1 - this.reloadTimer / st.reloadTime : 0;
    this.animator.update(dt, {
      vel: this.vel,
      yaw: this.yaw,
      grounded: this.grounded,
      aimPitch: this.pitch,
      weaponType: this.activeWeapon,
      isReloading: this.isReloading,
      reloadProg,
      crouchAlpha: this.crouchAlpha,
    });
    if (this.nameSprite) {
      this.nameSprite.position.y = 2.02 - this.crouchAlpha * 0.45 - this.getStanceDrop();
    }
    this.syncTransform();
  }

  /**
   * Applies an authoritative or peer-relayed snapshot to a remote combatant.
   */
  applyRemoteSnapshot(snap) {
    if (!snap) return;
    if (snap.pos) {
      if (!this.netTargetPos) {
        this.netTargetPos = new THREE.Vector3(snap.pos[0], snap.pos[1], snap.pos[2]);
        this.pos.copy(this.netTargetPos);
      } else {
        this.netTargetPos.set(snap.pos[0], snap.pos[1], snap.pos[2]);
        if (this.pos.distanceToSquared(this.netTargetPos) > 4.5 * 4.5) {
          this.pos.copy(this.netTargetPos);
        }
      }
    }
    if (snap.vel) {
      this.netTargetVel.set(snap.vel[0], snap.vel[1], snap.vel[2]);
    }
    if (typeof snap.yaw === "number") this.netTargetYaw = snap.yaw;
    if (typeof snap.pitch === "number") this.netTargetPitch = snap.pitch;
    if (typeof snap.crouch === "number") this.netTargetCrouch = snap.crouch;
    if (typeof snap.grounded === "boolean") this.netTargetGrounded = snap.grounded;
    if (typeof snap.sprinting === "boolean") this.netTargetSprinting = snap.sprinting;
    if (typeof snap.reloading === "boolean") this.netTargetReloading = snap.reloading;
    if (typeof snap.reloadProg === "number") this.netTargetReloadProg = snap.reloadProg;

    if (typeof snap.hp === "number" && snap.hp !== this.hp) {
      this.hp = snap.hp;
      if (!this.isPlayer) this._redrawNameplate();
    }
    if (typeof snap.armor === "number") this.armor = snap.armor;
    if (typeof snap.bleedRate === "number") this.bleedRate = snap.bleedRate;
    if (typeof snap.kills === "number") this.kills = snap.kills;
    if (typeof snap.deaths === "number") this.deaths = snap.deaths;
    if (typeof snap.gibs === "number") this.gibs = snap.gibs;
    if (typeof snap.sp === "number") this.spawnProtectTimer = snap.sp;

    if (snap.weapon && snap.weapon !== this.activeWeapon && this.alive && this.canUseWeapon(snap.weapon)) {
      this.switchWeapon(snap.weapon);
    }
  }

  /**
   * Smoothly interpolates remote transform, aim, crouch, and procedural animation.
   */
  updateRemoteInterpolation(dt) {
    if (!this.alive || !this.netTargetPos) return;
    const posAlpha = 1 - Math.exp(-18 * dt);
    const rotAlpha = 1 - Math.exp(-20 * dt);

    this.pos.lerp(this.netTargetPos, posAlpha);

    let yawDiff = this.netTargetYaw - this.yaw;
    while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
    while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
    this.yaw += yawDiff * rotAlpha;
    this.pitch = THREE.MathUtils.lerp(this.pitch, this.netTargetPitch, rotAlpha);
    this.crouchAlpha = THREE.MathUtils.lerp(this.crouchAlpha, this.netTargetCrouch, posAlpha);
    this.isCrouching = this.crouchAlpha > 0.35;
    this.height = Math.max(0.75, THREE.MathUtils.lerp(1.76, 1.14, this.crouchAlpha) - this.getStanceDrop());

    this.vel.copy(this.netTargetVel);
    this.grounded = this.netTargetGrounded;
    this.isSprinting = this.netTargetSprinting;
    this.isReloading = this.netTargetReloading;

    if (this.charInst && this.animator) {
      this.animator.update(dt, {
        vel: this.vel,
        yaw: this.yaw,
        grounded: this.grounded,
        aimPitch: this.pitch,
        weaponType: this.activeWeapon,
        isReloading: this.isReloading,
        reloadProg: this.netTargetReloadProg,
        crouchAlpha: this.crouchAlpha,
      });
      if (this.nameSprite) {
        this.nameSprite.position.y = 2.02 - this.crouchAlpha * 0.45 - this.getStanceDrop();
      }
      this.syncTransform();
    }
  }

  getEyePos(out = new THREE.Vector3()) {
    return out.set(this.pos.x, this.pos.y + 1.58 - this.crouchAlpha * 0.56 - this.getStanceDrop(), this.pos.z);
  }

  /**
   * Returns anatomical hit spheres in world space (cached per frame after pose updates).
   */
  getHitSpheres() {
    if (!this.alive) return [];
    if (!this._hitSpheresDirty) return this._hitSpheresActive;

    const out = this._hitSpheresActive;
    out.length = 0;

    if (!this.charInst) {
      const c = this.crouchAlpha || 0;
      const fb = this._fallbackSpheres;
      fb[0].center.set(this.pos.x, this.pos.y + 1.56 - c * 0.56, this.pos.z);
      fb[1].center.set(this.pos.x, this.pos.y + 1.15 - c * 0.42, this.pos.z);
      fb[2].center.set(this.pos.x, this.pos.y + 0.72 - c * 0.25, this.pos.z);
      out.push(fb[0], fb[1], fb[2]);
      this._hitSpheresDirty = false;
      return out;
    }

    this.charInst.root.updateMatrixWorld(true);
    const sev = this.charInst.severedZones;
    const bones = this.charInst.bones;
    const slots = this._hitSphereSlots;
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      if (sev.has(s.zone)) continue;
      const b = bones[s.boneName];
      if (!b) continue;
      b.getWorldPosition(s.center);
      s.center.y += s.yOffset;
      out.push(s);
    }

    this._hitSpheresDirty = false;
    return out;
  }

  /**
   * Ray vs combatant anatomical hitboxes. Returns closest hit { distance, point, zone }.
   */
  raycastHit(origin, dir, maxDist) {
    if (!this.alive) return null;

    // Fast broad-phase bounding sphere reject before bone sampling
    _bpCenter.set(this.pos.x, this.pos.y + 0.9, this.pos.z);
    _oc.subVectors(origin, _bpCenter);
    const bpB = _oc.dot(dir);
    const bpC = _oc.dot(_oc) - 1.69; // 1.30^2
    const bpDisc = bpB * bpB - bpC;
    if (bpDisc < 0) return null;
    const bpSqrt = Math.sqrt(bpDisc);
    if (-bpB + bpSqrt < 0.05 || -bpB - bpSqrt > maxDist) return null;

    const spheres = this.getHitSpheres();
    let bestT = maxDist;
    let bestZone = null;

    for (let i = 0; i < spheres.length; i++) {
      const s = spheres[i];
      _oc.subVectors(origin, s.center);
      const b = _oc.dot(dir);
      const c = _oc.dot(_oc) - s.radius * s.radius;
      const disc = b * b - c;
      if (disc < 0) continue;
      const t = -b - Math.sqrt(disc);
      if (t > 0.05 && t < bestT) {
        bestT = t;
        bestZone = s.zone;
      }
    }

    if (!bestZone) return null;
    return {
      distance: bestT,
      point: origin.clone().addScaledVector(dir, bestT),
      zone: bestZone,
    };
  }

  isLegCrippled() {
    if (!this.charInst) return false;
    return this.charInst.severedZones.has("leftLeg") || this.charInst.severedZones.has("rightLeg");
  }

  hasBothLegsSevered() {
    if (!this.charInst) return false;
    return this.charInst.severedZones.has("leftLeg") && this.charInst.severedZones.has("rightLeg");
  }

  getStanceDrop() {
    if (!this.charInst) return 0;
    const lLost = this.charInst.severedZones.has("leftLeg");
    const rLost = this.charInst.severedZones.has("rightLeg");
    if (lLost && rLost) return 0.82;
    if (lLost || rLost) return 0.48;
    return 0;
  }

  hasLeftArm() {
    return !this.charInst?.severedZones.has("leftArm");
  }

  hasRightArm() {
    return !this.charInst?.severedZones.has("rightArm");
  }

  hasBothArmsSevered() {
    return !this.hasRightArm() && !this.hasLeftArm();
  }

  isLeftHandKnifeOnly() {
    return !this.hasRightArm() && this.hasLeftArm();
  }

  canUseWeapon(weaponId) {
    if (!WEAPON_STATS[weaponId]) return false;
    if (this.hasRightArm()) return true;
    return this.hasLeftArm() && weaponId === "knife";
  }

  canAttack() {
    return this.canUseWeapon(this.activeWeapon);
  }

  recordLimbDamage(zone, dmg) {
    if (!this.charInst || !(zone in this.limbDmg)) return false;
    if (this.charInst.severedZones.has(zone)) return false;
    this.limbDmg[zone] += dmg;
    return this.limbDmg[zone] >= 28;
  }

  applyDamage(rawDmg) {
    if (!this.alive || this.spawnProtectTimer > 0) return { killed: false, actualDmg: 0 };
    let dmg = rawDmg;
    if (this.armor > 0) {
      const absorbed = Math.min(this.armor, dmg * 0.55);
      this.armor = Math.max(0, this.armor - absorbed);
      dmg -= absorbed * 0.75;
    }
    this.hp = Math.max(0, this.hp - dmg);
    if (this.animator) this.animator.triggerFlinch();
    if (!this.isPlayer) {
      this._redrawNameplate();
    }
    if (this.hp <= 0) {
      this.alive = false;
      this.deaths += 1;
      this.respawnTimer = 3.0;
      if (this.nameSprite) {
        this.nameSprite.visible = false;
        this.nameSprite.parent?.remove(this.nameSprite);
      }
      return { killed: true, actualDmg: dmg };
    }
    return { killed: false, actualDmg: dmg };
  }

  dispose() {
    if (this.charInst) {
      if (this.charInst.root) {
        this.scene.remove(this.charInst.root);
      }
      this.charFactory.disposeCharacter(this.charInst);
      this.charInst = null;
    }
    if (this.nameSprite) {
      this.nameSprite.parent?.remove(this.nameSprite);
      this.nameSprite.material?.dispose();
      this.nameSprite = null;
    }
    if (this.nameTex) {
      this.nameTex.dispose();
      this.nameTex = null;
    }
  }
}
