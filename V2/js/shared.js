const ScriptLoader = (() => {
  const cache = new Map();

  const normalizeUrl = (url) => new URL(url, document.baseURI).href;

  const waitForDOM = () => {
    if (document.readyState !== "loading") return Promise.resolve();
    return new Promise((resolve) => {
      document.addEventListener("DOMContentLoaded", resolve, { once: true });
    });
  };

  function load(src, { async = false, type = "" } = {}) {
    const url = normalizeUrl(src);
    if (cache.has(url)) return cache.get(url);

    const promise = waitForDOM().then(
      () =>
        new Promise((resolve, reject) => {
          if (document.querySelector(`script[src="${src}"]`)) {
            return resolve(url);
          }

          const script = document.createElement("script");
          script.src = url;
          script.async = async;
          if (type) script.type = type;

          script.onload = () => resolve(url);
          script.onerror = () => {
            cache.delete(url);
            reject(new Error(`Fail to load JS: ${url}`));
          };

          document.body.appendChild(script);
        }),
    );

    cache.set(url, promise);
    return promise;
  }

  async function loadAll(urls = [], options = {}) {
    const uniqueUrls = [...new Set(urls)];
    const results = await Promise.allSettled(
      uniqueUrls.map((url) => load(url, options)),
    );

    const failed = results
      .filter((r) => r.status === "rejected")
      .map((r) => r.reason.message);

    if (failed.length > 0) {
      console.error("Fail to load some JS files:", failed);
    }

    return { success: failed.length === 0, failed };
  }

  return { load, loadAll };
})();

$(document).foundation();

ScriptLoader.loadAll([
  "./js/shared/nav.js",
  "./js/shared/footer.js",
  "./js/shared/fullscreen.js",
  "./js/shared/zoom.js",
]);
