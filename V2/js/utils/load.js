export default async function insertAfterElementLoads(selector, htmlString) {
  const existingTarget = window.document.querySelector(selector);
  if (existingTarget) {
    existingTarget.insertAdjacentHTML("beforeend", htmlString);
    return;
  }

  const observer = new MutationObserver((mutations, obs) => {
    const target = document.querySelector(selector);
    if (target) {
      target.insertAdjacentHTML("beforeend", htmlString);
      obs.disconnect();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}
