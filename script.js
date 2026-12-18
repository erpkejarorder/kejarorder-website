/* =========================================================
   KejarOrder — interaksi website
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Nav: status scroll + menu mobile ---------- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");

  function onScroll() {
    if (window.scrollY > 12) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Animasi angka statistik ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var duration = 1400;
    var start = null;

    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      var val = target * eased;
      el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val)) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = (decimals ? target.toFixed(decimals) : target) + suffix;
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) {
      var t = parseFloat(el.getAttribute("data-count")) || 0;
      el.textContent = t + (el.getAttribute("data-suffix") || "");
    });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;

    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");

      // tutup item lain
      faqItems.forEach(function (other) {
        if (other !== item && other.classList.contains("open")) {
          other.classList.remove("open");
          other.querySelector(".faq-a").style.maxHeight = null;
          other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        }
      });

      if (isOpen) {
        item.classList.remove("open");
        panel.style.maxHeight = null;
        btn.setAttribute("aria-expanded", "false");
      } else {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  window.addEventListener("resize", function () {
    var open = document.querySelector(".faq-item.open .faq-a");
    if (open) open.style.maxHeight = open.scrollHeight + "px";
  });

  /* ---------- Preview zoom gambar aplikasi ---------- */
  var dialog = document.getElementById("imagePreview");
  if (dialog && typeof dialog.showModal === "function") {
    var dImg = document.getElementById("imagePreviewImage");
    var dTitle = document.getElementById("imagePreviewTitle");
    var dDesc = document.getElementById("imagePreviewDescription");
    var dZoom = document.getElementById("imagePreviewZoom");
    var dClose = document.getElementById("imagePreviewClose");
    var dMedia = document.getElementById("imagePreviewMedia");
    var zoomLabel = dZoom ? dZoom.querySelector("span") : null;

    document.querySelectorAll("[data-preview]").forEach(function (el) {
      el.addEventListener("click", function () {
        var src = el.getAttribute("data-preview");
        var title = el.getAttribute("data-title") || "Tampilan Aplikasi";
        var desc = el.getAttribute("data-description") || "";

        dImg.src = src;
        dImg.alt = title;
        dTitle.textContent = title;
        dDesc.textContent = desc;
        dDesc.style.display = desc ? "" : "none";

        dialog.classList.remove("zoomed");
        if (dZoom) dZoom.setAttribute("aria-pressed", "false");
        if (zoomLabel) zoomLabel.textContent = "Perbesar";
        dMedia.scrollTop = 0;
        dMedia.scrollLeft = 0;

        dialog.showModal();
      });
    });

    if (dClose) dClose.addEventListener("click", function () { dialog.close(); });

    if (dZoom) {
      dZoom.addEventListener("click", function () {
        var on = dialog.classList.toggle("zoomed");
        dZoom.setAttribute("aria-pressed", on ? "true" : "false");
        if (zoomLabel) zoomLabel.textContent = on ? "Perkecil" : "Perbesar";
      });
    }

    // klik area backdrop (elemen dialog itu sendiri) untuk menutup
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ---------- Tahun di footer ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
