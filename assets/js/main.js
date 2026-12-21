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
    function toggleMenu(open) {
      document.body.classList.toggle("menu-open", open);
      const key = open ? "a11y.cerrar_menu" : "a11y.abrir_menu";
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("data-i18n-aria-label", key);
      navToggle.setAttribute("aria-label", i18nT(key));
    }
    navToggle.addEventListener("click", () => toggleMenu(!document.body.classList.contains("menu-open")));
    document.querySelectorAll(".mobile-menu a").forEach(a => {
      a.addEventListener("click", () => toggleMenu(false));
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        toggleMenu(false);
        navToggle.focus();
      }
    });
    window.matchMedia("(min-width: 1200px)").addEventListener?.("change", () => toggleMenu(false));
  }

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
  function fillYear() {
    document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  }
  fillYear();
  window.addEventListener("pkbayes_language_changed", fillYear);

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

  // Las curvas provienen del motor con casos sintéticos, sin datos de visitantes.
  const localNumber = (n, places) => n.toLocaleString(document.documentElement.lang, {
    minimumFractionDigits: places, maximumFractionDigits: places
  });

  function drawCurve(svg, profile, comparison, measurement) {
    const create = (type, attrs, label) => {
      const node = document.createElementNS("http://www.w3.org/2000/svg", type);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
      if (label !== undefined) node.textContent = label;
      svg.append(node);
    };
    svg.replaceChildren();
    const peak = Math.max(...profile, ...(comparison || []), measurement?.sample || 0);
    const tick = comparison ? 10 : Math.max(1, Math.ceil(peak / 4));
    const x = hour => 44 + 467 * hour / 48;
    const y = concentration => 181 - 154 * concentration / (4 * tick);
    const points = values => values.map((v, i) => x(i / 2).toFixed(1) + "," + y(v).toFixed(1)).join(" ");
    create("text", {x: 44, y: 15}, "mg/L");
    for (let i = 0; i <= 4; i++) {
      const cy = y(i * tick);
      create("line", {x1: 44, y1: cy, x2: 511, y2: cy, stroke: "#dbe3ee"});
      create("text", {x: 33, y: cy + 4, "text-anchor": "end"}, i * tick);
      create("text", {x: x(i * 12), y: 204, "text-anchor": "middle"}, i * 12 + " h");
    }
    const line = {fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round"};
    if (comparison) {
      create("polyline", {...line, points: points(comparison), stroke: "#687589", "stroke-width": 2.5, "stroke-dasharray": "5 6"});
    }
    create("polygon", {points: "44,181 " + points(profile) + " 511,181", fill: "#0066cc", opacity: 0.055});
    create("polyline", {...line, points: points(profile), stroke: "#0066cc", "stroke-width": 3.5});
    if (measurement) {
      const cx = x(measurement.hour), cy = y(measurement.sample);
      create("line", {x1: cx, x2: cx, y1: cy, y2: 181, stroke: "#9a4d00", "stroke-dasharray": "3 4"});
      create("circle", {cx, cy, r: 6, fill: "#af5400", stroke: "#fff", "stroke-width": 2});
    }
  }

  function initExample() {
    const root = document.querySelector("[data-example]");
    if (!root || !window.PK_DEMO) return;
    const data = window.PK_DEMO.example;
    const buttons = root.querySelectorAll("[data-stage]");
    function show(stage) {
      const fitted = stage === "map";
      const current = data[stage];
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.stage === stage)));
      root.querySelector("[data-auc]").textContent = current.auc;
      root.querySelector("[data-cl]").textContent = localNumber(current.cl, 2);
      setVal(root.querySelector(".pk-caption"), fitted ? "proof.insight" : "proof.before");
      setVal(root.querySelector(".pk-solid"), fitted ? "proof.fitted" : "proof.base");
      root.querySelector(".pk-dashed").hidden = !fitted;
      root.querySelector(".pk-dot").hidden = !fitted;
      drawCurve(root.querySelector("svg"), current.curve, fitted ? data.prior.curve : null, fitted ? data : null);
    }
    buttons.forEach(b => b.addEventListener("click", () => show(b.dataset.stage)));
    window.addEventListener("pkbayes_language_changed", () => show(root.querySelector('[aria-pressed="true"]').dataset.stage));
    show("map");
  }

  function initLab() {
    const root = document.querySelector("[data-lab]");
    if (!root || !window.PK_DEMO) return;
    const dose = root.querySelector("#sim-dose-container");
    const profile = root.querySelector("#sim-profile");
    const interval = root.querySelector("#sim-interval-select");
    const buttons = root.querySelectorAll("[data-drug]");
    const anchors = {vanco: "vancomicina", feni: "fenitoina", valpro: "valproico"};
    let drug;
    function update() {
      const series = window.PK_DEMO.population[drug].curves[[profile.value, dose.value, interval.value].join("/")];
      // Cada media hora, desde t=0 hasta t=48. El valor a las 24 h es previo a la nueva dosis.
      root.querySelector("[data-h24]").textContent = localNumber(series[48], 1) + " mg/L";
      root.querySelector("[data-h48]").textContent = localNumber(series[96], 1) + " mg/L";
      drawCurve(root.querySelector("svg"), series);
    }
    function changeDrug(key, preserve = false) {
      const config = window.PK_DEMO.population[key];
      drug = key;
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.drug === key)));
      const prevDose = preserve ? Number(dose.value) : config.amounts[key === "feni" ? 1 : 2];
      const prevProfile = preserve ? Number(profile.value) : config.profiles[1];
      dose.replaceChildren(...config.amounts.map(v => new Option(v + " mg", v, false, v === prevDose)));
      profile.replaceChildren(...config.profiles.map(v => new Option(
        key === "vanco" ? localNumber(v, 1) + " mg/dL" : v + " kg", v, false, v === prevProfile
      )));
      if (!preserve) interval.value = "12";
      setVal(root.querySelector("#sim-covar-label"), key === "vanco" ? "demo.scr" : "demo.weight");
      setVal(root.querySelector("h3"), "demo." + key);
      setVal(root.querySelector(".pk-controls p"), "demo." + key + "_note");
      root.querySelector(".pk-link").href = "farmacos.html#" + anchors[key];
      update();
    }
    buttons.forEach(b => b.addEventListener("click", () => changeDrug(b.dataset.drug)));
    root.addEventListener("change", update);
    window.addEventListener("pkbayes_language_changed", () => changeDrug(drug, true));
    changeDrug("vanco");
  }

  function initLearning() {
    const input = document.getElementById("eligible-count");
    if (!input) return;
    const root = input.closest(".pk-mix");
    function update() {
      const n = input.valueAsNumber;
      const percent = n < 10 ? 0 : Math.round(100 * n / (n + 10));
      root.querySelector("output").value = String(n);
      root.querySelector(".pk-bar div").style.width = percent + "%";
      root.querySelector("[data-local]").textContent = percent + "%";
      root.querySelector("[data-reference]").textContent = (100 - percent) + "%";
      setVal(root.querySelector(".pk-caption"), n < 10 ? "learning.wait" : "learning.active");
    }
    input.addEventListener("input", update);
    update();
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

    const patientData = {
      p1: { name: "wb.triage_patient_1", drug: "wb.regimen_p1", aucLabel: "wb.triage_auc_label", troughLabel: "wb.triage_cmin_label", trough: "16.2 mg/L", auc: "485 mg·h/L", badge: "wb.triage_status_target", cls: "wb-badge-green" },
      p2: { name: "wb.triage_patient_2", drug: "wb.regimen_p2", aucLabel: "wb.triage_auc_label", troughLabel: "wb.triage_cmin_label", trough: "24.5 mg/L", auc: "680 mg·h/L", badge: "wb.triage_status_warn", cls: "wb-badge-red" },
      p3: { name: "wb.triage_patient_3", drug: "wb.regimen_p3_feni", aucLabel: "wb.triage_feni_corr_label", troughLabel: "wb.triage_feni_meas_label", trough: "10.0 mg/L", auc: "15.8 mg/L", badge: "wb.triage_status_target", cls: "wb-badge-amber" },
      p4: { name: "wb.triage_patient_4_valpro", drug: "wb.regimen_p4_valpro", aucLabel: "wb.triage_valpro_cl_label", troughLabel: "wb.triage_cmin_label", trough: "76.4 mg/L", auc: "0.58 L/h", badge: "wb.triage_status_target", cls: "wb-badge-violet" }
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
      });
    });

    const modes = document.querySelectorAll("[data-wb-rf]");
    modes.forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
      btn.addEventListener("click", () => {
        modes.forEach(other => {
          other.classList.toggle("active", other === btn);
          other.setAttribute("aria-pressed", String(other === btn));
        });
        setVal(document.getElementById("renal-title"), btn.dataset.i18n);
        setVal(document.getElementById("renal-note"), "renal." + btn.dataset.wbRf);
      });
    });

    // 4. PopPK Export Preview Selector
    const formatBtns = document.querySelectorAll("[data-wb-format]");
    const codeBlock = document.getElementById("wb-code-text");
    const copyBtn = document.getElementById("wb-copy-btn");
    const copyBtnText = document.getElementById("wb-copy-btn-text");

    const datasets = {
      csv: codeBlock?.textContent,
      nonmem: "$PROBLEM PK-Bayes - Vancomycin\n$INPUT ID DATE=DROP TIME AMT RATE CMT DV LNDV EVID II ADDL SEX WGT AGE SCR CRCL STRATUM SETTING\n$DATA vancomycin.csv IGNORE=@",
      monolix: "<DATAFILE>\n[FILEINFO]\nfile='vancomycin.csv'\ndelimiter=comma\nheader={ID,DATE,TIME,AMT,RATE,CMT,DV,LNDV,EVID,II,ADDL,SEX,WGT,AGE,SCR,CRCL,STRATUM,SETTING}\n[CONTENT]\nID = {use=identifier}\nTIME = {use=time}\nAMT = {use=amount}\nRATE = {use=rate}\nEVID = {use=eventidentifier}\nDV = {use=observation, name=y, type=continuous}",
      python: "import pandas as pd\n\ndf = pd.read_csv('vancomycin.csv', na_values=['.', -99])\nprint(df.groupby('EVID').size())\nprint(df.loc[df.EVID == 0, ['ID', 'TIME', 'DV']])"
    };

    formatBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
      btn.addEventListener("click", () => {
        formatBtns.forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        const fmt = btn.getAttribute("data-wb-format");
        if (codeBlock && datasets[fmt]) {
          setVal(codeBlock, datasets[fmt]);
        }
      });
    });

    if (copyBtn && codeBlock) {
      let clearFeedback;
      copyBtn.addEventListener("click", async () => {
        clearTimeout(clearFeedback);
        try {
          await navigator.clipboard.writeText(codeBlock.textContent);
          setVal(copyBtnText, "wb.copied");
        } catch {
          codeBlock.focus();
          window.getSelection()?.selectAllChildren(codeBlock);
          setVal(copyBtnText, "wb.copy_error");
        }
        clearFeedback = setTimeout(() => setVal(copyBtnText, "wb.copy_dataset"), 3500);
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
    const chart = document.getElementById("atlas-curve");
    const guide = document.getElementById("atlas-guide");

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
        scenario: "1/1000/12",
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
        scenario: "75/100/12",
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
        scenario: "75/500/12",
        stroke: "#6d28d9"
      }
    };

    function showDrug(key) {
      const p = drugProfiles[key];
      if (!p) return;
      drugBtns.forEach(btn => {
        const selected = btn.dataset.atlasDrug === key;
        btn.classList.toggle("active", selected);
        btn.setAttribute("aria-pressed", String(selected));
      });
      setVal(drugTitle, p.title);
      setVal(modelTag, p.model);
      if (modelTag) modelTag.className = p.tagClass;
      setVal(paramVd, p.vd);
      setVal(paramCl, p.cl);
      setVal(paramThalf, p.thalf);
      setVal(paramTarget, p.target);
      if (paramTarget) paramTarget.style.color = p.stroke;
      setVal(corridorLabel, p.corridor);
      setVal(document.getElementById("atlas-case"), "atlas.case_" + key);
      guide.hidden = key !== "vanco";
      if (window.PK_DEMO) drawCurve(chart, window.PK_DEMO.population[key].curves[p.scenario]);
    }
    drugBtns.forEach(btn => btn.addEventListener("click", () => showDrug(btn.dataset.atlasDrug)));
    const fromHash = () => ({ "#fenitoina": "feni", "#valproico": "valpro", "#vancomicina": "vanco" }[location.hash]);
    showDrug(fromHash() || "vanco");
    window.addEventListener("hashchange", () => showDrug(fromHash()));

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
      albVal.textContent = localNumber(alb, 1) + " g/dL";
      // Winter-Tozer (Dec 12 clinical rule): k = 0.1 in uremia (HD, CRRT or CrCl <= 15 with measured Cr), k = 0.2 otherwise
      const kCoeff = isUremic ? 0.1 : 0.2;
      const effectiveDenom = Math.min(1.0, kCoeff * alb + 0.1);
      const corrNum = Number((10 / effectiveDenom).toFixed(6));
      feniCorr.textContent = localNumber(corrNum, 1) + " mg/L";
      feniCorr.style.color = corrNum > 20 ? "var(--red-dark)" : "var(--green-dark)";

      if (feniFreeEst) {
        const unreliable = isUremic || alb < 3.0;
        const warnText = unreliable ? i18nT("atlas.feni_unreliable") : i18nT("atlas.feni_reliable");
        feniFreeEst.textContent = `k = ${localNumber(kCoeff, 1)} · ${warnText}`;
        feniFreeEst.style.color = unreliable ? "var(--amber-dark)" : "var(--green-dark)";
      }

      const measuredPct = Math.min(100, Math.max(20, Math.round((10 / corrNum) * 100)));
      const upliftPct = 100 - measuredPct;
      if (boundBar) boundBar.style.transform = `scaleX(${(measuredPct / 100).toFixed(3)})`;
      if (freeBar) freeBar.style.transform = `scaleX(${(upliftPct / 100).toFixed(3)})`;
      if (boundPct) boundPct.textContent = "10 mg/L";
      if (freePct) freePct.textContent = `+${localNumber(corrNum - 10, 1)} mg/L`;
    }

    if (albSlider) {
      albSlider.addEventListener("input", updateWinterTozer);
      if (uremiaToggle) uremiaToggle.addEventListener("change", updateWinterTozer);
      window.addEventListener("pkbayes_language_changed", updateWinterTozer);
      updateWinterTozer();
    }
  }

  /* ---------- Video Promocional & Recorrido Clínico ---------- */
  function initPromoVideo() {
    const video = document.getElementById("pkbayes-promo-video");
    if (!video) return;

    // El reproductor nativo queda disponible aunque el script no se cargue.
    const cover = document.querySelector("[data-play-promo]");
    if (cover && video.paused && !video.currentTime && !video.error) {
      const showControls = () => {
        cover.hidden = true;
        video.controls = true;
      };
      video.controls = false;
      cover.hidden = false;
      video.addEventListener("play", showControls, { once: true });
      video.addEventListener("error", showControls, { once: true });
      cover.addEventListener("click", () => {
        showControls();
        video.focus({ preventScroll: true });
        video.play()?.catch(showControls);
      });
    }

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

    const seekPoints = chapterBtns.map(btn => Number(btn.dataset.seek));
    if (chapterBtns.length) video.addEventListener("timeupdate", () => {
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
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          promoSec.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "center" });
        }
      }, 250);
    }
  }

  /* ---------- Formulario de Piloto Institucional (Apps Script con copia automática / Web3Forms respaldo) ---------- */
  function initLeadForm() {
    const leadForm = document.getElementById("pilot-lead-form");
    if (!leadForm) return;
    const cfg = window.PKBAYES_CONFIG || {};
    const appsScriptUrl = String(cfg.PILOT_APPS_SCRIPT_URL || "").trim();
    const accessKey = String(cfg.WEB3FORMS_ACCESS_KEY || "").trim();
    const web3Endpoint = cfg.WEB3FORMS_ENDPOINT || "https://api.web3forms.com/submit";
    if (!appsScriptUrl && !accessKey) return;

    const submitBtn = leadForm.querySelector('button[type="submit"]');
    const statusEl = leadForm.querySelector('[role="status"]');
    const spamNoticeEl = document.getElementById("pilot-spam-notice");
    const receiptEl = document.getElementById("pilot-receipt");
    if (!submitBtn || !statusEl) return;

    submitBtn.disabled = false;

    const setStatus = (type, message) => {
      statusEl.classList.remove("is-success", "is-error", "is-sending");
      if (type) statusEl.classList.add(type);
      statusEl.textContent = message;
      statusEl.hidden = false;
    };

    const renderReceipt = (items) => {
      if (!receiptEl) return;
      receiptEl.innerHTML = "";
      const title = document.createElement("div");
      title.className = "pk-receipt-title";
      title.textContent = i18nT("lead.receipt_title") || "Resumen de tu solicitud enviada";
      const list = document.createElement("div");
      list.className = "pk-receipt-list";
      items.forEach(([label, value]) => {
        if (!value) return;
        const row = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = label + ": ";
        row.appendChild(strong);
        row.appendChild(document.createTextNode(value));
        list.appendChild(row);
      });
      receiptEl.appendChild(title);
      receiptEl.appendChild(list);
      receiptEl.hidden = false;
    };

    leadForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!leadForm.reportValidity()) return;

      const fields = new FormData(leadForm);
      // Protección antispam silenciosa (honeypot)
      if (fields.get("botcheck")) {
        setStatus("is-success", i18nT("lead.success"));
        leadForm.reset();
        return;
      }

      const name = String(fields.get("name") || "").trim();
      const email = String(fields.get("email") || "").trim();
      const organization = String(fields.get("organization") || "").trim();
      const role = String(fields.get("role") || "").trim();
      const phone = String(fields.get("phone") || "").trim();
      const whatsapp = String(fields.get("whatsapp") || "No").trim();
      const comments = String(fields.get("comments") || "").trim();
      const phoneDigits = phone.replace(/[^\d]/g, "");
      const lang = document.documentElement.lang || "es";

      const defaultBtnLabel = i18nT("lead.submit") || submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = i18nT("lead.sending") || "Enviando solicitud…";
      if (spamNoticeEl) spamNoticeEl.hidden = true;
      if (receiptEl) receiptEl.hidden = true;
      setStatus("is-sending", i18nT("lead.sending") || "Enviando solicitud…");

      const messageLines = [
        `Solicitud de piloto institucional (30 días) recibida desde pk-bayes.com`,
        `------------------------------------------------------------`,
        `Nombre: ${name}`,
        `Correo institucional: ${email}`,
        `Hospital o institución: ${organization}`,
        `Rol profesional: ${role}`,
        `Número de contacto: ${phone}`,
        `¿Contactar por WhatsApp?: ${whatsapp}`,
      ];
      if (whatsapp === "Sí" && phoneDigits.length >= 8) {
        messageLines.push(`Enlace directo WhatsApp: https://wa.me/${phoneDigits}`);
      }
      if (comments) {
        messageLines.push(`Comentarios: ${comments}`);
      }
      messageLines.push(`Idioma del sitio: ${lang}`);

      const payload = {
        access_key: accessKey,
        subject: `PK-Bayes | Solicitud de piloto de 30 días — ${organization || name}`,
        from_name: "PK-Bayes Web (Piloto 30 días)",
        replyto: email,
        name,
        email,
        organization,
        role,
        phone,
        whatsapp,
        comments: comments || "(Sin comentarios)",
        language: lang,
        source_url: window.location.href,
        message: messageLines.join("\n"),
        botcheck: false,
      };

      try {
        let ok = false;
        if (appsScriptUrl) {
          // Solicitud CORS simple (text/plain) para evitar preflight OPTIONS en Google Apps Script
          const res = await fetch(appsScriptUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              name,
              email,
              organization,
              role,
              phone,
              whatsapp,
              comments,
              language: lang,
              source_url: window.location.href,
              botcheck: false,
            }),
          });
          const data = await res.json().catch(() => ({}));
          ok = Boolean(res.ok && data.success);
          if (!ok) throw new Error(data.message || "Error al enviar por Apps Script");
        } else {
          const res = await fetch(web3Endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          });
          const data = await res.json().catch(() => ({}));
          ok = Boolean(res.ok && data.success);
          if (!ok) throw new Error(data.message || "Error al enviar el formulario");
        }

        if (ok) {
          setStatus("is-success", i18nT("lead.success"));
          if (spamNoticeEl) {
            spamNoticeEl.textContent = i18nT("lead.spam_notice") || spamNoticeEl.textContent;
            spamNoticeEl.hidden = false;
          }
          renderReceipt([
            [i18nT("lead.name_ph") || "Nombre", name],
            [i18nT("lead.email_ph") || "Correo", email],
            [i18nT("lead.hospital_ph") || "Institución", organization],
            [i18nT("a11y.rol_profesional") || "Rol", role],
            [i18nT("lead.phone_ph") || "Teléfono", phone],
            [i18nT("lead.whatsapp_q") || "WhatsApp", whatsapp === "Sí" ? (i18nT("lead.yes") || "Sí") : (i18nT("lead.no") || "No")],
            [i18nT("lead.comments_label") || "Comentarios", comments],
          ]);
          leadForm.reset();
        }
      } catch (_err) {
        setStatus("is-error", i18nT("lead.error"));
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnLabel;
      }
    });
  }

  // Initialize Dossier Controllers
  initExample();
  initLab();
  initLearning();
  initFeatureSlider();
  initProductScreens();
  initModeSwitcher();
  initWorkbenchConsoles();
  initDrugAtlas();
  initPromoVideo();
  initLeadForm();
})();

