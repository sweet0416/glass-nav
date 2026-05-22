/**
 * Sun-Panel v1.8 · 鼠标光斑 + 动态光球
 * 必须挂到 .sun-main / .cover 上，挂 body 会被壁纸层挡住
 */
(function () {
  const ROOT_ID = "ios-glass-fx-root";

  function mount() {
    if (document.getElementById(ROOT_ID)) return true;

    const sunMain = document.querySelector(".sun-main");
    const cover = sunMain?.querySelector(".cover");
    const mountEl = cover || sunMain || document.getElementById("app") || document.body;
    if (!sunMain && !document.getElementById("app")?.children.length) return false;

    const root = document.createElement("div");
    root.id = ROOT_ID;
    root.setAttribute("aria-hidden", "true");
    root.innerHTML =
      '<div class="ios-glass-orbs"><span></span><span></span><span></span></div>' +
      '<div class="ios-glass-light"></div>';

    mountEl.appendChild(root);

    const light = root.querySelector(".ios-glass-light");
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;

    const setPos = (x, y) => {
      light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
      },
      { passive: true }
    );

    const tick = () => {
      currentX += (targetX - currentX) * 0.55;
      currentY += (targetY - currentY) * 0.55;
      setPos(currentX, currentY);
      requestAnimationFrame(tick);
    };
    setPos(currentX, currentY);
    requestAnimationFrame(tick);
    return true;
  }

  if (mount()) return;

  const observer = new MutationObserver(() => {
    if (mount()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  window.addEventListener("load", () => {
    mount();
    setTimeout(mount, 500);
    setTimeout(mount, 1500);
  });
})();
