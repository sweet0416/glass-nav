const ICONS = {
  portainer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="4"/></svg>`,
  nginx: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16v12H4z"/><path d="M8 10h8M8 14h5"/></svg>`,
  grafana: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 12l5-5"/></svg>`,
  prometheus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18l8-14 8 14"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 18h11a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6-1.5A4 4 0 0 0 7 18z"/></svg>`,
  media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="8,6 20,12 8,18"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 1 1 8 0v3"/></svg>`,
  docker: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 11h2v2h-2v-2zm-2 0h2v2h-2v-2zm-2 0h2v2H9v-2zm-2 0h2v2H7v-2zm8 0h2v2h-2v-2zm-2 4h2v2h-2v-2zm-2 0h2v2h-2v-2zm-2 0h2v2H9v-2zM5 9.5c-.3 1.2.2 2.4 1 3.2l.1.1h11.2c1.1 0 2-.9 2-2V8.5H5v1z"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7h14v10H5z"/><path d="M8 11l3 2-3 2"/></svg>`,
  default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="4"/></svg>`,
};

function icon(name) {
  return ICONS[name] ?? ICONS.default;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function loadConfig() {
  const res = await fetch("./services.json");
  if (!res.ok) throw new Error("无法加载 services.json");
  return res.json();
}

function updateClock() {
  const el = document.getElementById("clock");
  const now = new Date();
  el.textContent = now.toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function initLightSpot() {
  const spot = document.getElementById("lightSpot");
  let x = window.innerWidth * 0.5;
  let y = window.innerHeight * 0.35;

  const move = (clientX, clientY) => {
    x = clientX;
    y = clientY;
    spot.style.left = `${x}px`;
    spot.style.top = `${y}px`;
  };

  window.addEventListener("pointermove", (e) => move(e.clientX, e.clientY));
  move(x, y);
}

function initCardShine() {
  document.addEventListener(
    "pointermove",
    (e) => {
      const card = e.target.closest(".service-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${mx}%`);
      card.style.setProperty("--my", `${my}%`);
    },
    { passive: true }
  );
}

function renderShortcuts(shortcuts = []) {
  const row = document.getElementById("shortcutsRow");
  row.innerHTML = shortcuts
    .map(
      (s) => `
    <a class="shortcut-tile" href="${escapeHtml(s.url)}" ${
        s.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""
      }>
      <div class="icon-wrap">${icon(s.icon)}</div>
      <span>${escapeHtml(s.name)}</span>
    </a>`
    )
    .join("");
}

function renderGroups(groups = []) {
  const container = document.getElementById("groupsContainer");
  container.innerHTML = groups
    .map((group, gi) => {
      const cards = group.services
        .map((svc, si) => {
          const wide = gi === 0 && si === 0 ? " wide" : "";
          const accent = svc.accent ? `${svc.accent}33` : "rgba(255,255,255,0.12)";
          return `
        <a
          class="service-card${wide}"
          href="${escapeHtml(svc.url)}"
          target="_blank"
          rel="noopener noreferrer"
          data-service-id="${escapeHtml(svc.id)}"
          style="--card-accent: ${accent}"
        >
          <div class="card-top">
            <div class="card-icon" style="color: ${escapeHtml(svc.accent || "#fff")}">
              ${icon(svc.icon)}
            </div>
            <span class="card-status" data-status-for="${escapeHtml(svc.id)}" title="检测中"></span>
          </div>
          <div class="card-body">
            <h3>${escapeHtml(svc.name)}</h3>
            <p>${escapeHtml(svc.description || "")}</p>
          </div>
        </a>`;
        })
        .join("");

      return `
      <section>
        <h2 class="group-header">${escapeHtml(group.name)}</h2>
        <div class="card-grid">${cards}</div>
      </section>`;
    })
    .join("");
}

async function probeService(url, timeoutMs = 3500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    await fetch(url, {
      mode: "no-cors",
      signal: controller.signal,
      cache: "no-store",
    });
    return "online";
  } catch {
    return "unknown";
  } finally {
    clearTimeout(timer);
  }
}

async function checkAllServices(groups) {
  const pill = document.getElementById("statusPill");
  const statusText = document.getElementById("statusText");
  pill.classList.add("checking");
  statusText.textContent = "检测中";

  const services = groups.flatMap((g) => g.services);
  let online = 0;

  await Promise.all(
    services.map(async (svc) => {
      const dot = document.querySelector(`[data-status-for="${svc.id}"]`);
      if (!dot) return;
      const state = await probeService(svc.url);
      dot.classList.remove("online", "offline");
      if (state === "online") {
        dot.classList.add("online");
        dot.title = "可能在线";
        online += 1;
      } else {
        dot.title = "无法确认（浏览器跨域限制）";
        dot.classList.add("offline");
      }
    })
  );

  pill.classList.remove("checking");
  statusText.textContent =
    online > 0 ? `${online}/${services.length} 可访问` : "点击卡片打开服务";
}

async function main() {
  initLightSpot();
  initCardShine();
  updateClock();
  setInterval(updateClock, 1000);

  try {
    const config = await loadConfig();
    document.getElementById("pageTitle").textContent = config.title || "控制中心";
    document.getElementById("pageSubtitle").textContent =
      config.subtitle || "Docker 服务导航";
    document.title = `${config.title || "控制中心"} · Docker`;

    renderShortcuts(config.shortcuts);
    renderGroups(config.groups);
    checkAllServices(config.groups);
  } catch (err) {
    document.getElementById("groupsContainer").innerHTML = `
      <section class="glass-panel" style="padding:24px;text-align:center">
        <p style="color:var(--text-muted)">加载失败：${escapeHtml(err.message)}</p>
        <p style="margin-top:8px;font-size:0.8rem;color:var(--text-muted)">
          请通过本地服务器打开（如 <code>npx serve .</code>）
        </p>
      </section>`;
  }
}

main();
