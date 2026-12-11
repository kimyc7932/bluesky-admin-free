/* BlueSky Admin — Core Interactive Engine (Bootstrap 5.3.3, Zero jQuery)
 * Author: BlueSkyWorks
 */
(function () {
  var THEME_KEY = "bsk_surface";
  var ACCENT_KEY = "bsk_accent";
  var COLLAPSE_KEY = "bsk_collapsed";
  var BOXED_KEY = "bsk_boxed";
  var RADIUS_KEY = "bsk_radius";

  var PAGES = [
    { title: "Executive SaaS Dashboard", cat: "Dashboards", url: "index.html", icon: "bi-grid-1x2" },
    { title: "E-Commerce Analytics", cat: "Dashboards", url: "dashboard-ecommerce.html", icon: "bi-bag-check" },
    { title: "CRM Sales Pipeline", cat: "Dashboards", url: "dashboard-crm.html", icon: "bi-funnel" },
    { title: "FinTech Treasury", cat: "Dashboards", url: "dashboard-finance.html", icon: "bi-bank" },
    { title: "Marketing & SEO ROAS", cat: "Dashboards", url: "dashboard-marketing.html", icon: "bi-megaphone" },
    { title: "Project & Sprint Ops", cat: "Dashboards", url: "dashboard-projects.html", icon: "bi-kanban" },
    { title: "Kanban Task Board", cat: "Apps", url: "app-kanban.html", icon: "bi-columns-gap" },
    { title: "Support Inbox", cat: "Apps", url: "app-inbox.html", icon: "bi-inbox" },
    { title: "Team Messenger Chat", cat: "Apps", url: "app-chat.html", icon: "bi-chat-dots" },
    { title: "Event Calendar", cat: "Apps", url: "app-calendar.html", icon: "bi-calendar3" },
    { title: "Invoice Builder", cat: "Apps", url: "app-invoices.html", icon: "bi-receipt" },
    { title: "User Directory & RBAC", cat: "Apps", url: "app-users.html", icon: "bi-people" },
    { title: "Cloud File Manager", cat: "Apps", url: "app-file-manager.html", icon: "bi-folder2-open" },
    { title: "UI Components Kit", cat: "UI & Forms", url: "ui-components.html", icon: "bi-layers" },
    { title: "Rich Text Editor & Dropzone", cat: "UI & Forms", url: "ui-editors.html", icon: "bi-file-earmark-richtext" },
    { title: "Toasts & SweetAlert Dialogs", cat: "UI & Forms", url: "ui-notifications.html", icon: "bi-bell" },
    { title: "Live KPI & Activity Widgets", cat: "UI & Forms", url: "ui-widgets.html", icon: "bi-grid" },
    { title: "Chart.js Gallery", cat: "UI & Forms", url: "ui-charts.html", icon: "bi-pie-chart" },
    { title: "DataTables + CSV Export", cat: "UI & Forms", url: "ui-tables.html", icon: "bi-table" },
    { title: "Multi-Step Form Wizard", cat: "UI & Forms", url: "ui-forms.html", icon: "bi-ui-checks" },
    { title: "Account Settings", cat: "Pages", url: "pages-settings.html", icon: "bi-sliders" },
    { title: "User Profile", cat: "Pages", url: "pages-profile.html", icon: "bi-person-badge" },
    { title: "Pricing & FAQ", cat: "Pages", url: "pages-pricing.html", icon: "bi-tags" },
    { title: "SaaS Marketing Landing", cat: "Frontend", url: "landing.html", icon: "bi-globe2" },
    { title: "Sign In", cat: "Auth", url: "auth-login.html", icon: "bi-box-arrow-in-right" },
    { title: "Create Account", cat: "Auth", url: "auth-register.html", icon: "bi-person-plus" },
    { title: "404 Not Found", cat: "Utility", url: "pages-404.html", icon: "bi-exclamation-triangle" }
  ];

  function applySurface(mode, persist) {
    var root = document.documentElement;
    root.classList.add("theme-switching");
    root.setAttribute("data-bs-surface", mode);
    root.setAttribute("data-bs-theme", (mode === "light" || mode === "warm" || mode === "ocean") ? "light" : "dark");
    if (persist) { try { localStorage.setItem(THEME_KEY, mode); } catch (e) {} }
    document.querySelectorAll("[data-set-surface]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-set-surface") === mode);
    });
    requestAnimationFrame(function () { root.classList.remove("theme-switching"); });
  }

  function applyAccent(acc, persist) {
    document.documentElement.setAttribute("data-bsk-accent", acc);
    if (persist) { try { localStorage.setItem(ACCENT_KEY, acc); } catch (e) {} }
    document.querySelectorAll("[data-set-accent]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-set-accent") === acc);
    });
  }

  function applyRadius(px, persist) {
    document.documentElement.style.setProperty("--bsk-radius", px + "px");
    var lbl = document.getElementById("custRadiusVal");
    if (lbl) lbl.textContent = px + "px";
    if (persist) { try { localStorage.setItem(RADIUS_KEY, String(px)); } catch (e) {} }
  }

  window.bsChartColors = function () {
    var s = getComputedStyle(document.documentElement);
    return {
      accent: s.getPropertyValue("--bsk-accent").trim() || "#0284c7",
      muted: s.getPropertyValue("--bsk-ink-muted").trim() || "#64748b",
      border: s.getPropertyValue("--bs-border-color").trim() || "#e2e8f0"
    };
  };

  document.addEventListener("DOMContentLoaded", function () {
    var savedMode = "light", savedAcc = "sky", savedBoxed = "0", savedRad = "14";
    try {
      savedMode = localStorage.getItem(THEME_KEY) || "light";
      savedAcc = localStorage.getItem(ACCENT_KEY) || "sky";
      savedBoxed = localStorage.getItem(BOXED_KEY) || "0";
      savedRad = localStorage.getItem(RADIUS_KEY) || "14";
    } catch (e) {}

    applySurface(savedMode, false);
    applyAccent(savedAcc, false);
    applyRadius(savedRad, false);
    if (savedBoxed === "1") document.body.classList.add("bsk-boxed");

    // Sidebar toggle (Desktop collapse / Mobile drawer)
    var sbBtn = document.getElementById("sidebarToggle");
    var backdrop = document.getElementById("bskBackdrop");
    if (sbBtn) {
      sbBtn.addEventListener("click", function () {
        if (window.innerWidth < 992) {
          document.body.classList.toggle("mobile-nav-open");
        } else {
          var collapsed = document.documentElement.classList.toggle("sidebar-collapsed");
          try { localStorage.setItem(COLLAPSE_KEY, collapsed ? "1" : "0"); } catch (e) {}
        }
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", function () { document.body.classList.remove("mobile-nav-open"); });
    }

    // Quick dark/light cycle button in topbar
    var quickDark = document.getElementById("quickThemeBtn");
    if (quickDark) {
      quickDark.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-bs-surface") || "light";
        applySurface((cur === "light" || cur === "warm") ? "midnight" : "light", true);
      });
    }

    // Customizer buttons
    document.querySelectorAll("[data-set-surface]").forEach(function (btn) {
      btn.addEventListener("click", function () { applySurface(btn.getAttribute("data-set-surface"), true); });
    });
    document.querySelectorAll("[data-set-accent]").forEach(function (btn) {
      btn.addEventListener("click", function () { applyAccent(btn.getAttribute("data-set-accent"), true); });
    });

    var radInput = document.getElementById("custRadius") || document.getElementById("radiusRange");
    if (radInput) {
      radInput.value = savedRad;
      radInput.addEventListener("input", function (e) { applyRadius(e.target.value, true); });
    }

    // Layout Mode (Vertical / Horizontal / Mini) & RTL/LTR Direction
    function applyLayout(mode, persist) {
      var r = document.documentElement;
      r.classList.toggle("layout-horizontal", mode === "horizontal");
      r.classList.toggle("sidebar-collapsed", mode === "mini");
      if (persist) { try { localStorage.setItem("bsk_layout", mode); } catch (e) {} }
      document.querySelectorAll("[data-set-layout]").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-set-layout") === mode);
      });
    }
    function applyDir(dir, persist) {
      document.documentElement.setAttribute("dir", dir);
      if (persist) { try { localStorage.setItem("bsk_dir", dir); } catch (e) {} }
      document.querySelectorAll("[data-set-dir]").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-set-dir") === dir);
      });
    }
    try {
      var savedLay = localStorage.getItem("bsk_layout"); if (savedLay) applyLayout(savedLay, false);
      var savedDir = localStorage.getItem("bsk_dir"); if (savedDir) applyDir(savedDir, false);
    } catch (e) {}
    document.querySelectorAll("[data-set-layout]").forEach(function (b) {
      b.addEventListener("click", function () { applyLayout(b.getAttribute("data-set-layout"), true); });
    });
    document.querySelectorAll("[data-set-dir]").forEach(function (b) {
      b.addEventListener("click", function () { applyDir(b.getAttribute("data-set-dir"), true); });
    });

    var boxedChk = document.getElementById("custBoxed");
    if (boxedChk) {
      boxedChk.checked = savedBoxed === "1";
      boxedChk.addEventListener("change", function (e) {
        document.body.classList.toggle("bsk-boxed", e.target.checked);
        try { localStorage.setItem(BOXED_KEY, e.target.checked ? "1" : "0"); } catch (err) {}
      });
    }

    var resetBtn = document.getElementById("custReset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        applySurface("light", true);
        applyAccent("sky", true);
        applyRadius("14", true);
        applyLayout("vertical", true);
        applyDir("ltr", true);
        document.body.classList.remove("bsk-boxed");
        if (radInput) radInput.value = "14";
        if (boxedChk) boxedChk.checked = false;
        try { localStorage.setItem(BOXED_KEY, "0"); localStorage.setItem(COLLAPSE_KEY, "0"); } catch (err) {}
      });
    }

    // Command Palette (Ctrl+K)
    var cmdInput = document.getElementById("cmdSearchInput");
    var cmdList = document.getElementById("cmdResults");
    var cmdModalEl = document.getElementById("cmdModal");
    function renderCmd(q) {
      if (!cmdList) return;
      var term = (q || "").trim().toLowerCase();
      var hits = PAGES.filter(function (p) {
        return !term || p.title.toLowerCase().indexOf(term) !== -1 || p.cat.toLowerCase().indexOf(term) !== -1;
      });
      cmdList.innerHTML = hits.map(function (p) {
        return '<a href="' + p.url + '" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center bg-transparent text-reset border-0 rounded-3 py-2">' +
          '<span><i class="bi ' + p.icon + ' me-2 text-primary"></i>' + p.title + '</span>' +
          '<span class="badge bg-subtle text-muted">' + p.cat + '</span>' +
        '</a>';
      }).join("") || '<div class="text-muted small p-3 text-center">No matching pages found.</div>';
    }
    if (cmdInput) {
      renderCmd("");
      cmdInput.addEventListener("input", function () { renderCmd(cmdInput.value); });
    }
    if (cmdModalEl) {
      cmdModalEl.addEventListener("shown.bs.modal", function () { if (cmdInput) { cmdInput.focus(); cmdInput.select(); } });
    }
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && cmdModalEl && window.bootstrap) {
        e.preventDefault();
        bootstrap.Modal.getOrCreateInstance(cmdModalEl).toggle();
      }
    });

    // Floating Buy License CTA Pill (easily configurable via BUY_URL)
    if (!document.getElementById("bskBuyPill")) {
      var pill = document.createElement("a");
      pill.id = "bskBuyPill";
      pill.href = "pages-pricing.html";
      pill.className = "btn btn-primary btn-sm rounded-pill shadow-lg d-inline-flex align-items-center gap-2";
      pill.style.cssText = "position:fixed;bottom:20px;right:22px;z-index:1035;padding:8px 16px;font-weight:700;";
      pill.innerHTML = '<i class="bi bi-bag-check-fill"></i><span>Buy License ($39)</span>';
      document.body.appendChild(pill);
    }
  });
})();


/* Universal Click-to-Inspect Detail Drawer (Makes every KPI card & table row interactive across all 132 pages) */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (!window.bootstrap) return;
    var modalEl = document.createElement("div");
    modalEl.className = "modal fade";
    modalEl.id = "bskDetailModal";
    modalEl.tabIndex = -1;
    modalEl.innerHTML =
      '<div class="modal-dialog modal-dialog-centered">' +
        '<div class="modal-content shadow-lg">' +
          '<div class="modal-header border-bottom">' +
            '<h6 class="modal-title fw-bold" id="bskDetTitle">Record Details</h6>' +
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
          '</div>' +
          '<div class="modal-body small" id="bskDetBody"></div>' +
          '<div class="modal-footer border-top py-2">' +
            '<button type="button" class="btn btn-sm btn-outline-secondary" id="bskDetCopy"><i class="bi bi-clipboard me-1"></i>Copy Summary</button>' +
            '<button type="button" class="btn btn-sm btn-outline-primary" id="bskDetCsv"><i class="bi bi-download me-1"></i>Export CSV</button>' +
            '<button type="button" class="btn btn-sm btn-primary" data-bs-dismiss="modal">Close</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modalEl);

    var curDetTitle = "Record";
    var curDetRows = [];

    document.getElementById("bskDetCopy").addEventListener("click", function () {
      var btn = this;
      var txt = curDetTitle + "\n" + curDetRows.map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(txt);
      btn.innerHTML = '<i class="bi bi-check-lg me-1"></i>Copied ✓';
      setTimeout(function () { btn.innerHTML = '<i class="bi bi-clipboard me-1"></i>Copy Summary'; }, 1500);
    });

    document.getElementById("bskDetCsv").addEventListener("click", function () {
      var csv = "Field,Value\n" + curDetRows.map(function (r) {
        return '"' + String(r[0]).replace(/"/g, '""') + '","' + String(r[1]).replace(/"/g, '""') + '"';
      }).join("\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
      a.download = (curDetTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "record") + ".csv";
      a.click();
    });

    function openDetail(title, rows) {
      curDetTitle = title;
      curDetRows = rows;
      document.getElementById("bskDetTitle").textContent = title;
      document.getElementById("bskDetBody").innerHTML =
        '<div class="d-flex flex-column gap-2">' +
        rows.map(function (r) {
          return '<div class="d-flex justify-content-between gap-3 py-2 border-bottom"><span class="text-muted">' + r[0] + '</span><strong class="text-end">' + r[1] + '</strong></div>';
        }).join("") +
        '</div>';
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }

    // 1. Make every table row without its own onclick clickable
    document.querySelectorAll("table tbody tr").forEach(function (tr) {
      if (tr.getAttribute("onclick") || tr.closest("#bdTableBody") || tr.closest("#invBody") || tr.closest("#usrBody")) return;
      tr.style.cursor = "pointer";
      tr.addEventListener("click", function (e) {
        if (e.target.closest("a, button, input, select")) return;
        var table = tr.closest("table");
        var headers = Array.from(table.querySelectorAll("thead th")).map(function (th) { return th.textContent.trim(); });
        var cells = Array.from(tr.querySelectorAll("td")).map(function (td) { return td.textContent.trim() || "—"; });
        var pairs = cells.map(function (val, i) { return [headers[i] || ("Field " + (i + 1)), val]; });
        openDetail(cells[0] || "Row Detail", pairs);
      });
    });

    // 2. Make KPI cards clickable for drill-down inspection
    document.querySelectorAll(".bsk-kpi-icon").forEach(function (ic) {
      var card = ic.closest(".card");
      if (!card) return;
      card.style.cursor = "pointer";
      card.title = "Click to inspect KPI breakdown";
      card.addEventListener("click", function () {
        var lbl = (card.querySelector(".text-muted") || {}).textContent || "Metric";
        var val = (card.querySelector(".h3, .h4") || {}).textContent || "—";
        var delta = (card.querySelector(".badge") || {}).textContent || "Live";
        openDetail(lbl.trim() + " — Breakdown", [
          ["Current Value", val.trim()],
          ["Trend / Period", delta.trim()],
          ["Data Source", "BlueSky Real-Time Telemetry"],
          ["Status", "Verified & Synced"]
        ]);
      });
    });
  });
})();
