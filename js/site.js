(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".card[data-categories]");
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      const value = button.getAttribute("data-filter");
      filters.forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      cards.forEach(function (card) {
        const cats = card.getAttribute("data-categories").split(" ");
        const show = value === "all" || cats.indexOf(value) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  document.querySelectorAll("[data-reel]").forEach(function (slot) {
    const src = (slot.getAttribute("data-video-src") || "").trim();
    const frame = slot.querySelector(".reel-frame");
    if (!src || !frame) return;
    frame.innerHTML = "";
    const video = document.createElement("video");
    video.src = src;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", "Premade AI collection teaser");
    frame.appendChild(video);
  });

  const lightbox = document.querySelector(".lightbox");
  if (!lightbox) return;

  const image = lightbox.querySelector("img");
  const caption = lightbox.querySelector("[data-caption]");
  const closeBtn = lightbox.querySelector("[data-close]");
  const prevBtn = lightbox.querySelector("[data-prev]");
  const nextBtn = lightbox.querySelector("[data-next]");
  const triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  let index = 0;
  let lastFocus = null;

  function show(i) {
    if (!triggers.length) return;
    index = (i + triggers.length) % triggers.length;
    const trigger = triggers[index];
    const img = trigger.querySelector("img") || trigger;
    image.src = img.currentSrc || img.src;
    image.alt = img.alt || "";
    caption.textContent = trigger.getAttribute("data-caption") || img.alt || "";
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    image.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  triggers.forEach(function (trigger, i) {
    trigger.addEventListener("click", function () {
      open(i);
    });
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function () { show(index - 1); });
  nextBtn.addEventListener("click", function () { show(index + 1); });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
})();
