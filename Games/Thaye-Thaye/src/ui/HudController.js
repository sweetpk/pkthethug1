import { WEAPON_STATS } from "../weapons/WeaponSystem.js";

const ZONE_LABELS = {
  head: "DECAPITATED",
  leftArm: "LEFT ARM SEVERED",
  rightArm: "RIGHT ARM SEVERED",
  leftLeg: "LEFT LEG SEVERED",
  rightLeg: "RIGHT LEG SEVERED",
};

export class HudController {
  constructor(isTouchMode = false) {
    this.isTouchMode = !!isTouchMode;
    this.menuOverlay = document.getElementById("menu-overlay");
    this.gameoverOverlay = document.getElementById("gameover-overlay");
    this.hud = document.getElementById("hud");
    this.btnDeploy = document.getElementById("btn-deploy");
    this.btnNavPlay = document.getElementById("btn-nav-play");
    this.btnNavMp = document.getElementById("btn-nav-mp");

    this.modeEl = document.querySelector(".hud-mode");
    this.sbStatusEl = document.getElementById("sb-status");
    this.pauseTitleEl = document.querySelector(".pause-title");
    this.btnQuitMenu = document.getElementById("btn-quit-menu");
    this.btnPlayAgain = document.getElementById("btn-play-again");
    this.btnMpBackLobby = document.getElementById("btn-mp-back-lobby");
    this.btnChangeChar = document.getElementById("btn-change-char");

    this.timerEl = document.getElementById("hud-timer");
    this.scoreLimitEl = document.getElementById("hud-score-limit");
    this.miniStandingsEl = document.getElementById("hud-mini-standings");
    this.spawnShieldEl = document.getElementById("spawn-shield");
    this.killFeedEl = document.getElementById("kill-feed");

    this.hpBar = document.getElementById("hp-bar");
    this.hpVal = document.getElementById("hp-val");
    this.armorBar = document.getElementById("armor-bar");
    this.armorVal = document.getElementById("armor-val");

    this.ammoReadout = document.getElementById("ammo-readout");
    this.ammoMag = document.getElementById("ammo-mag");
    this.ammoReserve = document.getElementById("ammo-reserve");
    this.nadeCountEl = document.getElementById("hud-nade-count");
    this.stancePill = document.getElementById("stance-pill");
    this.camModePill = document.getElementById("cam-mode-pill");
    this.limbStatusEl = document.getElementById("limb-status");
    this.grenadeWarning = document.getElementById("grenade-warning");
    this.weaponSlots = document.querySelectorAll(".w-slot");

    this.mobFireBtn = document.getElementById("btn-mob-fire");
    this.mobFireLeftBtn = document.getElementById("btn-mob-fire-left");
    this.mobAdsBtn = document.getElementById("btn-mob-ads");
    this.mobCrouchBtn = document.getElementById("btn-mob-crouch");
    this.mobReloadBtn = document.getElementById("btn-mob-reload");
    this.mobFragBtn = document.getElementById("btn-mob-frag");
    this.mobFragCountEl = document.getElementById("mob-frag-count");
    this.mobCamBtn = document.getElementById("btn-mob-cam");

    this.crosshair = document.getElementById("crosshair");
    this.hitmarker = document.getElementById("hitmarker");
    this.killBanner = document.getElementById("kill-banner");
    this.reloadPrompt = document.getElementById("reload-prompt");
    this.reloadFill = document.getElementById("reload-fill");
    this.pointerHint = document.getElementById("pointer-hint");

    this.deathOverlay = document.getElementById("death-overlay");
    this.deathKiller = document.getElementById("death-killer");
    this.respawnCountdown = document.getElementById("respawn-countdown");

    this.scoreboard = document.getElementById("scoreboard");
    this.sbBody = document.getElementById("sb-body");

    this.dmgVignette = document.getElementById("damage-vignette");
    this.pickupFlash = document.getElementById("pickup-flash");
    this.dmgIndicators = document.getElementById("damage-indicators");

    this.hitmarkerTimer = null;
    this.bannerTimer = null;
    this._resetHudCache();
  }

  _resetHudCache() {
    this._lastTimerSec = -1;
    this._lastStandingsSig = "";
    this._lastMiniHtml = "";
    this._lastLimbHtml = "";
    this._lastHp = -1;
    this._lastAr = -1;
    this._lastLowHpVignette = null;
    this._lastWeaponMask = -1;
    this._lastActiveWeapon = "";
    this._lastNadeCount = -1;
    this._lastStanceText = "";
    this._lastCamIsThird = null;
    this._lastMobCanAttack = null;
    this._lastMobAdsKey = "";
    this._lastMobCrouch = null;
    this._lastMobFragKey = "";
    this._lastMobReloadKey = "";
    this._lastAmmoKey = "";
    this._lastDanger = null;
    this._lastReloading = null;
    this._lastReloadProg = -1;
    this._lastShieldText = null;
    this._lastSpreadStr = "";
    this._lastChOpacity = "";
  }

  onAssetsReady() {
    if (this.btnDeploy) {
      this.btnDeploy.disabled = false;
      this.btnDeploy.textContent = "DEPLOY";
    }
    if (this.btnNavPlay) {
      this.btnNavPlay.disabled = false;
      const lbl = this.btnNavPlay.querySelector(".nav-label");
      if (lbl) lbl.textContent = "PLAY SOLO";
    }
    if (this.btnNavMp) {
      this.btnNavMp.disabled = false;
    }
  }

  showMatchHUD(scoreLimit, mpInfo = null) {
    clearTimeout(this.bannerTimer);
    clearTimeout(this.hitmarkerTimer);
    this._resetHudCache();
    this.menuOverlay.classList.add("hidden");
    this.gameoverOverlay.classList.add("hidden");
    this.deathOverlay.classList.add("hidden");
    this.scoreboard.classList.add("hidden");
    this.killBanner.classList.add("hidden");
    this.hitmarker.classList.remove("show", "kill");
    this.grenadeWarning?.classList.add("hidden");
    this.dmgVignette.classList.remove("low-hp");
    this.hud.classList.remove("hidden");
    this.scoreLimitEl.textContent = String(scoreLimit);
    this.killFeedEl.innerHTML = "";

    if (mpInfo?.isMultiplayer) {
      const total = (mpInfo.humanCount || 0) + (mpInfo.botCount || 0);
      if (this.modeEl) {
        this.modeEl.textContent = mpInfo.botCount > 0
          ? `ONLINE • ${mpInfo.humanCount}P + ${mpInfo.botCount}B`
          : `ONLINE • ${mpInfo.humanCount}P`;
      }
      if (this.sbStatusEl) {
        this.sbStatusEl.textContent = `ONLINE — ${total} COMBATANTS`;
      }
      if (this.pauseTitleEl) this.pauseTitleEl.textContent = "MATCH MENU (LIVE)";
      if (this.btnQuitMenu) this.btnQuitMenu.textContent = "LEAVE MATCH";
    } else {
      if (this.modeEl) this.modeEl.textContent = "SOLO FFA";
      if (this.sbStatusEl) this.sbStatusEl.textContent = "5 COMBATANTS";
      if (this.pauseTitleEl) this.pauseTitleEl.textContent = "PAUSED";
      if (this.btnQuitMenu) this.btnQuitMenu.textContent = "MAIN MENU";
    }
  }

  showMenu() {
    clearTimeout(this.bannerTimer);
    clearTimeout(this.hitmarkerTimer);
    this.hud.classList.add("hidden");
    this.gameoverOverlay.classList.add("hidden");
    this.deathOverlay.classList.add("hidden");
    this.scoreboard.classList.add("hidden");
    this.killBanner.classList.add("hidden");
    this.hitmarker.classList.remove("show", "kill");
    this.grenadeWarning?.classList.add("hidden");
    this.dmgVignette.classList.remove("low-hp");
    this.menuOverlay.classList.remove("hidden");
  }

  setPointerHint(show) {
    this.pointerHint.classList.toggle("hidden", !show);
  }

  showHitmarker(isKill) {
    this.hitmarker.classList.add("show");
    this.hitmarker.classList.toggle("kill", isKill);
    clearTimeout(this.hitmarkerTimer);
    this.hitmarkerTimer = setTimeout(() => {
      this.hitmarker.classList.remove("show", "kill");
    }, 120);
  }

  showKillBanner(text) {
    this.killBanner.textContent = text;
    this.killBanner.classList.remove("hidden");
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => {
      this.killBanner.classList.add("hidden");
    }, 1900);
  }

  flashPickup() {
    this.pickupFlash.style.opacity = "1";
    setTimeout(() => {
      this.pickupFlash.style.opacity = "0";
    }, 160);
  }

  showDamageDirection(attackerPos, playerPos, playerYaw) {
    this.dmgVignette.style.opacity = "1";
    setTimeout(() => {
      this.dmgVignette.style.opacity = "0";
    }, 180);

    const dx = attackerPos.x - playerPos.x;
    const dz = attackerPos.z - playerPos.z;
    // Angle in world relative to -Z, minus playerYaw
    const angleToAttacker = Math.atan2(-dx, -dz);
    const relAngle = playerYaw - angleToAttacker;

    const arc = document.createElement("div");
    arc.className = "dmg-arc";
    arc.style.transform = `rotate(${relAngle}rad)`;
    this.dmgIndicators.appendChild(arc);
    setTimeout(() => arc.remove(), 480);
  }

  addKillFeed(killer, victim, weaponLabel, isHeadshot, dismemberedZone) {
    const item = document.createElement("div");
    item.className = "kf-item";
    item.style.borderRightColor = killer.palette.hex;

    const kColor = killer.palette.hex;
    const vColor = victim.palette.hex;
    let badges = "";
    if (isHeadshot) badges += `<span class="kf-tag">HS</span>`;
    if (dismemberedZone) {
      const label = ZONE_LABELS[dismemberedZone] || "GIB";
      badges += `<span class="kf-tag">${label}</span>`;
    }

    item.innerHTML = `
      <span style="color:${kColor}">${killer.name}</span>
      <span class="kf-weapon">${weaponLabel}</span>
      ${badges}
      <span style="color:${vColor}">${victim.name}</span>
    `;
    this.killFeedEl.prepend(item);
    const maxItems = this.isTouchMode ? 2 : 4;
    while (this.killFeedEl.children.length > maxItems) {
      this.killFeedEl.lastChild.remove();
    }
    setTimeout(() => item.remove(), 4500);
  }

  showDeathOverlay(killerName) {
    this.deathKiller.textContent = `ELIMINATED BY ${killerName}`;
    this.deathOverlay.classList.remove("hidden");
  }

  updateDeathCountdown(sec) {
    this.respawnCountdown.textContent = String(sec);
  }

  hideDeathOverlay() {
    this.deathOverlay.classList.add("hidden");
  }

  setScoreboardVisible(show, combatants) {
    this.scoreboard.classList.toggle("hidden", !show);
    if (!show) return;
    const sorted = [...combatants].sort((a, b) => b.kills - a.kills || a.deaths - b.deaths);
    this.sbBody.innerHTML = sorted
      .map((c, i) => {
        const kd = c.deaths === 0 ? c.kills.toFixed(1) : (c.kills / c.deaths).toFixed(2);
        return `
          <tr class="${c.isPlayer ? "is-player" : ""}">
            <td>#${i + 1}</td>
            <td style="color:${c.palette.hex}">${c.name}</td>
            <td>${c.kills}</td>
            <td>${c.deaths}</td>
            <td>${kd}</td>
            <td>${c.gibs}</td>
          </tr>
        `;
      })
      .join("");
  }

  showGameOver(combatants, mpMeta = null) {
    this.hud.classList.add("hidden");
    this.deathOverlay.classList.add("hidden");
    this.scoreboard.classList.add("hidden");
    this.gameoverOverlay.classList.remove("hidden");

    const sorted = [...combatants].sort((a, b) => b.kills - a.kills || a.deaths - b.deaths);
    const winner = sorted[0];
    const titleEl = document.getElementById("go-winner");
    const subEl = document.getElementById("go-subtitle");
    const listEl = document.getElementById("go-standings");

    if (winner.isPlayer) {
      titleEl.textContent = "VICTORY";
      titleEl.style.color = "#24d8ff";
      subEl.textContent = `${winner.kills} Kills • ${winner.gibs} Dismemberments`;
    } else {
      titleEl.textContent = "DEFEAT";
      titleEl.style.color = "#f87171";
      subEl.textContent = `${winner.name} won with ${winner.kills} Kills.`;
    }

    listEl.innerHTML = sorted
      .map(
        (c, i) => `
      <div class="go-row ${c.isPlayer ? "is-player" : ""}">
        <span>#${i + 1} <b style="color:${c.palette.hex}">${c.name}</b></span>
        <span>${c.kills} K / ${c.deaths} D • ${c.gibs} Gibs</span>
      </div>
    `
      )
      .join("");

    if (mpMeta?.isMultiplayer) {
      if (mpMeta.isHost) {
        if (this.btnPlayAgain) {
          this.btnPlayAgain.disabled = false;
          this.btnPlayAgain.textContent = "PLAY AGAIN";
        }
        this.btnMpBackLobby?.classList.remove("hidden");
      } else {
        if (this.btnPlayAgain) {
          this.btnPlayAgain.disabled = true;
          this.btnPlayAgain.textContent = "WAITING FOR HOST...";
        }
        this.btnMpBackLobby?.classList.add("hidden");
      }
      if (this.btnChangeChar) this.btnChangeChar.textContent = "LEAVE ROOM";
    } else {
      if (this.btnPlayAgain) {
        this.btnPlayAgain.disabled = false;
        this.btnPlayAgain.textContent = "PLAY AGAIN";
      }
      this.btnMpBackLobby?.classList.add("hidden");
      if (this.btnChangeChar) this.btnChangeChar.textContent = "MAIN MENU";
    }
  }

  updateHUD(player, combatants, matchTime, isADS, grenades = [], recoilPitch = 0, isThirdPerson = false) {
    // Timer (update once per second)
    const totalSec = Math.max(0, Math.floor(matchTime));
    if (totalSec !== this._lastTimerSec) {
      this._lastTimerSec = totalSec;
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;
      this.timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    // Mini standings (only sort & rebuild HTML when kills or roster change)
    let standingsSig = "";
    for (let i = 0; i < combatants.length; i++) {
      const c = combatants[i];
      standingsSig += `${c.id}:${c.kills},`;
    }
    if (standingsSig !== this._lastStandingsSig) {
      this._lastStandingsSig = standingsSig;
      const sorted = [...combatants].sort((a, b) => b.kills - a.kills);
      const miniHtml = sorted
        .map(
          (c) => `
      <div class="mini-pill ${c.isPlayer ? "is-player" : ""}">
        <span class="mini-dot" style="background:${c.palette.hex}"></span>
        <span>${c.name}</span>
        <span>${c.kills}</span>
      </div>
    `
        )
        .join("");
      if (miniHtml !== this._lastMiniHtml) {
        this._lastMiniHtml = miniHtml;
        this.miniStandingsEl.innerHTML = miniHtml;
      }
    }

    // Vitals & Low-HP pulse
    const hp = Math.ceil(player.hp);
    const ar = Math.ceil(player.armor);
    const showLowHp = !!(player.alive && hp > 0 && hp <= 30);
    if (hp !== this._lastHp) {
      this._lastHp = hp;
      this.hpBar.style.width = `${hp}%`;
      this.hpBar.classList.toggle("low", hp <= 30);
      this.hpVal.textContent = String(hp);
    }
    if (showLowHp !== this._lastLowHpVignette) {
      this._lastLowHpVignette = showLowHp;
      this.dmgVignette.classList.toggle("low-hp", showLowHp);
    }
    if (ar !== this._lastAr) {
      this._lastAr = ar;
      this.armorBar.style.width = `${ar}%`;
      this.armorVal.textContent = String(ar);
    }

    const hasLeftArm = player.hasLeftArm();
    const hasRightArm = player.hasRightArm();
    const canAttack = player.canAttack();
    const crippled = player.isLegCrippled();
    const bothLegsLost = player.hasBothLegsSevered();

    // Weapon slots (5-bit usability mask + active weapon id)
    let weaponMask = 0;
    for (let i = 0; i < this.weaponSlots.length; i++) {
      if (player.canUseWeapon(this.weaponSlots[i].dataset.weapon)) weaponMask |= 1 << i;
    }
    if (weaponMask !== this._lastWeaponMask || player.activeWeapon !== this._lastActiveWeapon) {
      this._lastWeaponMask = weaponMask;
      this._lastActiveWeapon = player.activeWeapon;
      for (let i = 0; i < this.weaponSlots.length; i++) {
        const el = this.weaponSlots[i];
        const wId = el.dataset.weapon;
        const usable = (weaponMask & (1 << i)) !== 0;
        el.classList.toggle("active", usable && wId === player.activeWeapon);
        el.classList.toggle("disabled", !usable);
      }
    }

    const nadeCount = player.ammo.grenade?.mag ?? 0;
    if (this.nadeCountEl && nadeCount !== this._lastNadeCount) {
      this._lastNadeCount = nadeCount;
      this.nadeCountEl.textContent = String(nadeCount);
    }

    if (this.stancePill) {
      const crouched = !crippled && (player.isCrouching || player.crouchAlpha > 0.35);
      const stanceText = bothLegsLost
        ? "DOWNED"
        : crippled
          ? "CRIPPLED"
          : crouched
            ? "CROUCH"
            : player.isSprinting
              ? "SPRINT"
              : "STAND";
      if (stanceText !== this._lastStanceText) {
        this._lastStanceText = stanceText;
        this.stancePill.textContent = stanceText;
        this.stancePill.classList.toggle("hidden", stanceText === "STAND");
        this.stancePill.classList.toggle("crouched", crouched);
        this.stancePill.classList.toggle("sprinting", stanceText === "SPRINT");
        this.stancePill.classList.toggle("crippled", crippled);
      }
    }

    if (isThirdPerson !== this._lastCamIsThird) {
      this._lastCamIsThird = isThirdPerson;
      if (this.camModePill) {
        this.camModePill.textContent = this.isTouchMode
          ? isThirdPerson
            ? "3P"
            : "1P"
          : isThirdPerson
            ? "3P [V]"
            : "1P [V]";
      }
      if (this.isTouchMode && this.mobCamBtn) {
        this.mobCamBtn.textContent = isThirdPerson ? "3P" : "1P";
        this.mobCamBtn.classList.toggle("active", isThirdPerson);
      }
    }

    if (this.isTouchMode) {
      if (canAttack !== this._lastMobCanAttack) {
        this._lastMobCanAttack = canAttack;
        this.mobFireBtn?.classList.toggle("disabled", !canAttack);
        this.mobFireLeftBtn?.classList.toggle("disabled", !canAttack);
      }
      if (this.mobAdsBtn) {
        const adsDisabled =
          player.activeWeapon === "knife" ||
          player.activeWeapon === "grenade" ||
          !hasLeftArm ||
          !hasRightArm;
        const adsKey = `${adsDisabled ? 1 : 0}_${isADS && !adsDisabled ? 1 : 0}`;
        if (adsKey !== this._lastMobAdsKey) {
          this._lastMobAdsKey = adsKey;
          this.mobAdsBtn.classList.toggle("active", isADS && !adsDisabled);
          this.mobAdsBtn.classList.toggle("disabled", adsDisabled);
        }
      }
      if (this.mobCrouchBtn) {
        const isCr = !crippled && (player.isCrouching || player.crouchAlpha > 0.35);
        if (isCr !== this._lastMobCrouch) {
          this._lastMobCrouch = isCr;
          this.mobCrouchBtn.classList.toggle("active", isCr);
        }
      }
      const fragEmpty = nadeCount <= 0 || !hasRightArm;
      const fragKey = `${nadeCount}_${fragEmpty ? 1 : 0}`;
      if (fragKey !== this._lastMobFragKey) {
        this._lastMobFragKey = fragKey;
        if (this.mobFragCountEl) this.mobFragCountEl.textContent = String(nadeCount);
        this.mobFragBtn?.classList.toggle("empty", fragEmpty);
      }
      if (this.mobReloadBtn) {
        const stCur = WEAPON_STATS[player.activeWeapon];
        const amCur = player.ammo[player.activeWeapon];
        const canReload =
          hasRightArm &&
          amCur &&
          amCur.mag !== Infinity &&
          player.activeWeapon !== "grenade" &&
          amCur.mag < stCur.magSize &&
          amCur.reserve > 0;
        const reloadDisabled =
          !hasRightArm || player.activeWeapon === "knife" || player.activeWeapon === "grenade";
        const lowMag = canReload && amCur.mag <= Math.ceil(stCur.magSize * 0.25);
        const relKey = `${player.isReloading ? 1 : 0}_${lowMag && !player.isReloading ? 1 : 0}_${reloadDisabled ? 1 : 0}`;
        if (relKey !== this._lastMobReloadKey) {
          this._lastMobReloadKey = relKey;
          this.mobReloadBtn.classList.toggle("active", !!player.isReloading);
          this.mobReloadBtn.classList.toggle("low-ammo", !!lowMag && !player.isReloading);
          this.mobReloadBtn.classList.toggle("disabled", reloadDisabled);
        }
      }
    }

    if (this.limbStatusEl) {
      let limbHtml = "";
      if (player.bleedRate > 0) limbHtml += `<span class="limb-chip bleed">BLEEDING</span>`;
      if (player.hasBothArmsSevered()) limbHtml += `<span class="limb-chip">DISARMED</span>`;
      else if (player.isLeftHandKnifeOnly()) limbHtml += `<span class="limb-chip">KNIFE ONLY</span>`;
      else if (!hasLeftArm) limbHtml += `<span class="limb-chip">ONE-HANDED</span>`;
      if (bothLegsLost) limbHtml += `<span class="limb-chip">NO LEGS</span>`;
      else if (crippled) limbHtml += `<span class="limb-chip">1 LEG LOST</span>`;
      if (limbHtml !== this._lastLimbHtml) {
        this._lastLimbHtml = limbHtml;
        this.limbStatusEl.innerHTML = limbHtml;
        this.limbStatusEl.classList.toggle("hidden", limbHtml.length === 0);
      }
    }

    const st = WEAPON_STATS[player.activeWeapon];
    const am = player.ammo[player.activeWeapon];
    const magStr = am.mag === Infinity ? "∞" : String(am.mag);
    const resStr = am.mag === Infinity ? "MELEE" : player.activeWeapon === "grenade" ? "FRAG" : String(am.reserve);
    const isLowAmmo =
      am.mag !== Infinity &&
      (player.activeWeapon === "grenade" ? am.mag === 0 : am.mag <= Math.ceil(st.magSize * 0.25));
    const ammoKey = `${magStr}_${resStr}_${isLowAmmo ? 1 : 0}`;
    if (ammoKey !== this._lastAmmoKey) {
      this._lastAmmoKey = ammoKey;
      this.ammoMag.textContent = magStr;
      this.ammoReserve.textContent = resStr;
      this.ammoReadout?.classList.toggle("low", isLowAmmo);
    }

    // Nearby live frag grenade warning
    if (this.grenadeWarning) {
      let danger = false;
      for (let i = 0; i < grenades.length; i++) {
        if (grenades[i].pos.distanceToSquared(player.pos) < 40.96) {
          danger = true;
          break;
        }
      }
      if (danger !== this._lastDanger) {
        this._lastDanger = danger;
        this.grenadeWarning.classList.toggle("hidden", !danger);
      }
    }

    // Reload bar
    const reloadingNow = !!(player.isReloading && hasRightArm && st.reloadTime > 0);
    if (reloadingNow !== this._lastReloading) {
      this._lastReloading = reloadingNow;
      this.reloadPrompt.classList.toggle("hidden", !reloadingNow);
    }
    if (reloadingNow) {
      const prog = Math.round(Math.min(100, ((st.reloadTime - player.reloadTimer) / st.reloadTime) * 100) * 2) / 2;
      if (prog !== this._lastReloadProg) {
        this._lastReloadProg = prog;
        this.reloadFill.style.width = `${prog}%`;
      }
    } else {
      this._lastReloadProg = -1;
    }

    // Spawn shield indicator
    if (this.spawnShieldEl) {
      const shieldText =
        player.alive && player.spawnProtectTimer > 0
          ? `SPAWN SHIELD ${player.spawnProtectTimer.toFixed(1)}s`
          : "";
      if (shieldText !== this._lastShieldText) {
        this._lastShieldText = shieldText;
        if (shieldText) {
          this.spawnShieldEl.classList.remove("hidden");
          this.spawnShieldEl.textContent = shieldText;
        } else {
          this.spawnShieldEl.classList.add("hidden");
        }
      }
    }

    // Crosshair spread & crisp sight takeover when ADS on Rifle / Revolver (1st-person only)
    const speed = Math.hypot(player.vel.x, player.vel.z);
    const adsSight =
      !isThirdPerson &&
      isADS &&
      (player.activeWeapon === "rifle" || player.activeWeapon === "revolver") &&
      !player.isReloading &&
      !player.isSprinting &&
      hasLeftArm &&
      hasRightArm;
    const adsShotgun = isADS && player.activeWeapon === "shotgun" && !player.isReloading && !player.isSprinting;
    const crouchTighten = 1 - (player.crouchAlpha || 0) * 0.28;
    const oneHandSpreadPx = hasLeftArm ? 0 : 8;
    const recoilBloom = Math.min(11, Math.abs(recoilPitch) * 65);
    const spreadPx = isADS
      ? 3.5 + oneHandSpreadPx
      : (7 + speed * 1.1 + (player.activeWeapon === "shotgun" ? 8 : 0) + recoilBloom + oneHandSpreadPx) * crouchTighten;
    const spreadStr = `${spreadPx.toFixed(1)}px`;
    if (spreadStr !== this._lastSpreadStr) {
      this._lastSpreadStr = spreadStr;
      this.crosshair.style.setProperty("--spread", spreadStr);
    }
    const chOpacity = !canAttack ? "0.35" : adsSight ? "0" : adsShotgun ? "0.85" : "1";
    if (chOpacity !== this._lastChOpacity) {
      this._lastChOpacity = chOpacity;
      this.crosshair.style.opacity = chOpacity;
    }
  }
}
