(function (global) {
  "use strict";

  var STYLE_ID = "arcade-landscape-gate-style";
  var OVERLAY_ID = "arcade-landscape-gate";

  var state = {
    initialized: false,
    listenersBound: false,
    config: {
      gameTitle: "ARCADE GAME",
      arcadeHref: "../games.html",
      onAction: null,
      onRequirePause: null,
      onChange: null,
    },
    lastVisible: null,
    lastPortrait: null,
    lastFullscreen: null,
  };

  function isIPhoneUA() {
    return /iPhone|iPod/i.test(global.navigator.userAgent);
  }

  function isIPadUA() {
    return (
      /iPad/i.test(global.navigator.userAgent) ||
      (global.navigator.platform === "MacIntel" &&
        (global.navigator.maxTouchPoints || 0) > 1)
    );
  }

  function isAppleMobileDevice() {
    return isIPhoneUA() || isIPadUA();
  }

  function isMobileTouchDevice() {
    var hasFinePointer =
      (global.matchMedia && global.matchMedia("(any-pointer: fine)").matches) ||
      (global.matchMedia && global.matchMedia("(pointer: fine)").matches);
    var hasHover =
      (global.matchMedia && global.matchMedia("(any-hover: hover)").matches) ||
      (global.matchMedia && global.matchMedia("(hover: hover)").matches);
    var isCoarsePrimary = !!(
      global.matchMedia && global.matchMedia("(pointer: coarse)").matches
    );
    var hasTouch =
      (global.navigator.maxTouchPoints || 0) > 0 || "ontouchstart" in global;
    var mobileUA =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        global.navigator.userAgent
      ) ||
      (global.navigator.platform === "MacIntel" &&
        (global.navigator.maxTouchPoints || 0) > 1);
    var hasPointerLock =
      "requestPointerLock" in global.document.createElement("canvas");

    if (
      !hasFinePointer &&
      (hasTouch || isCoarsePrimary || !hasHover || mobileUA)
    ) {
      return true;
    }
    if (!hasPointerLock && (hasTouch || isCoarsePrimary || mobileUA)) {
      return true;
    }
    return false;
  }

  function injectStyles() {
    if (global.document.getElementById(STYLE_ID)) return;
    var style = global.document.createElement("style");
    style.id = STYLE_ID;
    style.textContent =
      "#" +
      OVERLAY_ID +
      "," +
      "#" +
      OVERLAY_ID +
      " *," +
      "#" +
      OVERLAY_ID +
      " *::before," +
      "#" +
      OVERLAY_ID +
      " *::after{" +
      "box-sizing:border-box;" +
      "}" +
      "#" +
      OVERLAY_ID +
      "{" +
      "position:fixed;" +
      "inset:0;" +
      "z-index:99999;" +
      "display:none;" +
      "align-items:center;" +
      "justify-content:center;" +
      "overflow-y:auto;" +
      "padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));" +
      "background:rgba(7,11,20,0.94);" +
      "backdrop-filter:blur(12px);" +
      "-webkit-backdrop-filter:blur(12px);" +
      "pointer-events:auto;" +
      "touch-action:manipulation;" +
      "font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;" +
      "color:#f8fafc;" +
      "-webkit-font-smoothing:antialiased;" +
      "}" +
      "#" +
      OVERLAY_ID +
      ".visible{display:flex;}" +
      "#" +
      OVERLAY_ID +
      " .alg-card{" +
      "width:min(92vw,400px);" +
      "margin:auto;" +
      "padding:24px 20px;" +
      "border-radius:16px;" +
      "background:linear-gradient(175deg,rgba(15,23,42,0.98),rgba(8,13,26,0.99));" +
      "border:1.5px solid rgba(56,189,248,0.45);" +
      "box-shadow:0 24px 64px rgba(0,0,0,0.75),0 0 0 1px rgba(255,255,255,0.05) inset;" +
      "display:flex;" +
      "flex-direction:column;" +
      "align-items:center;" +
      "text-align:center;" +
      "gap:10px;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-badge{" +
      "display:inline-block;" +
      "margin:0;" +
      "padding:4px 11px;" +
      "border-radius:999px;" +
      "background:rgba(56,189,248,0.14);" +
      "border:1px solid rgba(56,189,248,0.4);" +
      "color:#38bdf8;" +
      "font-size:10.5px;" +
      "font-weight:800;" +
      "letter-spacing:0.14em;" +
      "line-height:1.2;" +
      "text-transform:uppercase;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-icon{" +
      "display:inline-flex;" +
      "align-items:center;" +
      "justify-content:center;" +
      "font-size:38px;" +
      "line-height:1;" +
      "margin:4px 0 2px;" +
      "animation:algRotateHint 2.1s ease-in-out infinite;" +
      "}" +
      "@keyframes algRotateHint{" +
      "0%,20%{transform:rotate(0deg);}" +
      "50%,75%{transform:rotate(-90deg);}" +
      "100%{transform:rotate(0deg);}" +
      "}" +
      "@media(prefers-reduced-motion:reduce){" +
      "#" +
      OVERLAY_ID +
      " .alg-icon{animation:none !important;}" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-title{" +
      "margin:0;" +
      "padding:0;" +
      "font-family:inherit;" +
      "font-size:22px;" +
      "font-weight:900;" +
      "letter-spacing:0.06em;" +
      "line-height:1.15;" +
      "text-transform:uppercase;" +
      "color:#f8fafc;" +
      "-webkit-text-stroke:0;" +
      "text-shadow:none;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-subtitle{" +
      "margin:0;" +
      "padding:0;" +
      "font-family:inherit;" +
      "font-size:12.5px;" +
      "font-weight:800;" +
      "letter-spacing:0.1em;" +
      "line-height:1.25;" +
      "text-transform:uppercase;" +
      "color:#fbbf24;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-desc{" +
      "margin:0 0 4px;" +
      "padding:0;" +
      "font-family:inherit;" +
      "font-size:13px;" +
      "font-weight:500;" +
      "line-height:1.45;" +
      "text-transform:none;" +
      "color:#cbd5e1;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-actions{" +
      "display:flex;" +
      "flex-direction:column;" +
      "gap:10px;" +
      "width:100%;" +
      "margin-top:4px;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-btn{" +
      "display:inline-flex;" +
      "align-items:center;" +
      "justify-content:center;" +
      "width:100%;" +
      "margin:0;" +
      "padding:13px 16px;" +
      "border-radius:10px;" +
      "font-family:inherit;" +
      "font-size:13px;" +
      "font-weight:800;" +
      "letter-spacing:0.08em;" +
      "line-height:1.2;" +
      "text-transform:uppercase;" +
      "text-decoration:none;" +
      "cursor:pointer;" +
      "touch-action:manipulation;" +
      "transition:transform 0.12s ease,filter 0.12s ease;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-btn:active{transform:scale(0.98);}" +
      "#" +
      OVERLAY_ID +
      " .alg-btn-primary{" +
      "border:none;" +
      "background:linear-gradient(135deg,#0284c7,#22d3ee);" +
      "color:#04131c;" +
      "box-shadow:0 8px 24px rgba(34,211,238,0.28);" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-btn-secondary{" +
      "background:rgba(255,255,255,0.06);" +
      "border:1px solid rgba(255,255,255,0.2);" +
      "color:#e2e8f0;" +
      "box-shadow:none;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-tip{" +
      "display:none;" +
      "margin:2px 0 0;" +
      "padding:0;" +
      "font-family:inherit;" +
      "font-size:11px;" +
      "font-weight:500;" +
      "line-height:1.4;" +
      "color:rgba(148,163,184,0.78);" +
      "text-transform:none;" +
      "}" +
      "@media(max-height:460px){" +
      "#" +
      OVERLAY_ID +
      " .alg-card{" +
      "width:min(92vw,480px);" +
      "padding:14px 16px;" +
      "gap:6px;" +
      "}" +
      "#" +
      OVERLAY_ID +
      " .alg-icon{font-size:26px;margin:0;}" +
      "#" +
      OVERLAY_ID +
      " .alg-title{font-size:18px;}" +
      "#" +
      OVERLAY_ID +
      " .alg-subtitle{font-size:11.5px;}" +
      "#" +
      OVERLAY_ID +
      " .alg-desc{font-size:12px;margin-bottom:2px;}" +
      "#" +
      OVERLAY_ID +
      " .alg-actions{flex-direction:row;gap:8px;margin-top:4px;}" +
      "#" +
      OVERLAY_ID +
      " .alg-btn{padding:10px 12px;font-size:11.5px;}" +
      "}";
    global.document.head.appendChild(style);
  }

  function ensureOverlay() {
    var el = global.document.getElementById(OVERLAY_ID);
    if (!el) {
      el = global.document.createElement("div");
      el.id = OVERLAY_ID;
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.setAttribute("aria-labelledby", "alg-title");
      el.setAttribute("aria-hidden", "true");
      el.innerHTML =
        '<div class="alg-card">' +
        '<div class="alg-badge">ARCADE // LANDSCAPE MODE</div>' +
        '<div class="alg-icon" aria-hidden="true">📱</div>' +
        '<h2 class="alg-title" id="alg-title"></h2>' +
        '<p class="alg-subtitle" id="alg-subtitle"></p>' +
        '<p class="alg-desc" id="alg-desc"></p>' +
        '<div class="alg-actions">' +
        '<button type="button" class="alg-btn alg-btn-primary" id="alg-enter-btn">↻ ENTER LANDSCAPE + FULLSCREEN</button>' +
        '<a class="alg-btn alg-btn-secondary" id="alg-exit-btn" href="../games.html">← EXIT TO ARCADE</a>' +
        "</div>" +
        '<p class="alg-tip" id="alg-tip"></p>' +
        "</div>";
      global.document.body.appendChild(el);

      var stopBubble = function (e) {
        e.stopPropagation();
      };
      el.addEventListener("touchstart", stopBubble, { passive: true });
      el.addEventListener("touchmove", stopBubble, { passive: true });
      el.addEventListener("pointerdown", stopBubble);

      var enterBtn = el.querySelector("#alg-enter-btn");
      if (enterBtn) {
        enterBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          enter();
        });
      }
    }

    var titleEl = el.querySelector("#alg-title");
    if (titleEl) titleEl.textContent = state.config.gameTitle;

    var exitEl = el.querySelector("#alg-exit-btn");
    if (exitEl) exitEl.setAttribute("href", state.config.arcadeHref);

    return el;
  }

  function getFullscreenElement() {
    return (
      global.document.fullscreenElement ||
      global.document.webkitFullscreenElement ||
      null
    );
  }

  function evaluate(forceCallback) {
    if (!isMobileTouchDevice()) {
      var existing = global.document.getElementById(OVERLAY_ID);
      if (existing) {
        existing.classList.remove("visible");
        existing.setAttribute("aria-hidden", "true");
      }
      return false;
    }

    var overlay = ensureOverlay();
    var isPortrait = global.innerHeight > global.innerWidth;
    var rootEl = global.document.documentElement;
    var canFullscreen = !!(
      rootEl.requestFullscreen || rootEl.webkitRequestFullscreen
    );
    var isFullscreen = !!getFullscreenElement();
    var isStandalone = !!(
      (global.matchMedia &&
        global.matchMedia("(display-mode: fullscreen)").matches) ||
      (global.matchMedia &&
        global.matchMedia("(display-mode: standalone)").matches) ||
      global.navigator.standalone === true
    );
    var isAppleMobile = isAppleMobileDevice();
    var isIPhone = isIPhoneUA() || (isAppleMobile && !canFullscreen);
    var isIPad = isAppleMobile && !isIPhone;
    var needsFullscreen =
      !isAppleMobile && canFullscreen && !isFullscreen && !isStandalone;
    var activeTag =
      global.document.activeElement && global.document.activeElement.tagName;
    var isTextInputFocused =
      activeTag === "INPUT" || activeTag === "TEXTAREA";

    var shouldShow = isPortrait || (needsFullscreen && !isTextInputFocused);

    var subtitleEl = overlay.querySelector("#alg-subtitle");
    var descEl = overlay.querySelector("#alg-desc");
    var enterBtn = overlay.querySelector("#alg-enter-btn");
    var tipEl = overlay.querySelector("#alg-tip");

    if (shouldShow) {
      if (isAppleMobile) {
        if (enterBtn) enterBtn.style.display = "none";
        if (isIPhone) {
          if (subtitleEl) {
            subtitleEl.textContent = "ROTATE YOUR IPHONE TO LANDSCAPE";
          }
          if (descEl) {
            descEl.textContent =
              "Turn your phone sideways to play. If it won\u2019t rotate, make sure Portrait Orientation Lock is off in Control Center.";
          }
          if (tipEl) {
            tipEl.textContent =
              "Tip: In Safari, tap Page Settings \u2192 Hide Toolbar for extra screen space.";
            tipEl.style.display = "block";
          }
        } else if (isIPad) {
          if (subtitleEl) {
            subtitleEl.textContent = "ROTATE YOUR IPAD TO LANDSCAPE";
          }
          if (descEl) {
            descEl.textContent =
              "Turn your iPad sideways to play. If it won\u2019t rotate, make sure Rotation Lock is off in Control Center.";
          }
          if (tipEl) {
            tipEl.textContent = "";
            tipEl.style.display = "none";
          }
        }
      } else {
        if (enterBtn) enterBtn.style.display = "";
        if (tipEl) {
          tipEl.textContent = "";
          tipEl.style.display = "none";
        }
        if (subtitleEl) {
          subtitleEl.textContent = isPortrait
            ? "LANDSCAPE & FULLSCREEN REQUIRED"
            : "FULLSCREEN MODE REQUIRED";
        }
        if (descEl) {
          descEl.textContent = isPortrait
            ? "Rotate to landscape and enter fullscreen to play this game."
            : "Fullscreen mode is required on mobile. Re-enter landscape fullscreen to continue.";
        }
      }
      overlay.classList.add("visible");
      overlay.setAttribute("aria-hidden", "false");
      if (typeof state.config.onRequirePause === "function") {
        state.config.onRequirePause();
      }
    } else {
      overlay.classList.remove("visible");
      overlay.setAttribute("aria-hidden", "true");
    }

    var changed =
      forceCallback ||
      state.lastVisible !== shouldShow ||
      state.lastPortrait !== isPortrait ||
      state.lastFullscreen !== isFullscreen;

    state.lastVisible = shouldShow;
    state.lastPortrait = isPortrait;
    state.lastFullscreen = isFullscreen;

    if (changed && typeof state.config.onChange === "function") {
      state.config.onChange({
        visible: shouldShow,
        isPortrait: isPortrait,
        isFullscreen: isFullscreen,
      });
    }

    return shouldShow;
  }

  function delayedCheck() {
    evaluate();
    global.setTimeout(evaluate, 120);
    global.setTimeout(evaluate, 350);
  }

  function delayedFullscreenCheck() {
    evaluate();
    global.setTimeout(evaluate, 100);
  }

  function enter() {
    if (typeof state.config.onAction === "function") {
      try {
        state.config.onAction();
      } catch (_) {}
    }

    var rootEl = global.document.documentElement;
    var reqFs = rootEl.requestFullscreen || rootEl.webkitRequestFullscreen;

    var fsPromise = Promise.resolve();
    if (reqFs && !getFullscreenElement()) {
      fsPromise = new Promise(function (resolve) {
        try {
          var result = reqFs.call(rootEl, { navigationUI: "hide" });
          Promise.resolve(result).then(resolve, function () {
            try {
              Promise.resolve(reqFs.call(rootEl)).then(resolve, resolve);
            } catch (_) {
              resolve();
            }
          });
        } catch (_) {
          try {
            Promise.resolve(reqFs.call(rootEl)).then(resolve, resolve);
          } catch (__) {
            resolve();
          }
        }
      });
    }

    fsPromise
      .then(function () {
        try {
          if (global.screen.orientation && global.screen.orientation.lock) {
            return Promise.resolve(
              global.screen.orientation.lock("landscape")
            ).catch(function () {});
          }
        } catch (_) {}
      })
      .finally(function () {
        evaluate(true);
        global.setTimeout(function () {
          evaluate(true);
        }, 150);
        global.setTimeout(function () {
          evaluate(true);
        }, 400);
        global.setTimeout(function () {
          evaluate(true);
        }, 800);
      });
  }

  function bindListeners() {
    if (state.listenersBound) return;
    state.listenersBound = true;

    global.addEventListener("resize", function () {
      evaluate();
    });
    global.addEventListener("orientationchange", delayedCheck);
    if (
      global.screen &&
      global.screen.orientation &&
      global.screen.orientation.addEventListener
    ) {
      global.screen.orientation.addEventListener("change", delayedCheck);
    }
    global.document.addEventListener("fullscreenchange", delayedFullscreenCheck);
    global.document.addEventListener(
      "webkitfullscreenchange",
      delayedFullscreenCheck
    );
    global.document.addEventListener("visibilitychange", function () {
      if (!global.document.hidden) delayedCheck();
    });
    global.addEventListener("focus", delayedCheck);
    global.document.addEventListener("focusout", function () {
      global.setTimeout(evaluate, 120);
    });
    if (global.visualViewport && global.visualViewport.addEventListener) {
      global.visualViewport.addEventListener("resize", function () {
        evaluate();
      });
    }
  }

  function init(userConfig) {
    if (userConfig && typeof userConfig === "object") {
      if (userConfig.gameTitle) state.config.gameTitle = userConfig.gameTitle;
      if (userConfig.arcadeHref)
        state.config.arcadeHref = userConfig.arcadeHref;
      state.config.onAction =
        typeof userConfig.onAction === "function" ? userConfig.onAction : null;
      state.config.onRequirePause =
        typeof userConfig.onRequirePause === "function"
          ? userConfig.onRequirePause
          : null;
      state.config.onChange =
        typeof userConfig.onChange === "function" ? userConfig.onChange : null;
    }

    var setup = function () {
      injectStyles();
      if (isMobileTouchDevice()) {
        ensureOverlay();
      }
      bindListeners();
      state.initialized = true;
      evaluate();
    };

    if (global.document.readyState === "loading") {
      global.document.addEventListener("DOMContentLoaded", setup, {
        once: true,
      });
    } else {
      setup();
    }
  }

  global.ArcadeLandscapeGate = {
    init: init,
    check: function () {
      return evaluate();
    },
    enter: enter,
    isMobileTouchDevice: isMobileTouchDevice,
    isAppleMobileDevice: isAppleMobileDevice,
  };
})(window);
