(function () {
  "use strict";

  const AUTOPLAY_MS = 5000;
  const SWIPE_MIN_PX = 50;

  function initSlider(root) {
    const slides = Array.from(root.querySelectorAll(".slide"));
    const btnPrev = root.querySelector(".slider__btn--prev");
    const btnNext = root.querySelector(".slider__btn--next");
    const dotsBox = root.querySelector(".slider__dots");

    if (slides.length === 0 || !dotsBox) {
      console.warn("Slider: estructura HTML incompleta.");
      return;
    }

    let current = Math.max(slides.findIndex((s) => s.classList.contains("is-active")), 0);
    let timer = null;

    const dots = slides.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slider__dot";
      dot.setAttribute("aria-label", `Ir al slide ${i + 1}`);
      dot.addEventListener("click", () => {
        goTo(i);
        restartAutoplay();
      });
      dotsBox.appendChild(dot);
      return dot;
    });

    slides.forEach((slide) => {
      const img = slide.querySelector("img");
      if (img) {
        img.addEventListener("error", () => {
          console.error("Slider: no se pudo cargar la imagen", img.src);
          slide.classList.add("slide--no-img");
          img.style.display = "none";
        });
      }
    });

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const active = i === current;
        s.classList.toggle("is-active", active);
        s.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
    }

    const next = () => goTo(current + 1);
    const prev = () => goTo(current - 1);

    function startAutoplay() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      stopAutoplay();
      timer = setInterval(next, AUTOPLAY_MS);
    }

    function stopAutoplay() {
      clearInterval(timer);
      timer = null;
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    if (btnPrev) btnPrev.addEventListener("click", () => { prev(); restartAutoplay(); });
    if (btnNext) btnNext.addEventListener("click", () => { next(); restartAutoplay(); });

    root.addEventListener("mouseenter", stopAutoplay);
    root.addEventListener("mouseleave", startAutoplay);
    root.addEventListener("focusin", stopAutoplay);
    root.addEventListener("focusout", startAutoplay);

    root.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { prev(); restartAutoplay(); }
      if (e.key === "ArrowRight") { next(); restartAutoplay(); }
    });

    let touchStartX = 0;
    root.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    root.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) < SWIPE_MIN_PX) return;
      if (diff < 0) { next(); } else { prev(); }
      restartAutoplay();
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { stopAutoplay(); } else { startAutoplay(); }
    });

    goTo(current);
    startAutoplay();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const root = document.querySelector(".slider");
    if (root) initSlider(root);
  });
})();
