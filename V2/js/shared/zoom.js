(() => {
  function initZoom() {
    const container = document.getElementById("zoom-container");
    if (!container || document.querySelector(".zoom-controller")) return;

    document.getElementById("footer-left").insertAdjacentHTML(
      "afterbegin",
      `
      <div class="zoom-controller text-center">
        <input
          type="range"
          id="zoomRange"
          min="50"
          max="500"
          value="100"
          step="1"
          aria-label="화면 확대/축소 조절"
        />
      </div>
      `,
    );

    const range = document.getElementById("zoomRange");

    function applyZoom(rawValue) {
      const numeric = parseInt(rawValue, 10);
      if (Number.isNaN(numeric)) return;

      const scale = numeric / 100;
      container.style.transform = `scale(${scale})`;
      document.documentElement.style.setProperty("--zoom-scale", String(scale));
    }

    applyZoom(range.value || 100);

    range.addEventListener("input", (event) => {
      applyZoom(event.target.value);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initZoom, { once: true });
  } else {
    initZoom();
  }
})();
