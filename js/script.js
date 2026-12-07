(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var navLinks = document.getElementById("nav-links");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navLinks.classList.toggle("open", open);
  }

  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) setMenu(false);
    });
  }

  /* ---------- Active section highlighting ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function updateActive() {
    var offset = 120;
    var current = sections[0];
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top - offset <= 0) current = s;
    });
    // At the bottom of the page, highlight the last section
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    links.forEach(function (a) {
      var on = current && a.getAttribute("href") === "#" + current.id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () { updateActive(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  updateActive();

  /* ---------- Missing-image placeholders ----------
     If a screenshot/figure file has not been added yet, show a labelled
     placeholder that names the exact file to supply. Once the file exists in
     assets/images/, the real image appears automatically. */
  function showPlaceholder(img) {
    if (img.dataset.failed) return;
    img.dataset.failed = "true";
    var name = img.getAttribute("data-placeholder") || "image";
    var box = document.createElement("div");
    box.className = "img-placeholder";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", "Image to be added: " + name);
    box.innerHTML = "<strong>Screenshot needed</strong><span>Add this file:</span><code>assets/images/" + name + "</code>";
    img.replaceWith(box);
  }
  document.querySelectorAll("img[data-placeholder]").forEach(function (img) {
    img.addEventListener("error", function () { showPlaceholder(img); });
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) showPlaceholder(img);
  });

  /* ---------- Dialogs ---------- */
  var lastTrigger = null;

  function openDialog(dlg, trigger) {
    if (!dlg) return;
    lastTrigger = trigger || null;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function closeDialog(dlg) {
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
  }
  function onClosed() {
    var anyOpen = document.querySelector("dialog[open]");
    if (!anyOpen) document.body.style.overflow = "";
    if (lastTrigger && !document.querySelector("dialog[open]")) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll("dialog").forEach(function (dlg) {
    dlg.addEventListener("close", onClosed);
    // Click on the backdrop closes the dialog
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) closeDialog(dlg);
    });
  });

  document.addEventListener("click", function (e) {
    var openBtn = e.target.closest("[data-open]");
    if (openBtn) {
      openDialog(document.getElementById(openBtn.getAttribute("data-open")), openBtn);
      return;
    }
    var closeBtn = e.target.closest("[data-close]");
    if (closeBtn) {
      var d = closeBtn.closest("dialog");
      if (d) closeDialog(d);
      return;
    }
    var lbBtn = e.target.closest("[data-lightbox]");
    if (lbBtn) {
      var img = lbBtn.querySelector("img");
      // Do not open the lightbox for a placeholder (no real image yet)
      if (!img) return;
      var lb = document.getElementById("lightbox");
      var lbImg = document.getElementById("lightbox-img");
      lbImg.src = lbBtn.getAttribute("data-full") || img.src;
      lbImg.alt = img.alt;
      openDialog(lb, lbBtn);
    }
  });
})();
