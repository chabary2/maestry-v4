/* ==========================================================================
   MAESTRY — Interactive Controller
   ========================================================================== */

const MAESTRY_CONFIG = {
  // Canal direto do botão principal em #contato (troque para https://wa.me/55... quando quiser)
  contactUrl: "https://wa.me/message/OZXZIMUKRYESB1"
};

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Sticky header */
  const header = document.getElementById("header");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Direct contact link */
  if (MAESTRY_CONFIG.contactUrl) {
    document.querySelectorAll("[data-contact-link]").forEach((el) => {
      el.href = MAESTRY_CONFIG.contactUrl;
    });
  }

  /* Scroll reveal */
  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* Number count-up (90) */
  const counter = document.querySelector("[data-count]");
  if (counter && "IntersectionObserver" in window && !reduced) {
    const target = Number(counter.dataset.count) || 90;
    const co = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        co.disconnect();
        const start = performance.now();
        const dur = 1100;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          counter.textContent = String(Math.round(target * eased)).padStart(2, "0");
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    co.observe(counter);
  }

  /* Scroll-linked progress rail on 01/02/03 */
  const progressBox = document.querySelector("[data-progress]");
  if (progressBox && !reduced) {
    const updateRail = () => {
      const r = progressBox.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / Math.max(1, r.height * 0.9)));
      progressBox.style.setProperty("--p", p.toFixed(3));
    };
    window.addEventListener("scroll", updateRail, { passive: true });
    window.addEventListener("resize", updateRail);
    updateRail();
  }

  /* Cursor spotlight on interactive surfaces */
  if (window.matchMedia("(pointer: fine)").matches && !reduced) {
    document.querySelectorAll(".spot").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* FAQ accordion */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const open = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const b = other.querySelector(".faq-trigger");
        const p = other.querySelector(".faq-panel");
        if (b) b.setAttribute("aria-expanded", "false");
        if (p) p.style.maxHeight = null;
      });
      if (!open) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
});
