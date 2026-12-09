/**
 * PK-Bayes - Interacciones generales del sitio
 * Menú móvil, resaltado de enlace activo, animaciones al hacer scroll,
 * acordeón de preguntas frecuentes y toast de aviso.
 */
(function () {
  "use strict";

  const i18nT = (key) =>
    (window.PKBAYES_I18N && window.PKBAYES_I18N.t ? window.PKBAYES_I18N.t(key) : key);

  // Los datasets interactivos guardan claves i18n ("wb.regimen_p1") en los campos con
  // texto y valores literales ("16.2 µg/mL") en los numéricos. setVal distingue por la
  // forma de la cadena: si es clave, traduce y deja el marcador data-i18n puesto para
  // que el motor la reaplique cuando el usuario cambie de idioma sin volver a pulsar.
  const I18N_KEY_RE = /^[a-z][a-z0-9]*\.[a-z0-9_]+$/;

  function setVal(el, value) {
    if (!el) return;
    if (I18N_KEY_RE.test(value)) {
      el.setAttribute("data-i18n", value);
      el.textContent = i18nT(value);
    } else {
      el.removeAttribute("data-i18n");
      el.textContent = value;
    }
  }

  /* ---------- Menú móvil ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  if (navToggle) {
    navToggle.addEventListener("click", () => {
      document.body.classList.toggle("menu-open");
      const isOpen = document.body.classList.contains("menu-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }
  document.querySelectorAll(".mobile-menu a").forEach((a) => {
    a.addEventListener("click", () => document.body.classList.remove("menu-open"));
  });

  /* ---------- Resaltar enlace activo por URL ---------- */
  const currentPage = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  /* ---------- Revelado al hacer scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Acordeón FAQ ---------- */
  document.querySelectorAll(".accordion-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      const panel = item.querySelector(".accordion-panel");
      const isOpen = item.classList.contains("open");

      item.parentElement.querySelectorAll(".accordion-item.open").forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove("open");
          openItem.querySelector(".accordion-panel").style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove("open");
        panel.style.maxHeight = null;
      } else {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* ---------- Contadores animados (stat numérico) ---------- */
  document.querySelectorAll("[data-count-to]").forEach((el) => {
    const target = parseFloat(el.getAttribute("data-count-to"));
    const suffix = el.getAttribute("data-suffix") || "";
    const decimals = el.getAttribute("data-decimals") ? parseInt(el.getAttribute("data-decimals"), 10) : 0;
    const duration = 1100;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => e.isIntersecting && run());
      }, { threshold: 0.4 });
      io.observe(el);
    } else {
      run();
    }
  });

  /* ---------- Toast genérico (usado por checkout.js) ---------- */
  window.pkbayesToast = function (title, body) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/></svg>' +
        '<div><div class="t-title"></div><div class="t-body"></div></div>' +
        '<button class="t-close" data-i18n-aria-label="ui.toast_close" aria-label="' +
        i18nT("ui.toast_close") + '">×</button>';
      document.body.appendChild(toast);
      toast.querySelector(".t-close").addEventListener("click", () => toast.classList.remove("show"));
    }
    toast.querySelector(".t-title").textContent = title;
    toast.querySelector(".t-body").textContent = body;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 8000);
  };

  /* ---------- Año dinámico en el footer ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Enlaces "Acceder a la app" / "Registrarse" / "Stripe Checkout" / mailto centralizados por config.js ---------- */
  if (window.PKBAYES_CONFIG) {
    document.querySelectorAll("[data-app-link]").forEach((el) => {
      el.setAttribute("href", PKBAYES_CONFIG.APP_URL);
    });
    document.querySelectorAll("[data-register-link]").forEach((el) => {
      el.setAttribute("href", PKBAYES_CONFIG.REGISTER_URL || PKBAYES_CONFIG.APP_URL);
    });
    document.querySelectorAll("[data-checkout-link]").forEach((el) => {
      if (PKBAYES_CONFIG.STRIPE_PAYMENT_LINK) {
        el.setAttribute("href", PKBAYES_CONFIG.STRIPE_PAYMENT_LINK);
      }
    });
    document.querySelectorAll("[data-contact-email]").forEach((el) => {
      const subject = el.getAttribute("data-subject") || "Consulta sobre PK-Bayes";
      el.setAttribute("href", `mailto:${PKBAYES_CONFIG.CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`);
    });
    document.querySelectorAll("[data-contact-email-text]").forEach((el) => {
      el.textContent = PKBAYES_CONFIG.CONTACT_EMAIL;
    });
  }

  /* ---------- Showcase Interactivo de Capturas Reales (Tour Auto-Play) ---------- */
  const tourTabs = document.querySelectorAll(".app-tour-tab");
  const tourSlides = document.querySelectorAll(".app-tour-slide");
  if (tourTabs.length && tourSlides.length) {
    let currentIdx = 0;
    let tourTimer = null;
    const tourDuration = 6000;
    const isGuidedTour = document.querySelector(".app-tour-wrapper")?.classList.contains("guided-tour");

    function goToSlide(idx) {
      tourTabs.forEach((tab, i) => {
        tab.classList.toggle("active", i === idx);
        tab.setAttribute("aria-selected", String(i === idx));
        // Reset progress bar animation
        const prog = tab.querySelector(".app-tour-progress");
        if (prog) {
          prog.style.animation = "none";
          void prog.offsetWidth; // trigger reflow
          if (i === idx) {
            prog.style.animation = `tourProgress ${tourDuration}ms linear forwards`;
          }
        }
      });
      tourSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === idx);
      });
      currentIdx = idx;
    }

    function startAutoTour() {
      stopAutoTour();
      tourTimer = setInterval(() => {
        const next = (currentIdx + 1) % tourTabs.length;
        goToSlide(next);
      }, tourDuration);
    }

    function stopAutoTour() {
      if (tourTimer) {
        clearInterval(tourTimer);
        tourTimer = null;
      }
    }

    tourTabs.forEach((tab, i) => {
      tab.addEventListener("click", () => {
        goToSlide(i);
        tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        if (!isGuidedTour) startAutoTour();
      });
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = (i + direction + tourTabs.length) % tourTabs.length;
        tourTabs[next].focus();
        goToSlide(next);
      });
    });

    const wrapper = document.querySelector(".app-tour-wrapper");
    if (wrapper && !isGuidedTour) {
      wrapper.addEventListener("mouseenter", stopAutoTour);
      wrapper.addEventListener("mouseleave", startAutoTour);
    }

    goToSlide(0);
    if (!isGuidedTour && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) startAutoTour();
  }

  /* =========================================================================
     Dossier Técnico-Comercial: Interactive UI Controllers
     ========================================================================= */

  /* ---------- 1. Calculadora Empírica AUC-Guiada (ASHP/IDSA 2020) ---------- */
  function initEmpiricalCalc() {
    const weightEl = document.getElementById("empWeight");
    const scrEl = document.getElementById("empScr");
    const ageEl = document.getElementById("empAge");
    const sexEl = document.getElementById("empSex");
    const micEl = document.getElementById("empMic");

    if (!weightEl || !scrEl) return;

    function recalculate() {
      const weight = parseFloat(weightEl.value) || 70;
      const scr = parseFloat(scrEl.value) || 1.0;
      const age = parseFloat(ageEl.value) || 55;
      const isFemale = sexEl ? sexEl.value === "f" : false;
      const mic = parseFloat(micEl ? micEl.value : 1.0) || 1.0;

      // Cockcroft-Gault CrCl
      let crcl = ((140 - age) * weight) / (72 * scr);
      if (isFemale) crcl *= 0.85;

      // Loading dose (25 mg/kg, step 250mg, max 2000mg)
      let loadingDose = Math.min(2000, Math.round((weight * 25) / 250) * 250);

      // Maintenance dose & interval based on CrCl
      let maintDose = 1000;
      let interval = 12;
      if (crcl > 80) {
        maintDose = Math.round((weight * 15) / 250) * 250;
        interval = 12;
      } else if (crcl >= 50) {
        maintDose = Math.round((weight * 15) / 250) * 250;
        interval = 12;
      } else if (crcl >= 30) {
        maintDose = Math.round((weight * 12.5) / 250) * 250;
        interval = 24;
      } else {
        maintDose = Math.round((weight * 10) / 250) * 250;
        interval = 48;
      }

      // Projected AUC24 / MIC
      const dailyDose = (maintDose * 24) / interval;
      const ke = 0.00083 * crcl + 0.0044; // approx ke
      const vd = 0.7 * weight;
      const auc24 = dailyDose / (ke * vd);
      const aucMicRatio = Math.round(auc24 / mic);

      // DOM Updates
      const resCrcl = document.getElementById("resEmpCrcl");
      const resLoad = document.getElementById("resEmpLoad");
      const resMaint = document.getElementById("resEmpMaint");
      const resAuc = document.getElementById("resEmpAuc");

      if (resCrcl) resCrcl.textContent = Math.round(crcl) + " mL/min";
      if (resLoad) resLoad.textContent = loadingDose + " mg";
      if (resMaint) {
        // La notación de la pauta cambia por idioma (q12h / c/ 12h / 每12小时 / 12時間毎).
        resMaint.textContent = i18nT("calc.regimen_fmt")
          .replace("{dose}", maintDose)
          .replace("{tau}", interval);
      }
      if (resAuc) resAuc.textContent = `${aucMicRatio} h`;
    }

    [weightEl, scrEl, ageEl, sexEl, micEl].forEach((el) => {
      if (el) el.addEventListener("input", recalculate);
    });
    recalculate();
  }

  /* ---------- 2. Simulador Interactivo de Curva PK & Dose Predictor ---------- */
  function initPKSimulator() {
    const doseContainer = document.getElementById("sim-dose-container");
    const intervalSelect = document.getElementById("sim-interval-select");
    const crclSlider = document.getElementById("sim-crcl-slider");
    const crclText = document.getElementById("sim-crcl-text");

    const drugVancoBtn = document.getElementById("drug-vanco");
    const drugFeniBtn = document.getElementById("drug-feni");
    const drugValproBtn = document.getElementById("drug-valpro");
    const drugButtons = [
      { key: "vanco", el: drugVancoBtn },
      { key: "feni", el: drugFeniBtn },
      { key: "valpro", el: drugValproBtn }
    ].filter((item) => item.el);

    const covarLabel = document.getElementById("sim-covar-label");
    const scaleMin = document.getElementById("sim-scale-min");
    const scaleMid = document.getElementById("sim-scale-mid");
    const scaleMax = document.getElementById("sim-scale-max");
    const kpi1Label = document.getElementById("sim-kpi1-label");
    const kpi2Label = document.getElementById("sim-kpi2-label");

    const liveSvg = document.getElementById("live-sim-svg");
    const liveCurve = document.getElementById("live-sim-curve");
    const liveGlow = document.getElementById("live-sim-glow");
    const liveAuc = document.getElementById("live-sim-auc");
    const liveAucStatus = document.getElementById("live-sim-auc-status");
    const liveCmin = document.getElementById("live-sim-cmin");
    const liveCminStatus = document.getElementById("live-sim-cmin-status");
    const liveProb = document.getElementById("live-sim-prob");
    const curveBadge = document.getElementById("sim-curve-badge");
    const badgeDot = document.getElementById("sim-badge-dot");
    const badgeText = document.getElementById("sim-badge-text");

    if (!doseContainer && !crclSlider) return;

    const drugModels = {
      vanco: {
        doses: [500, 750, 1000, 1250, 1500, 1750],
        defaultDose: 750,
        defaultInterval: 12,
        sliderMin: 10, sliderMax: 120, sliderStep: 1, defaultCovar: 25,
        covarLabelKey: "sim.crcl_label",
        scaleKeys: ["sim.kdigo_stage", "sim.kdigo_mod", "sim.kdigo_norm"],
        kpi1Key: "sim.res_auc_label",
        kpi2Key: "sim.res_cmin_label",
        maxC: 42
      },
      feni: {
        doses: [100, 125, 150, 175, 200, 250],
        defaultDose: 150,
        defaultInterval: 12,
        sliderMin: 1.8, sliderMax: 4.5, sliderStep: 0.1, defaultCovar: 2.8,
        covarLabelKey: "sim.alb_label",
        scaleKeys: ["sim.alb_low", "sim.alb_mid", "sim.alb_norm"],
        kpi1Key: "sim.res_ccorr_label",
        kpi2Key: "sim.res_cfree_label",
        maxC: 32
      },
      valpro: {
        doses: [250, 500, 750, 1000, 1250, 1500],
        defaultDose: 750,
        defaultInterval: 12,
        sliderMin: 20, sliderMax: 110, sliderStep: 2, defaultCovar: 70,
        covarLabelKey: "sim.weight_label",
        scaleKeys: ["sim.wt_ped", "sim.wt_adult", "sim.wt_obese"],
        kpi1Key: "sim.res_valpro_cmin",
        kpi2Key: "sim.res_valpro_clf",
        maxC: 140
      }
    };

    let selectedDrug = "vanco";
    let selectedDose = 750;
    let lastSamplePoints = [];

    function renderDoseButtons(model) {
      if (!doseContainer) return;
      doseContainer.innerHTML = model.doses
        .map((d) => `<button type="button" class="sim-dose-btn${d === selectedDose ? " active" : ""}" data-dose="${d}">${d} mg</button>`)
        .join("");
      doseContainer.querySelectorAll(".sim-dose-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const doseVal = parseFloat(btn.getAttribute("data-dose")) || model.defaultDose;
          setDoseButtonActive(doseVal);
          recalculate();
        });
      });
    }

    function applyDrugControlConfig(key) {
      const model = drugModels[key] || drugModels.vanco;
      if (crclSlider) {
        crclSlider.min = String(model.sliderMin);
        crclSlider.max = String(model.sliderMax);
        crclSlider.step = String(model.sliderStep);
        crclSlider.value = String(model.defaultCovar);
      }
      setVal(covarLabel, model.covarLabelKey);
      setVal(scaleMin, model.scaleKeys[0]);
      setVal(scaleMid, model.scaleKeys[1]);
      setVal(scaleMax, model.scaleKeys[2]);
      setVal(kpi1Label, model.kpi1Key);
      setVal(kpi2Label, model.kpi2Key);
      selectedDose = model.defaultDose;
      if (intervalSelect) intervalSelect.value = String(model.defaultInterval);
      renderDoseButtons(model);
    }

    function updateDrugTabStyles() {
      drugButtons.forEach(({ key, el }) => {
        const isActive = key === selectedDrug;
        el.classList.toggle("active", isActive);
        el.setAttribute("aria-pressed", String(isActive));
      });
    }

    function setDoseButtonActive(doseVal) {
      selectedDose = doseVal;
      if (!doseContainer) return;
      doseContainer.querySelectorAll(".sim-dose-btn").forEach((b) => {
        const d = parseFloat(b.getAttribute("data-dose"));
        b.classList.toggle("active", d === doseVal);
      });
    }

    function recalculate() {
      const model = drugModels[selectedDrug] || drugModels.vanco;
      const dose = selectedDose;
      const interval = parseFloat(intervalSelect ? intervalSelect.value : 12) || 12;
      const covarVal = parseFloat(crclSlider ? crclSlider.value : model.defaultCovar) || model.defaultCovar;

      const dailyDose = (dose * 24) / interval;
      let inTarget = false, isToxic = false;
      let statusKey, cminKey, badgeKey, textColor, strokeColor, badgeClass, probVal;
      let keSim = 0.04, vdSim = 50, maxC = model.maxC;

      if (selectedDrug === "vanco") {
        if (crclText) crclText.textContent = `${Math.round(covarVal)} mL/min`;
        keSim = 0.00083 * covarVal + 0.0044;
        vdSim = 50.4;
        const auc24 = dailyDose / (keSim * vdSim);
        const cmax = (dose / vdSim) / (1 - Math.exp(-keSim * interval));
        const cmin = cmax * Math.exp(-keSim * interval);
        if (liveAuc) liveAuc.textContent = Math.round(auc24);
        if (liveCmin) liveCmin.textContent = `${cmin.toFixed(1)} mg/L`;
        inTarget = auc24 >= 400 && auc24 <= 600 && cmin <= 20;
        isToxic = auc24 > 600 || cmin > 20;
        statusKey = inTarget ? "sim.status_target" : isToxic ? "sim.status_toxic" : "sim.status_sub";
        probVal = inTarget
          ? Math.min(98, Math.round(92 + (1 - Math.abs(500 - auc24) / 100) * 6)) + "%"
          : isToxic
            ? Math.max(18, Math.round(100 - (auc24 - 600) * 0.22)) + "%"
            : Math.max(22, Math.round((auc24 / 400) * 75)) + "%";
      } else if (selectedDrug === "feni") {
        if (crclText) crclText.textContent = `${covarVal.toFixed(1)} g/dL`;
        // Michaelis-Menten steady-state approximation (Vmax ~ 490 mg/d, Km = 4.0 mg/L) + Winter-Tozer
        const vmaxDay = 490;
        const km = 4.0;
        const cappedR = Math.min(vmaxDay * 0.92, dailyDose);
        const cssTotal = (km * cappedR) / Math.max(25, vmaxDay - cappedR);
        const denom = 0.2 * covarVal + 0.1;
        const cCorr = cssTotal / Math.min(1.0, denom);
        const cFree = cCorr * 0.10;
        if (liveAuc) liveAuc.textContent = `${cCorr.toFixed(1)} mg/L`;
        if (liveCmin) liveCmin.textContent = `${cFree.toFixed(2)} mg/L`;
        inTarget = cCorr >= 10 && cCorr <= 20;
        isToxic = cCorr > 20;
        statusKey = inTarget ? "sim.status_target_feni" : isToxic ? "sim.toxic_generic" : "sim.sub_generic";
        probVal = inTarget ? "94%" : isToxic ? "24%" : "48%";
        vdSim = 45.5;
        keSim = Math.max(0.015, dailyDose / (24 * Math.max(2, cCorr) * vdSim));
      } else {
        // Ácido Valproico (1C Bateman, CL/F = 0.0086 L/h/kg * weight, V/F = 0.16 L/kg * weight, target 50-100 mg/L)
        if (crclText) crclText.textContent = `${Math.round(covarVal)} kg`;
        const ageFactor = covarVal < 40 ? 1.35 : 1.0;
        const clf = 0.0086 * covarVal * ageFactor;
        vdSim = 0.16 * covarVal;
        keSim = clf / vdSim;
        const cmax = (dose / vdSim) / (1 - Math.exp(-keSim * interval));
        const cmin = cmax * Math.exp(-keSim * interval);
        if (liveAuc) liveAuc.textContent = `${cmin.toFixed(1)} mg/L`;
        if (liveCmin) liveCmin.textContent = `${clf.toFixed(2)} L/h`;
        inTarget = cmin >= 50 && cmin <= 100;
        isToxic = cmin > 100;
        statusKey = inTarget ? "sim.status_target_valpro" : isToxic ? "sim.toxic_generic" : "sim.sub_generic";
        probVal = inTarget ? "95%" : isToxic ? "28%" : "52%";
      }

      if (inTarget) {
        textColor = "var(--green-dark)";
        strokeColor = "#047857";
        cminKey = "sim.cmin_target";
        badgeKey = "sim.badge_in_target";
        badgeClass = "sim-curve-badge target";
      } else if (isToxic) {
        textColor = "var(--red-dark)";
        strokeColor = "#c00000";
        cminKey = selectedDrug === "vanco" ? "sim.cmin_high" : "sim.toxic_generic";
        badgeKey = "sim.badge_toxic";
        badgeClass = "sim-curve-badge toxic";
      } else {
        textColor = "var(--amber-dark)";
        strokeColor = "#9a4d00";
        cminKey = selectedDrug === "vanco" ? "sim.cmin_low" : "sim.sub_generic";
        badgeKey = "sim.badge_sub";
        badgeClass = "sim-curve-badge sub";
      }

      if (liveAuc) liveAuc.style.color = textColor;
      if (liveCmin) liveCmin.style.color = textColor;
      setVal(liveAucStatus, statusKey);
      if (liveAucStatus) liveAucStatus.style.color = textColor;
      setVal(liveCminStatus, cminKey);
      if (liveCminStatus) liveCminStatus.style.color = textColor;
      if (liveProb) liveProb.textContent = probVal;

      if (curveBadge) {
        curveBadge.className = badgeClass;
        if (badgeDot) badgeDot.style.background = strokeColor;
        setVal(badgeText, badgeKey);
      }

      const graphW = 550;
      const startX = 40;
      const baseY = 200;
      const points = [];

      for (let t = 0; t <= 48; t += 0.5) {
        let conc = 0;
        for (let tau = 0; tau <= t; tau += interval) {
          const dt = t - tau;
          const absFactor = selectedDrug === "vanco"
            ? (dt < 1 ? dt : 1)
            : (1 - Math.exp(-1.1 * dt));
          conc += (dose / vdSim) * absFactor * Math.exp(-keSim * Math.max(0, dt - 0.5));
        }
        const x = startX + (t / 48) * graphW;
        const clampedC = Math.min(conc, maxC);
        const y = baseY - (clampedC / maxC) * 165;
        points.push({ t, conc, x, y, strokeColor });
      }

      lastSamplePoints = points;

      const pathD = "M " + points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" L ");
      if (liveCurve) {
        liveCurve.setAttribute("d", pathD);
        liveCurve.setAttribute("stroke", strokeColor);
      }
      if (liveGlow) {
        const glowD = pathD + ` L ${startX + graphW},${baseY} L ${startX},${baseY} Z`;
        liveGlow.setAttribute("d", glowD);
      }
    }

    // Interactive SVG Crosshair Scrubbing
    if (liveSvg) {
      let chGroup = document.getElementById("sim-crosshair-group");
      if (!chGroup) {
        const ns = "http://www.w3.org/2000/svg";
        chGroup = document.createElementNS(ns, "g");
        chGroup.setAttribute("id", "sim-crosshair-group");
        chGroup.style.opacity = "0";
        chGroup.style.transition = "opacity 150ms ease";
        chGroup.style.pointerEvents = "none";

        const chLine = document.createElementNS(ns, "line");
        chLine.setAttribute("id", "sim-crosshair-line");
        chLine.setAttribute("y1", "25");
        chLine.setAttribute("y2", "200");
        chLine.setAttribute("stroke", "#0369a1");
        chLine.setAttribute("stroke-width", "1.2");
        chLine.setAttribute("stroke-dasharray", "3 3");

        const chDot = document.createElementNS(ns, "circle");
        chDot.setAttribute("id", "sim-crosshair-dot");
        chDot.setAttribute("r", "5");
        chDot.setAttribute("fill", "#0369a1");
        chDot.setAttribute("stroke", "#ffffff");
        chDot.setAttribute("stroke-width", "2");

        const chRect = document.createElementNS(ns, "rect");
        chRect.setAttribute("id", "sim-crosshair-bg");
        chRect.setAttribute("rx", "5");
        chRect.setAttribute("width", "134");
        chRect.setAttribute("height", "22");
        chRect.setAttribute("fill", "#0f172a");

        const chText = document.createElementNS(ns, "text");
        chText.setAttribute("id", "sim-crosshair-text");
        chText.setAttribute("fill", "#ffffff");
        chText.setAttribute("font-size", "9.5");
        chText.setAttribute("font-family", "monospace");
        chText.setAttribute("font-weight", "700");
        chText.setAttribute("text-anchor", "middle");

        chGroup.appendChild(chLine);
        chGroup.appendChild(chDot);
        chGroup.appendChild(chRect);
        chGroup.appendChild(chText);
        liveSvg.appendChild(chGroup);
      }

      const updateCrosshair = (clientX) => {
        if (!lastSamplePoints.length) return;
        const rect = liveSvg.getBoundingClientRect();
        const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const svgX = relX * 600;
        if (svgX < 40 || svgX > 590) {
          chGroup.style.opacity = "0";
          return;
        }
        const idx = Math.min(
          lastSamplePoints.length - 1,
          Math.max(0, Math.round(((svgX - 40) / 550) * (lastSamplePoints.length - 1)))
        );
        const pt = lastSamplePoints[idx];
        if (!pt) return;

        chGroup.style.opacity = "1";
        const line = document.getElementById("sim-crosshair-line");
        const dot = document.getElementById("sim-crosshair-dot");
        const bg = document.getElementById("sim-crosshair-bg");
        const txt = document.getElementById("sim-crosshair-text");

        if (line) {
          line.setAttribute("x1", pt.x.toFixed(1));
          line.setAttribute("x2", pt.x.toFixed(1));
          line.setAttribute("stroke", pt.strokeColor);
        }
        if (dot) {
          dot.setAttribute("cx", pt.x.toFixed(1));
          dot.setAttribute("cy", pt.y.toFixed(1));
          dot.setAttribute("fill", pt.strokeColor);
        }
        const badgeX = Math.min(520, Math.max(108, pt.x));
        const badgeY = Math.max(28, pt.y - 28);
        if (bg) {
          bg.setAttribute("x", (badgeX - 67).toFixed(1));
          bg.setAttribute("y", (badgeY - 15).toFixed(1));
        }
        if (txt) {
          txt.setAttribute("x", badgeX.toFixed(1));
          txt.setAttribute("y", badgeY.toFixed(1));
          txt.textContent = `t=${pt.t.toFixed(1)}h · ${pt.conc.toFixed(1)} µg/mL`;
        }
      };

      liveSvg.addEventListener("mousemove", (e) => updateCrosshair(e.clientX));
      liveSvg.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) updateCrosshair(e.touches[0].clientX);
      }, { passive: true });
      liveSvg.addEventListener("mouseleave", () => {
        chGroup.style.opacity = "0";
      });
    }

    drugButtons.forEach(({ key, el }) => {
      el.addEventListener("click", () => {
        selectedDrug = key;
        applyDrugControlConfig(key);
        updateDrugTabStyles();
        recalculate();
      });
    });

    if (doseContainer) {
      doseContainer.querySelectorAll(".sim-dose-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const doseVal = parseFloat(btn.getAttribute("data-dose")) || 750;
          setDoseButtonActive(doseVal);
          recalculate();
        });
      });
    }

    if (intervalSelect) {
      intervalSelect.addEventListener("change", recalculate);
    }

    if (crclSlider) {
      crclSlider.addEventListener("input", recalculate);
    }

    window.pkbayesSetSimulator = function (opts) {
      if (!opts) return;
      if (opts.drug && drugModels[opts.drug]) {
        selectedDrug = opts.drug;
        applyDrugControlConfig(opts.drug);
        updateDrugTabStyles();
      }
      if (opts.dose) {
        setDoseButtonActive(parseFloat(opts.dose));
      }
      if (opts.interval && intervalSelect) {
        intervalSelect.value = String(opts.interval);
      }
      if (opts.crcl && crclSlider) {
        crclSlider.value = String(opts.crcl);
      }
      recalculate();
    };

    // Deep-link URL query parameters (?drug=vanco&dose=750&interval=12&crcl=25)
    try {
      const params = new URLSearchParams(window.location.search);
      const qDrug = params.get("drug");
      const qDose = params.get("dose");
      const qInterval = params.get("interval");
      const qCrcl = params.get("crcl");
      if (qDrug || qDose || qInterval || qCrcl) {
        window.pkbayesSetSimulator({
          drug: qDrug,
          dose: qDose,
          interval: qInterval,
          crcl: qCrcl
        });
      }
    } catch (_) {}

    window.addEventListener("pkbayes_language_changed", recalculate);
    updateDrugTabStyles();
    recalculate();
  }

  /* ---------- 3. Selector de Estratos VFG y Prior Mixto ---------- */
  function initVFGStrata() {
    const chips = document.querySelectorAll(".vfg-stratum-chip");
    const labelEl = document.getElementById("vfgSelectedLabel");
    const weightEl = document.getElementById("vfgLocalWeight");
    const formulaEl = document.getElementById("vfgFormulaDisplay");

    if (!chips.length) return;

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");

        const range = chip.getAttribute("data-range");
        const count = parseInt(chip.getAttribute("data-count") || "0", 10);
        const isLocalActive = count >= 10;
        const weight = isLocalActive ? Math.min(0.85, (count / 40).toFixed(2)) : 0.0;

        const t = (window.PKBAYES_I18N && window.PKBAYES_I18N.t) || ((k) => k);
        if (labelEl) {
          labelEl.textContent = t("js.vfg_stratum_label")
            .replace("{range}", range)
            .replace("{count}", count);
        }
        if (weightEl) {
          weightEl.textContent = isLocalActive
            ? t("js.vfg_weight_active").replace("{pct}", (weight * 100).toFixed(0))
            : t("js.vfg_weight_inactive");
        }
        if (formulaEl) {
          formulaEl.textContent = isLocalActive
            ? t("js.vfg_formula_active").replace("{a}", (1 - weight).toFixed(2)).replace("{b}", weight)
            : t("js.vfg_formula_inactive");
        }
      });
    });
  }

  /* ---------- 4. Feature Slider Controller (Recurso de Slide) ---------- */
  function initFeatureSlider() {
    const tabs = document.querySelectorAll(".slider-tab-btn");
    const panels = document.querySelectorAll(".feature-slide-panel");
    const dots = document.querySelectorAll(".slider-dot");
    const prevBtn = document.getElementById("sliderPrevBtn");
    const nextBtn = document.getElementById("sliderNextBtn");

    if (!panels.length) return;

    let currentIndex = 0;

    function goToSlide(index) {
      if (index < 0) index = panels.length - 1;
      if (index >= panels.length) index = 0;
      currentIndex = index;

      tabs.forEach((t, i) => t.classList.toggle("active", i === currentIndex));
      panels.forEach((p, i) => p.classList.toggle("active", i === currentIndex));
      dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => goToSlide(index));
    });

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => goToSlide(index));
    });

    if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
  }

  /* ---------- Visor de pantallas y navegación por secciones ---------- */
  function initProductScreens() {
    const screenLinks = document.querySelectorAll("[data-screen-lightbox]");
    if (!screenLinks.length) return;

    const lightbox = document.createElement("div");
    lightbox.className = "screen-lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    // El visor se crea desde JS, después de que el motor i18n ya recorrió el DOM: se le
    // pone el texto del idioma vigente y además el marcador data-i18n-aria-label, para
    // que se vuelva a traducir cuando el usuario cambie de idioma con el visor ya creado.
    const t = (window.PKBAYES_I18N && window.PKBAYES_I18N.t) || ((k) => k);
    lightbox.setAttribute("data-i18n-aria-label", "a11y.vista_ampliada_de_pk_bayes");
    lightbox.setAttribute("aria-label", t("a11y.vista_ampliada_de_pk_bayes"));
    lightbox.innerHTML = '<div class="screen-lightbox-dialog"><button class="screen-lightbox-close" type="button" data-i18n-aria-label="a11y.cerrar_vista_ampliada" aria-label="' +
      t("a11y.cerrar_vista_ampliada") + '">×</button><img alt=""></div>';
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector("button");
    let returnFocus = null;

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      lightboxImage.removeAttribute("src");
      if (returnFocus) returnFocus.focus();
    }

    screenLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const sourceImage = link.querySelector("img");
        const altText = sourceImage ? sourceImage.alt : (link.getAttribute("data-alt") || link.getAttribute("aria-label") || "PK-Bayes");
        returnFocus = link;
        lightboxImage.src = link.getAttribute("href");
        lightboxImage.alt = altText;
        lightbox.hidden = false;
        document.body.classList.add("lightbox-open");
        closeButton.focus();
      });
    });

    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
    });

    const sectionLinks = Array.from(document.querySelectorAll(".function-subnav a"));
    const sections = document.querySelectorAll("[data-function-section]");
    if (!("IntersectionObserver" in window) || !sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      sectionLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`));
    }, { rootMargin: "-28% 0px -58% 0px", threshold: [0, .1, .25] });
    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Selector de Paradigma Clínico (Cockpit 3.0 vs Gabinete Suizo) ---------- */
  function initModeSwitcher() {
    const btnCockpit = document.getElementById("btn-mode-cockpit");
    const btnSwiss = document.getElementById("btn-mode-swiss");
    const viewCockpit = document.getElementById("workstation-cockpit-view");
    const viewSwiss = document.getElementById("workstation-swiss-view");

    if (!btnCockpit || !btnSwiss || !viewCockpit || !viewSwiss) return;

    btnCockpit.addEventListener("click", () => {
      btnCockpit.classList.add("active");
      btnCockpit.setAttribute("aria-selected", "true");
      btnSwiss.classList.remove("active");
      btnSwiss.setAttribute("aria-selected", "false");
      viewCockpit.style.display = "block";
      viewSwiss.style.display = "none";
    });

    btnSwiss.addEventListener("click", () => {
      btnSwiss.classList.add("active");
      btnSwiss.setAttribute("aria-selected", "true");
      btnCockpit.classList.remove("active");
      btnCockpit.setAttribute("aria-selected", "false");
      viewCockpit.style.display = "none";
      viewSwiss.style.display = "block";
    });
  }

  /* ---------- Zenith Dashboard Interactivo (Apple Health + Linear Style) ---------- */
  function initZenithDashboard() {
    const btnA = document.getElementById("posology-btn-a");
    const btnB = document.getElementById("posology-btn-b");
    const btnC = document.getElementById("posology-btn-c");
    if (!btnA || !btnB || !btnC) return;

    const kpiPta = document.getElementById("zenith-kpi-pta");
    const ringPath = document.getElementById("zenith-ring-path");
    const kpiAuc = document.getElementById("zenith-kpi-auc");
    const corridorDot = document.getElementById("zenith-corridor-dot");
    const kpiCmin = document.getElementById("zenith-kpi-cmin");
    const curveLine = document.getElementById("zenith-curve-line");
    const curveGlow = document.getElementById("zenith-curve-glow");
    const bannerEl = document.getElementById("zenith-curve-banner");
    const bannerTitleEl = document.getElementById("zenith-banner-title");
    const bannerDescEl = document.getElementById("zenith-banner-desc");

    const scenarios = {
      a: {
        pta: "96%",
        ptaColor: "#047857",
        ringDash: "96, 100",
        ringStroke: "#047857",
        auc: "485",
        dotLeft: "52%",
        dotBg: "#047857",
        cmin: "16.2",
        cminColor: "#0f172a",
        curveStroke: "#2563eb",
        curveD: "M 50,210 C 70,45 100,38 150,90 C 200,140 240,172 260,175 C 280,48 310,40 360,92 C 410,142 450,174 470,176 C 490,50 520,42 570,94 C 620,144 660,175 680,178 C 700,52 730,45 780,96 C 830,146 850,176 870,178",
        glowD: "M 50,210 C 70,45 100,38 150,90 C 200,140 240,172 260,175 C 280,48 310,40 360,92 C 410,142 450,174 470,176 C 490,50 520,42 570,94 C 620,144 660,175 680,178 C 700,52 730,45 780,96 C 830,146 850,176 870,178 L 870,215 L 50,215 Z",
        bannerClass: "zenith-curve-banner status-target",
        bannerTitle: "zenith.banner_a_title",
        bannerDesc: "zenith.banner_a_desc"
      },
      b: {
        pta: "62%",
        ptaColor: "#dc2626",
        ringDash: "62, 100",
        ringStroke: "#dc2626",
        auc: "642",
        dotLeft: "85%",
        dotBg: "#dc2626",
        cmin: "24.1",
        cminColor: "#dc2626",
        curveStroke: "#dc2626",
        curveD: "M 50,205 C 70,20 100,15 150,65 C 200,110 240,135 260,138 C 280,22 310,18 360,68 C 410,112 450,137 470,140 C 490,25 520,20 570,70 C 620,115 660,139 680,142 C 700,28 730,22 780,72 C 830,118 850,140 870,142",
        glowD: "M 50,205 C 70,20 100,15 150,65 C 200,110 240,135 260,138 C 280,22 310,18 360,68 C 410,112 450,137 470,140 C 490,25 520,20 570,70 C 620,115 660,139 680,142 C 700,28 730,22 780,72 C 830,118 850,140 870,142 L 870,215 L 50,215 Z",
        bannerClass: "zenith-curve-banner status-warning",
        bannerTitle: "zenith.banner_b_title",
        bannerDesc: "zenith.banner_b_desc"
      },
      c: {
        pta: "98%",
        ptaColor: "#2563eb",
        ringDash: "98, 100",
        ringStroke: "#2563eb",
        auc: "492",
        dotLeft: "54%",
        dotBg: "#2563eb",
        cmin: "18.2",
        cminColor: "#0f172a",
        curveStroke: "#047857",
        curveD: "M 50,210 C 80,145 120,132 180,132 C 280,132 400,132 500,132 C 600,132 750,132 870,132",
        glowD: "M 50,210 C 80,145 120,132 180,132 C 280,132 400,132 500,132 C 600,132 750,132 870,132 L 870,215 L 50,215 Z",
        bannerClass: "zenith-curve-banner status-continuous",
        bannerTitle: "zenith.banner_c_title",
        bannerDesc: "zenith.banner_c_desc"
      }
    };

    let currentKey = "a";

    function applyScenario(key) {
      const s = scenarios[key];
      if (!s) return;
      currentKey = key;

      [btnA, btnB, btnC].forEach((b) => b.classList.remove("active"));
      const activeBtn = key === "a" ? btnA : key === "b" ? btnB : btnC;
      activeBtn.classList.add("active");

      if (kpiPta) {
        kpiPta.textContent = s.pta;
        kpiPta.style.color = s.ptaColor;
      }
      if (ringPath) {
        ringPath.setAttribute("stroke-dasharray", s.ringDash);
        ringPath.setAttribute("stroke", s.ringStroke);
      }
      if (kpiAuc) {
        kpiAuc.textContent = s.auc;
      }
      if (corridorDot) {
        corridorDot.style.left = s.dotLeft;
        corridorDot.style.background = s.dotBg;
      }
      if (kpiCmin) {
        kpiCmin.textContent = s.cmin;
        kpiCmin.style.color = s.cminColor;
      }
      if (curveLine) {
        curveLine.setAttribute("d", s.curveD);
        curveLine.setAttribute("stroke", s.curveStroke);
      }
      if (curveGlow) {
        curveGlow.setAttribute("d", s.glowD);
      }
      if (bannerEl) {
        bannerEl.className = s.bannerClass;
      }
      setVal(bannerTitleEl, s.bannerTitle);
      setVal(bannerDescEl, s.bannerDesc);
    }

    btnA.addEventListener("click", () => applyScenario("a"));
    btnB.addEventListener("click", () => applyScenario("b"));
    btnC.addEventListener("click", () => applyScenario("c"));

    const sandboxBtn = document.getElementById("zenith-btn-sandbox") || document.querySelector('[data-i18n="zenith.btn_sandbox"]');
    if (sandboxBtn) {
      sandboxBtn.addEventListener("click", () => {
        const mapToSim = {
          a: { drug: "vanco", dose: 750, interval: 12, crcl: 25 },
          b: { drug: "vanco", dose: 1000, interval: 12, crcl: 25 },
          c: { drug: "vanco", dose: 1500, interval: 24, crcl: 25 }
        };
        if (window.pkbayesSetSimulator) {
          window.pkbayesSetSimulator(mapToSim[currentKey] || mapToSim.a);
        }
        const simSec = document.getElementById("simulador");
        if (simSec) {
          simSec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    const approveBtn = document.getElementById("zenith-btn-approve") || document.querySelector('[data-i18n="zenith.btn_approve"]');
    if (approveBtn) {
      approveBtn.addEventListener("click", () => {
        const s = scenarios[currentKey] || scenarios.a;
        const optNameKey = currentKey === "a" ? "zenith.opt_a_name" : currentKey === "b" ? "zenith.opt_b_name" : "zenith.opt_c_name";
        if (window.pkbayesToast) {
          window.pkbayesToast(
            i18nT("zenith.btn_approve"),
            `${i18nT(optNameKey)} · AUC₂₄ ${s.auc} mg·h/L · PTA ${s.pta}`
          );
        }
      });
    }
  }

  /* ---------- Interactive Clinical Workbench (funcionalidades.html) ---------- */
  function initWorkbenchConsoles() {
    // 1. Patient Triage
    const patientItems = document.querySelectorAll("[data-wb-patient]");
    const detailName = document.getElementById("wb-detail-name");
    const detailDrug = document.getElementById("wb-detail-drug");
    const detailTrough = document.getElementById("wb-detail-trough");
    const detailAuc = document.getElementById("wb-detail-auc");
    const detailTroughLabel = document.getElementById("wb-detail-trough-label");
    const detailAucLabel = document.getElementById("wb-detail-auc-label");
    const detailBadge = document.getElementById("wb-detail-badge");
    const corridorPin = document.getElementById("wb-corridor-pin");

    const patientData = {
      p1: { name: "wb.triage_patient_1", drug: "wb.regimen_p1", aucLabel: "wb.triage_auc_label", troughLabel: "wb.triage_cmin_label", trough: "16.2 mg/L", auc: "485 mg·h/L", badge: "wb.badge_target_96", cls: "wb-badge-green", pinLeft: "52%", pinBg: "#047857" },
      p2: { name: "wb.triage_patient_2", drug: "wb.regimen_p2", aucLabel: "wb.triage_auc_label", troughLabel: "wb.triage_cmin_label", trough: "24.5 mg/L", auc: "680 mg·h/L", badge: "wb.triage_status_warn", cls: "wb-badge-red", pinLeft: "88%", pinBg: "#c00000" },
      p3: { name: "wb.triage_patient_3", drug: "wb.regimen_p3_feni", aucLabel: "wb.triage_feni_corr_label", troughLabel: "wb.triage_feni_free_label", trough: "1.5 mg/L", auc: "15.8 mg/L", badge: "wb.triage_status_target", cls: "wb-badge-amber", pinLeft: "54%", pinBg: "#9a4d00" },
      p4: { name: "wb.triage_patient_4_valpro", drug: "wb.regimen_p4_valpro", aucLabel: "wb.triage_valpro_cl_label", troughLabel: "wb.triage_cmin_label", trough: "76.4 mg/L", auc: "0.58 L/h", badge: "wb.triage_status_target", cls: "wb-badge-violet", pinLeft: "50%", pinBg: "#6d28d9" }
    };

    patientItems.forEach((btn) => {
      btn.addEventListener("click", () => {
        patientItems.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const id = btn.getAttribute("data-wb-patient");
        const p = patientData[id];
        if (!p) return;
        setVal(detailName, p.name);
        setVal(detailDrug, p.drug);
        setVal(detailAucLabel, p.aucLabel);
        setVal(detailTroughLabel, p.troughLabel);
        setVal(detailTrough, p.trough);
        setVal(detailAuc, p.auc);
        if (detailBadge) {
          setVal(detailBadge, p.badge);
          detailBadge.className = "wb-badge-pill " + p.cls;
        }
        if (corridorPin) {
          corridorPin.style.left = p.pinLeft;
          corridorPin.style.background = p.pinBg;
        }
      });
    });

    // 2. Renal Clearance Simulator
    const rfBtns = document.querySelectorAll("[data-wb-rf]");
    const nativeBar = document.getElementById("wb-clearance-native");
    const dialBar = document.getElementById("wb-clearance-dialysis");
    const clNatVal = document.getElementById("wb-cl-native");
    const clDialVal = document.getElementById("wb-cl-dial");
    const clTotVal = document.getElementById("wb-cl-total");
    const thalfVal = document.getElementById("wb-thalf-val");
    const circuitNatVal = document.getElementById("wb-circuit-nat-val");
    const circuitDialVal = document.getElementById("wb-circuit-dial-val");

    const rfData = {
      native: { natW: "45%", dialW: "0%", natCl: "2.1 L/h", dialCl: "0.0 L/h", totCl: "2.1 L/h", thalf: "18.2 h", natCirc: "2.1 L/h", dialCirc: "0.0 L/h" },
      hd: { natW: "15%", dialW: "55%", natCl: "0.6 L/h", dialCl: "2.8 L/h (Intermitente)", totCl: "3.4 L/h", thalf: "6.5 h (En Filtro)", natCirc: "0.6 L/h", dialCirc: "2.8 L/h" },
      crrt: { natW: "10%", dialW: "50%", natCl: "0.4 L/h", dialCl: "2.2 L/h (CVVHDF 2000 mL/h)", totCl: "2.6 L/h", thalf: "14.8 h", natCirc: "0.4 L/h", dialCirc: "2.2 L/h" }
    };

    rfBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        rfBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.getAttribute("data-wb-rf");
        const d = rfData[mode];
        if (!d) return;
        if (nativeBar) nativeBar.style.width = d.natW;
        if (dialBar) dialBar.style.width = d.dialW;
        if (clNatVal) clNatVal.textContent = d.natCl;
        if (clDialVal) clDialVal.textContent = d.dialCl;
        if (clTotVal) clTotVal.textContent = d.totCl;
        if (thalfVal) thalfVal.textContent = d.thalf;
        if (circuitNatVal) circuitNatVal.textContent = d.natCirc;
        if (circuitDialVal) circuitDialVal.textContent = d.dialCirc;
      });
    });

    // 3. Bayesian MAP Step Simulator
    const bayesBtns = document.querySelectorAll("[data-wb-bayes]");
    const bayesPrior = document.getElementById("wb-bayes-prior");
    const bayesSample = document.getElementById("wb-bayes-sample");
    const bayesPost = document.getElementById("wb-bayes-post");

    bayesBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        bayesBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const step = btn.getAttribute("data-wb-bayes");
        if (step === "prior") {
          if (bayesPrior) bayesPrior.style.opacity = "1";
          if (bayesSample) bayesSample.style.opacity = "0.2";
          if (bayesPost) bayesPost.style.opacity = "0.2";
        } else if (step === "sample") {
          if (bayesPrior) bayesPrior.style.opacity = "0.6";
          if (bayesSample) bayesSample.style.opacity = "1";
          if (bayesPost) bayesPost.style.opacity = "0.3";
        } else {
          if (bayesPrior) bayesPrior.style.opacity = "0.4";
          if (bayesSample) bayesSample.style.opacity = "1";
          if (bayesPost) bayesPost.style.opacity = "1";
        }
      });
    });

    // 4. PopPK Export Preview Selector
    const formatBtns = document.querySelectorAll("[data-wb-format]");
    const codeBlock = document.getElementById("wb-code-text");
    const copyBtn = document.getElementById("wb-copy-btn");
    const copyBtnText = document.getElementById("wb-copy-btn-text");

    const datasets = {
      csv: "ID,TIME,DV,AMT,RATE,EVID,CMT,AGE,WGT,SEX,SETTING,SCR,CRCL,STRATUM\n101,0.0,-99,1000,1000,1,1,63,72.5,0,1,1.8,26.4,2\n101,12.0,15.2,0,0,0,1,63,72.5,0,1,1.8,26.4,2\n101,12.0,-99,750,750,1,1,63,72.5,0,1,1.7,28.1,2\n101,24.0,16.2,0,0,0,1,63,72.5,0,1,1.7,28.1,2",
      nonmem: "$PROBLEM PK-Bayes Dataset Institucional por Farmaco (ADVAN2 Fenitoina / Valproico)\n$INPUT ID TIME DV AMT RATE EVID CMT SEX WGT AGE SETTING ALB BAND INDUCER CARBA\n$DATA dataset_modelo_institucional_valproate_hospital.csv IGNORE=@\n$SUBROUTINES ADVAN2 TRANS2\n$PK\n CL = THETA(1)*(WGT/70)*((ALB/4.0)**(-0.873))*EXP(ETA(1))\n V  = THETA(2)*(WGT/70)*EXP(ETA(2))\n KA = 1.0",
      monolix: "<DATAFILE>\n[FILEINFO]\nfile='dataset_modelo_institucional_phenytoin_hospital.csv'\ndelimiter=comma\nheader={ID,TIME,DV,AMT,RATE,EVID,CMT,SEX,WGT,AGE,SETTING,ALB,BAND,NEURO,CYP2C9,FREE}\n[CONTENT]\nID = {use=identifier}\nTIME = {use=time}\nDV = {use=observation, name=y, type=continuous}",
      python: "import pandas as pd\n\n# Un DataSet independiente por farmaco solo con sus covariables reales (-99 = no registrado)\nfor drug in ['vancomycin', 'phenytoin', 'valproate']:\n    df = pd.read_csv(f'dataset_modelo_institucional_{drug}.csv')\n    print(f'{drug}: {df[\"ID\"].nunique()} pacientes unicos, {len(df[df[\"EVID\"]==0])} niveles TDM')"
    };

    formatBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        formatBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const fmt = btn.getAttribute("data-wb-format");
        if (codeBlock && datasets[fmt]) {
          codeBlock.textContent = datasets[fmt];
        }
      });
    });

    if (copyBtn && codeBlock) {
      copyBtn.addEventListener("click", () => {
        const textToCopy = codeBlock.textContent || "";
        const onSuccess = () => {
          if (copyBtnText) setVal(copyBtnText, "wb.copied");
          copyBtn.style.borderColor = "#047857";
          copyBtn.style.color = "#047857";
          setTimeout(() => {
            if (copyBtnText) setVal(copyBtnText, "wb.copy_dataset");
            copyBtn.style.borderColor = "";
            copyBtn.style.color = "";
          }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy).then(onSuccess).catch(onSuccess);
        } else {
          onSuccess();
        }
      });
    }
  }

  /* ---------- Pharmacokinetic Drug Atlas (farmacos.html) ---------- */
  function initDrugAtlas() {
    const drugBtns = document.querySelectorAll("[data-atlas-drug]");
    if (!drugBtns.length) return;

    const drugTitle = document.getElementById("atlas-drug-title");
    const modelTag = document.getElementById("atlas-model-tag");
    const paramVd = document.getElementById("atlas-param-vd");
    const paramCl = document.getElementById("atlas-param-cl");
    const paramThalf = document.getElementById("atlas-param-thalf");
    const paramTarget = document.getElementById("atlas-param-target");
    const curveLine = document.getElementById("atlas-curve-line");
    const curveGlow = document.getElementById("atlas-curve-glow");

    const corridorLabel = document.getElementById("atlas-corridor-label");

    const drugProfiles = {
      vanco: {
        title: "atlas.title_vanco",
        model: "atlas.model_vanco_val",
        tagClass: "wb-badge-pill wb-badge-blue",
        vd: "atlas.vd_vanco",
        cl: "atlas.cl_vanco",
        thalf: "atlas.learn_vanco",
        target: "atlas.target_vanco",
        corridor: "atlas.corridor_vanco",
        d: "M 50,210 C 70,45 100,38 150,90 C 200,140 240,172 260,175 C 280,48 310,40 360,92 C 410,142 450,174 470,176 C 490,50 520,42 570,94 C 620,144 660,175 680,178 C 700,52 730,45 780,96 C 830,146 850,176 870,178",
        glow: "M 50,210 C 70,45 100,38 150,90 C 200,140 240,172 260,175 C 280,48 310,40 360,92 C 410,142 450,174 470,176 C 490,50 520,42 570,94 C 620,144 660,175 680,178 C 700,52 730,45 780,96 C 830,146 850,176 870,178 L 870,215 L 50,215 Z",
        stroke: "#0066cc"
      },
      feni: {
        title: "atlas.title_feni",
        model: "atlas.model_feni_val_v35",
        tagClass: "wb-badge-pill wb-badge-amber",
        vd: "atlas.vd_feni_v35",
        cl: "atlas.cl_feni_v35",
        thalf: "atlas.learn_weight_6",
        target: "atlas.target_feni_v35",
        corridor: "atlas.corridor_feni",
        d: "M 50,210 C 85,155 125,130 185,120 C 225,124 250,128 260,130 C 290,104 335,96 395,102 C 435,108 460,112 470,114 C 500,92 545,88 605,94 C 645,100 670,104 680,106 C 710,88 765,86 870,96",
        glow: "M 50,210 C 85,155 125,130 185,120 C 225,124 250,128 260,130 C 290,104 335,96 395,102 C 435,108 460,112 470,114 C 500,92 545,88 605,94 C 645,100 670,104 680,106 C 710,88 765,86 870,96 L 870,215 L 50,215 Z",
        stroke: "#9a4d00"
      },
      valpro: {
        title: "atlas.title_valpro",
        model: "atlas.model_valpro_val",
        tagClass: "wb-badge-pill wb-badge-violet",
        vd: "atlas.vd_valpro",
        cl: "atlas.cl_valpro",
        thalf: "atlas.learn_weight_6",
        target: "atlas.target_valpro",
        corridor: "atlas.corridor_valpro",
        d: "M 50,210 C 78,96 112,86 160,108 C 205,128 240,140 260,144 C 288,82 322,76 370,98 C 415,120 450,132 470,136 C 498,78 532,74 580,96 C 625,118 660,130 680,134 C 708,76 742,74 870,132",
        glow: "M 50,210 C 78,96 112,86 160,108 C 205,128 240,140 260,144 C 288,82 322,76 370,98 C 415,120 450,132 470,136 C 498,78 532,74 580,96 C 625,118 660,130 680,134 C 708,76 742,74 870,132 L 870,215 L 50,215 Z",
        stroke: "#6d28d9"
      }
    };

    drugBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        drugBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const key = btn.getAttribute("data-atlas-drug");
        const p = drugProfiles[key];
        if (!p) return;
        setVal(drugTitle, p.title);
        setVal(modelTag, p.model);
        if (modelTag && p.tagClass) modelTag.className = p.tagClass;
        setVal(paramVd, p.vd);
        setVal(paramCl, p.cl);
        setVal(paramThalf, p.thalf);
        setVal(paramTarget, p.target);
        if (paramTarget) paramTarget.style.color = p.stroke;
        setVal(corridorLabel, p.corridor);
        if (curveLine) {
          curveLine.setAttribute("d", p.d);
          curveLine.setAttribute("stroke", p.stroke);
        }
        if (curveGlow) curveGlow.setAttribute("d", p.glow);
      });
    });

    // Winter-Tozer Albumin & Uremia Slider for Phenytoin
    const albSlider = document.getElementById("atlas-alb-slider");
    const uremiaToggle = document.getElementById("atlas-uremia-toggle");
    const albVal = document.getElementById("atlas-alb-val");
    const feniCorr = document.getElementById("atlas-feni-corr");
    const feniFreeEst = document.getElementById("atlas-feni-free-est");
    const boundBar = document.getElementById("atlas-bound-bar");
    const freeBar = document.getElementById("atlas-free-bar");
    const boundPct = document.getElementById("atlas-bound-pct");
    const freePct = document.getElementById("atlas-free-pct");

    function updateWinterTozer() {
      if (!albSlider || !albVal || !feniCorr) return;
      const alb = parseFloat(albSlider.value);
      const isUremic = Boolean(uremiaToggle && uremiaToggle.checked);
      albVal.textContent = alb.toFixed(1) + " g/dL";
      // Winter-Tozer: C_corr = 10 / (0.2 * alb + 0.1), uremia reduces protein affinity further
      const baseDenom = Math.min(1.0, 0.2 * alb + 0.1);
      const effectiveDenom = isUremic ? Math.max(0.25, baseDenom * 0.82) : baseDenom;
      const corrNum = 10 / effectiveDenom;
      const freeNum = corrNum * 0.10;
      feniCorr.textContent = corrNum.toFixed(1) + " mg/L";
      feniCorr.style.color = corrNum > 20 ? "var(--red-dark)" : "var(--green-dark)";

      if (feniFreeEst) {
        const unreliable = isUremic || alb < 3.0;
        const warnText = unreliable ? i18nT("atlas.feni_measure_free") : i18nT("atlas.feni_free_ok");
        feniFreeEst.textContent = `${freeNum.toFixed(2)} mg/L · ${warnText}`;
        feniFreeEst.style.color = unreliable ? "var(--amber-dark)" : "var(--green-dark)";
      }

      const freePercentage = Math.min(60, Math.max(10, Math.round(10 / effectiveDenom)));
      const boundPercentage = 100 - freePercentage;
      if (boundBar) boundBar.style.transform = `scaleX(${(boundPercentage / 100).toFixed(3)})`;
      if (freeBar) freeBar.style.transform = `scaleX(${(freePercentage / 100).toFixed(3)})`;
      if (boundPct) boundPct.textContent = boundPercentage + "%";
      if (freePct) freePct.textContent = freePercentage + "%";
    }

    if (albSlider) {
      albSlider.addEventListener("input", updateWinterTozer);
      if (uremiaToggle) uremiaToggle.addEventListener("change", updateWinterTozer);
      window.addEventListener("pkbayes_language_changed", updateWinterTozer);
      updateWinterTozer();
    }
  }

  /* ---------- Clinical Cases Simulator (ejemplos.html) ---------- */
  function initClinicalCases() {
    const stageBtns = document.querySelectorAll("[data-case-stage]");
    const caseCurve = document.getElementById("case-curve-line");
    const caseGlow = document.getElementById("case-curve-glow");
    const caseBadge = document.getElementById("case-status-badge");
    const caseStat = document.getElementById("case-kpi-stat");

    if (!stageBtns.length) return;

    stageBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        stageBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const stage = btn.getAttribute("data-case-stage");
        if (stage === "before") {
          // Toxic elevated accumulation curve
          if (caseCurve) {
            caseCurve.setAttribute("d", "M 50,205 C 70,20 100,15 150,65 C 200,110 240,135 260,138 C 280,22 310,18 360,68 C 410,112 450,137 470,140 C 490,25 520,20 570,70 C 620,115 660,139 680,142 C 700,28 730,22 780,72 C 830,118 850,140 870,142");
            caseCurve.setAttribute("stroke", "#dc2626");
          }
          if (caseGlow) {
            caseGlow.setAttribute("d", "M 50,205 C 70,20 100,15 150,65 C 200,110 240,135 260,138 C 280,22 310,18 360,68 C 410,112 450,137 470,140 C 490,25 520,20 570,70 C 620,115 660,139 680,142 C 700,28 730,22 780,72 C 830,118 850,140 870,142 L 870,215 L 50,215 Z");
          }
          if (caseBadge) {
            setVal(caseBadge, "case.badge_nephro");
            caseBadge.className = "wb-badge-pill wb-badge-red";
          }
          if (caseStat) {
            setVal(caseStat, "case.stat_empiric");
            caseStat.style.color = "var(--red-dark)";
          }
        } else {
          // Bayesian adjusted optimal curve
          if (caseCurve) {
            caseCurve.setAttribute("d", "M 50,210 C 70,45 100,38 150,90 C 200,140 240,172 260,175 C 280,48 310,40 360,92 C 410,142 450,174 470,176 C 490,50 520,42 570,94 C 620,144 660,175 680,178 C 700,52 730,45 780,96 C 830,146 850,176 870,178");
            caseCurve.setAttribute("stroke", "#047857");
          }
          if (caseGlow) {
            caseGlow.setAttribute("d", "M 50,210 C 70,45 100,38 150,90 C 200,140 240,172 260,175 C 280,48 310,40 360,92 C 410,142 450,174 470,176 C 490,50 520,42 570,94 C 620,144 660,175 680,178 C 700,52 730,45 780,96 C 830,146 850,176 870,178 L 870,215 L 50,215 Z");
          }
          if (caseBadge) {
            setVal(caseBadge, "case.badge_target_96");
            caseBadge.className = "wb-badge-pill wb-badge-green";
          }
          if (caseStat) {
            setVal(caseStat, "case.stat_map");
            caseStat.style.color = "var(--green-dark)";
          }
        }
      });
    });
  }

  /* ---------- Hospital ROI & Clinical Impact Calculator (precios.html) ---------- */
  function initRoiCalculator() {
    const slider = document.getElementById("roi-beds-slider");
    const bedsDisplay = document.getElementById("roi-beds-display");
    const akiDisplay = document.getElementById("roi-aki-display");
    const daysDisplay = document.getElementById("roi-days-display");
    const savingsDisplay = document.getElementById("roi-savings-display");

    if (!slider) return;

    function update() {
      const beds = parseInt(slider.value, 10);
      if (bedsDisplay) bedsDisplay.textContent = beds + " " + i18nT("roi.beds_unit");
      const aki = Math.round(beds * 1.4);
      const days = Math.round(beds * 4.2);
      const savings = Math.round(aki * 14500);

      if (akiDisplay) akiDisplay.textContent = aki;
      if (daysDisplay) daysDisplay.textContent = days;
      if (savingsDisplay) savingsDisplay.textContent = "$" + savings.toLocaleString("en-US");
    }

    slider.addEventListener("input", update);
    // bedsDisplay se arma concatenando número + unidad, así que no lo puede reaplicar el
    // motor por data-i18n: se recalcula cuando cambia el idioma.
    window.addEventListener("pkbayes_language_changed", update);
    update();
  }

  /* ---------- Framer-Style Interactive Clinical Showcase Carousel ---------- */
  function initFramerShowcase() {
    const track = document.getElementById("framer-track");
    const prevBtn = document.getElementById("framer-prev-btn");
    const nextBtn = document.getElementById("framer-next-btn");
    const counter = document.getElementById("framer-counter");
    const pills = document.querySelectorAll("[data-framer-pill]");
    const cards = document.querySelectorAll(".framer-card");

    if (!track || !cards.length) return;

    let currentIndex = 0;
    const totalCards = cards.length;

    function getCardWidth() {
      const card = cards[0];
      if (!card) return 360;
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap || 20) || 20;
      return card.offsetWidth + gap;
    }

    function updateActiveState(index) {
      if (index < 0) index = 0;
      if (index >= totalCards) index = totalCards - 1;
      currentIndex = index;

      if (counter) {
        counter.textContent = `0${currentIndex + 1} / 0${totalCards}`;
      }

      cards.forEach((c, i) => c.classList.toggle("active", i === currentIndex));
      pills.forEach((p, i) => p.classList.toggle("active", i === currentIndex));
    }

    function scrollToIndex(index) {
      if (index < 0) index = totalCards - 1;
      if (index >= totalCards) index = 0;
      const targetCard = cards[index];
      if (targetCard) {
        track.scrollTo({
          left: targetCard.offsetLeft - track.offsetLeft,
          behavior: "smooth"
        });
      }
      updateActiveState(index);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        scrollToIndex(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        scrollToIndex(currentIndex + 1);
      });
    }

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const idx = parseInt(pill.getAttribute("data-framer-pill"), 10) || 0;
        scrollToIndex(idx);
      });
    });

    // Sync active state on scroll (debounce for smooth 60fps)
    let scrollTimer = null;
    track.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const scrollLeft = track.scrollLeft;
        const cardWidth = getCardWidth();
        const estimatedIndex = Math.round(scrollLeft / cardWidth);
        updateActiveState(Math.min(totalCards - 1, Math.max(0, estimatedIndex)));
      }, 60);
    }, { passive: true });

    // Keyboard navigation (Left / Right arrows)
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToIndex(currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToIndex(currentIndex + 1);
      }
    });

    // Touch & Mouse Drag to Scroll (Apple & Framer fluid gestures)
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let hasMoved = false;

    track.addEventListener("mousedown", (e) => {
      isDown = true;
      hasMoved = false;
      track.classList.add("is-dragging");
      startX = e.pageX - track.offsetLeft;
      scrollStart = track.scrollLeft;
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.2;
      if (Math.abs(walk) > 4) hasMoved = true;
      track.scrollLeft = scrollStart - walk;
    });

    window.addEventListener("mouseup", () => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove("is-dragging");
      if (hasMoved) {
        const scrollLeft = track.scrollLeft;
        const cardWidth = getCardWidth();
        const nearestIndex = Math.round(scrollLeft / cardWidth);
        scrollToIndex(nearestIndex);
      }
    });
  }

  /* ---------- Video Promocional & Recorrido Clínico ---------- */
  function initPromoVideo() {
    const video = document.getElementById("pkbayes-promo-video");
    if (!video) return;

    const chapterBtns = Array.from(document.querySelectorAll(".video-chapter-btn"));

    chapterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const time = parseFloat(btn.getAttribute("data-seek"));
        if (!isNaN(time)) {
          video.currentTime = time;
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {});
          }
          chapterBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        }
      });
    });

    const seekPoints = [0, 35, 85, 130, 170];
    video.addEventListener("timeupdate", () => {
      const ct = video.currentTime;
      let currentIdx = 0;
      for (let i = 0; i < seekPoints.length; i++) {
        if (ct >= seekPoints[i]) currentIdx = i;
      }
      chapterBtns.forEach((b, idx) => {
        if (idx === currentIdx) b.classList.add("active");
        else b.classList.remove("active");
      });
    });

    // Si la URL viene con hash #video-promocional, asegurar scroll suave
    if (window.location.hash === "#video-promocional") {
      setTimeout(() => {
        const promoSec = document.getElementById("video-promocional");
        if (promoSec) {
          promoSec.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 250);
    }
  }

  /* ---------- Formulario de Piloto Institucional ---------- */
  function initLeadForm() {
    const leadForm = document.getElementById("pilot-lead-form");
    if (!leadForm) return;
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (window.pkbayesToast) {
        window.pkbayesToast("PK-Bayes Clinical Pilot", i18nT("lead.alert_success"));
      }
      leadForm.reset();
    });
  }

  // Initialize Dossier Controllers
  initEmpiricalCalc();
  initPKSimulator();
  initVFGStrata();
  initFeatureSlider();
  initProductScreens();
  initModeSwitcher();
  initZenithDashboard();
  initWorkbenchConsoles();
  initDrugAtlas();
  initClinicalCases();
  initRoiCalculator();
  initFramerShowcase();
  initPromoVideo();
  initLeadForm();
})();

