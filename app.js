(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const ICONS = {
    "shield-alert": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,
    "calendar-x": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><line x1="10" y1="14" x2="14" y2="18"></line><line x1="14" y1="14" x2="10" y2="18"></line></svg>`,
    "clock": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    "alert-triangle": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    "search": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    "message-circle": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("Số Zalo: " + cfg.brand.phoneDisplay);
    }
  }

  // Bind global brand links
  document.querySelectorAll("[data-bind-zalo]").forEach((a) => {
    a.setAttribute("href", cfg.brand.zaloUrl);
  });
  document.querySelectorAll("[data-bind-tel]").forEach((a) => {
    a.setAttribute("href", "tel:" + cfg.brand.phoneRaw);
  });
  document.querySelectorAll("[data-bind-tiktok]").forEach((a) => {
    a.setAttribute("href", cfg.brand.tiktokUrl);
  });
  const phoneEl = document.getElementById("heroPhoneDisplay");
  if (phoneEl) phoneEl.textContent = cfg.brand.phoneDisplay;

  document.querySelectorAll("[data-copy-phone]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(cfg.brand.phoneDisplay, "Đã sao chép số " + cfg.brand.phoneDisplay);
    });
  });

  // Render Service Cards
  function renderServiceCards(items, targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.innerHTML = items
      .map((item) => {
        const condHtml = item.conditions
          .map((c) => `<li><span class="check-dot"></span><span>${c}</span></li>`)
          .join("");
        return `
          <article class="service-card">
            <div class="service-top">
              <span class="service-cat">${item.category}</span>
              <span class="service-badge">${item.badge}</span>
            </div>
            <h4 class="service-title">${item.title}</h4>
            <p class="service-subtitle">${item.subtitle}</p>
            <div class="service-price">${item.price}</div>
            <p class="service-price-note">${item.note}</p>
            <ul class="service-conditions">${condHtml}</ul>
            <a class="btn btn-primary" href="${cfg.brand.zaloUrl}" target="_blank" rel="noopener noreferrer" data-service-msg="${encodeURIComponent(item.message)}">
              Nhắn Zalo tư vấn
            </a>
          </article>
        `;
      })
      .join("");

    target.querySelectorAll("[data-service-msg]").forEach((a) => {
      a.addEventListener("click", () => {
        const msg = decodeURIComponent(a.getAttribute("data-service-msg") || "");
        if (msg) {
          copyText(msg, "Đã copy nội dung — đang mở Zalo " + cfg.brand.phoneDisplay);
        }
      });
    });
  }

  renderServiceCards(cfg.servicesNew, "servicesNewGrid");
  renderServiceCards(cfg.servicesReissue, "servicesReissueGrid");

  // Render Interactive Diagnostic
  const diagOptionsEl = document.getElementById("diagOptions");
  const diagPanelEl = document.getElementById("diagPanel");
  let activeDiagId = cfg.diagnostics[0].id;

  function renderDiagPanel(item) {
    if (!diagPanelEl) return;
    const bulletsHtml = item.bullets
      .map((b) => `<li><span class="check-dot"></span><span>${b}</span></li>`)
      .join("");

    diagPanelEl.innerHTML = `
      <span class="diag-tag">${item.tag}</span>
      <h3 class="diag-result-title">${item.title}</h3>
      <p class="diag-result-summary">${item.summary}</p>
      <ul class="diag-bullets">${bulletsHtml}</ul>
      <div class="diag-actions">
        <a class="btn btn-primary" id="diagZaloBtn" href="${cfg.brand.zaloUrl}" target="_blank" rel="noopener noreferrer">
          ${item.ctaLabel}
        </a>
        <button type="button" class="btn btn-secondary" id="diagCopyMsgBtn">
          Copy nội dung nhắn
        </button>
      </div>
      <p class="diag-hint">Bấm nút sẽ tự sao chép sẵn tình trạng của bạn để dán nhanh vào Zalo <strong>${cfg.brand.phoneDisplay}</strong>.</p>
    `;

    const zaloBtn = document.getElementById("diagZaloBtn");
    const copyBtn = document.getElementById("diagCopyMsgBtn");
    if (zaloBtn) {
      zaloBtn.addEventListener("click", () => {
        copyText(item.zaloMessage, "Đã copy tình trạng — đang mở Zalo " + cfg.brand.phoneDisplay);
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(item.zaloMessage, "Đã sao chép nội dung để gửi Zalo");
      });
    }
  }

  function renderDiagOptions() {
    if (!diagOptionsEl) return;
    diagOptionsEl.innerHTML = cfg.diagnostics
      .map((item) => {
        const isActive = item.id === activeDiagId;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="diag-btn ${isActive ? "is-active" : ""}"
            data-diag-id="${item.id}"
          >
            <span class="diag-btn-top">
              ${ICONS[item.icon] || ICONS["message-circle"]}
              <span style="font-size:11px;opacity:0.75;">Chọn</span>
            </span>
            <span class="diag-btn-label">${item.shortLabel}</span>
          </button>
        `;
      })
      .join("");

    diagOptionsEl.querySelectorAll("[data-diag-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDiagId = btn.getAttribute("data-diag-id");
        const selected = cfg.diagnostics.find((d) => d.id === activeDiagId);
        renderDiagOptions();
        if (selected) renderDiagPanel(selected);
      });
    });
  }

  renderDiagOptions();
  renderDiagPanel(cfg.diagnostics[0]);

  // Render Steps
  const stepsGrid = document.getElementById("stepsGrid");
  if (stepsGrid) {
    stepsGrid.innerHTML = cfg.steps
      .map(
        (s) => `
        <article class="step-card">
          <div class="step-num">${s.num}</div>
          <h3 class="step-title">${s.title}</h3>
          <p class="step-desc">${s.desc}</p>
        </article>
      `
      )
      .join("");
  }

  // Render FAQ Accordion
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = cfg.faqs
      .map(
        (f, idx) => `
        <div class="faq-item ${idx === 0 ? "is-open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
            <span>${f.q}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </button>
          <div class="faq-content">
            <div class="faq-content-inner">
              <p>${f.a}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    faqList.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        if (!item) return;
        const willOpen = !item.classList.contains("is-open");
        faqList.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("is-open");
          const t = other.querySelector(".faq-trigger");
          if (t) t.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
