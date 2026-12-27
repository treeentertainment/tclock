(() => {
  function initFullscreen() {
    const isSupported =
      document.fullscreenEnabled || document.webkitFullscreenEnabled;
    const mainEl = document.getElementById("fullscreen-container");
    if (!isSupported || !mainEl) return;

    if (document.querySelector(".js-toggle-fullscreen-btn")) return;

    document.body.insertAdjacentHTML(
      "afterbegin",
      `
      <button
        type="button"
        class="js-toggle-fullscreen-btn toggle-fullscreen-btn"
        aria-label="Enter fullscreen mode"
        aria-pressed="false"
      >
        <svg
          class="toggle-fullscreen-svg"
          width="28"
          height="28"
          viewBox="-2 -2 28 28"
          aria-hidden="true"
        >
          <g class="icon-fullscreen-enter">
            <path d="M 2 9 v -7 h 7" />
            <path d="M 22 9 v -7 h -7" />
            <path d="M 22 15 v 7 h -7" />
            <path d="M 2 15 v 7 h 7" />
          </g>
          <g class="icon-fullscreen-leave">
            <path d="M 24 17 h -7 v 7" />
            <path d="M 0 17 h 7 v 7" />
            <path d="M 0 7 h 7 v -7" />
            <path d="M 24 7 h -7 v -7" />
          </g>
        </svg>
      </button>
      `,
    );

    const toggleBtn = document.querySelector(".js-toggle-fullscreen-btn");

    const getFullscreenElement = () =>
      document.fullscreenElement || document.webkitFullscreenElement;

    const handleFullscreenChange = () => {
      const isFullscreen = getFullscreenElement() === mainEl;
      toggleBtn.classList.toggle("on", isFullscreen);
      toggleBtn.setAttribute(
        "aria-label",
        isFullscreen ? "Exit fullscreen mode" : "Enter fullscreen mode",
      );
      toggleBtn.setAttribute("aria-pressed", String(isFullscreen));
    };

    toggleBtn.addEventListener("click", async () => {
      try {
        if (getFullscreenElement() === mainEl) {
          if (document.exitFullscreen) {
            await document.exitFullscreen();
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
          } else if (document.webkitCancelFullScreen) {
            document.webkitCancelFullScreen();
          }
        } else {
          if (mainEl.requestFullscreen) {
            await mainEl.requestFullscreen();
          } else if (mainEl.webkitRequestFullscreen) {
            mainEl.webkitRequestFullscreen();
          } else if (mainEl.webkitRequestFullScreen) {
            mainEl.webkitRequestFullScreen();
          }
        }
      } catch (err) {
        console.error("Fullscreen Error", err);
      }
    });

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFullscreen, {
      once: true,
    });
  } else {
    initFullscreen();
  }
})();
