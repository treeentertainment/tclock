(() => {
  function initNav() {
    if (document.querySelector(".app-nav")) return;

    document.body.insertAdjacentHTML(
      "afterbegin",
      `
        <button
          type="button"
          id="menuToggle"
          aria-label="메뉴 열기"
          aria-expanded="false"
          aria-controls="appNav"
        >☰</button>

        <nav id="appNav" class="app-nav" aria-label="메인 네비게이션">
          <div class="app-nav-left">
            <ul>
              <li class="menu-logo-row">
                <a href="./index.html">TCLOCK</a>
                <button type="button" id="menuCloseBtn" aria-label="메뉴 닫기">✕</button>
              </li>
              <li><a href="./index.html">시계</a></li>
              <li><a href="./timer.html">타이머</a></li>
              <li><a href="./alarm.html">알람</a></li>
              <li><a href="./stopwatch.html">스탑워치</a></li>
            </ul>
          </div>
          <div class="app-nav-right">
            <ul>
              <li>
                <a href="https://github.com/treeentertainment/tclock" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
                </a>
              </li>
            </ul>
          </div>
        </nav>
        `,
    );

    const toggleBtn = document.getElementById("menuToggle");
    const closeBtn = document.getElementById("menuCloseBtn");
    const topBarEl = document.getElementById("appNav");
    const mobileQuery = window.matchMedia("(max-width: 768px)");

    function setSidebarState(isOpen) {
      topBarEl.classList.toggle("open", isOpen);
      document.body.classList.toggle("sidebar-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    }

    function adjustDisplay() {
      if (mobileQuery.matches) {
        document.body.style.paddingTop = "0px";
      } else {
        document.body.style.paddingTop = `${topBarEl.offsetHeight}px`;
        if (topBarEl.classList.contains("open")) {
          setSidebarState(false);
        }
      }
    }

    requestAnimationFrame(adjustDisplay);
    mobileQuery.addEventListener("change", adjustDisplay);

    if (window.ResizeObserver) {
      const observer = new ResizeObserver(adjustDisplay);
      observer.observe(topBarEl);
    } else {
      window.addEventListener("resize", adjustDisplay);
    }

    toggleBtn.addEventListener("click", () => {
      const willOpen = !topBarEl.classList.contains("open");
      setSidebarState(willOpen);
    });

    closeBtn.addEventListener("click", () => setSidebarState(false));

    document.addEventListener("click", (e) => {
      if (
        mobileQuery.matches &&
        topBarEl.classList.contains("open") &&
        !topBarEl.contains(e.target) &&
        !toggleBtn.contains(e.target)
      ) {
        setSidebarState(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && topBarEl.classList.contains("open")) {
        setSidebarState(false);
        toggleBtn.focus();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNav, { once: true });
  } else {
    initNav();
  }
})();
