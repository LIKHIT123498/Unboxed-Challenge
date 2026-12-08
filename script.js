(function () {
  "use strict";

  const SLIDE_INTERVAL_MS = 2000;

  /**
   * Formats and displays the current time in Europe/Paris timezone (24-hour HH:MM).
   */
  function updateParisClock() {
    const clockEl = document.getElementById("parisClock");
    if (!clockEl) return;

    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Paris",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    clockEl.textContent = `${formatter.format(now)} Paris`;
  }

  /**
   * Initializes the 5-image diagonal-reveal slideshow looping every 2000ms.
   */
  function initSlideshow() {
    const slides = Array.from(document.querySelectorAll("#slideshowFrame .slide-img"));
    if (slides.length === 0) return;

    let currentIndex = 0;

    function showSlide(nextIndex, previousIndex) {
      slides.forEach((slide) => {
        slide.classList.remove("is-active", "is-under");
      });

      if (typeof previousIndex === "number" && previousIndex !== nextIndex) {
        slides[previousIndex].classList.add("is-under");
      }

      const incoming = slides[nextIndex];
      // Force reflow so the diagonalReveal animation restarts cleanly even when looping.
      void incoming.offsetWidth;
      incoming.classList.add("is-active");
    }

    // Start immediately on page load with the first image revealing diagonally.
    showSlide(currentIndex, null);

    window.setInterval(() => {
      const prevIndex = currentIndex;
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex, prevIndex);
    }, SLIDE_INTERVAL_MS);
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateParisClock();
    window.setInterval(updateParisClock, 1000);
    initSlideshow();
  });
})();
