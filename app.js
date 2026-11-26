const OWNER = "HectorZaGa";
const CACHE_PREFIX = "nb_gh_releases_v1_";
const CACHE_TTL_MS = 5 * 60 * 1000;

const PRODUCTS = [
  {
    id: "sync",
    title: "NFC Bridge Sync",
    repo: "nfc-bridge-windows",
    platform: "windows",
    prefixes: ["nfc-bridge-sync-"],
    extensions: [".exe", ".zip"],
    excludeTokens: [".sha256"],
    kind: "windows_app",
  },
  {
    id: "tools",
    title: "NFC Bridge Tools",
    repo: "nfc-bridge-windows",
    platform: "windows",
    prefixes: ["nfc-bridge-tools-"],
    extensions: [".exe", ".zip"],
    excludeTokens: [".sha256", ".apk"],
    kind: "windows_app",
  },
  {
    id: "driver",
    title: "NFC Bridge Driver",
    repo: "nfc-bridge-driver",
    platform: "windows",
    prefixes: ["nfc-bridge-driver-"],
    extensions: [".exe", ".zip"],
    excludeTokens: [".sha256"],
    kind: "windows_driver",
  },
  {
    id: "android-lite",
    title: "NFC Bridge Lite",
    repo: "nfc-bridge-android",
    platform: "android",
    prefixes: ["nfc-bridge-lite-"],
    extensions: [".apk"],
    excludeTokens: ["unaligned"],
    kind: "android_apk",
  },
  {
    id: "android-tools",
    title: "NFC Bridge Tools (Android)",
    repo: "nfc-bridge-android",
    platform: "android",
    prefixes: ["nfc-bridge-tools-"],
    extensions: [".apk"],
    excludeTokens: ["unaligned"],
    kind: "android_apk",
  },
];

const I18N = {
  es: {
    skip_to_content: "Saltar al contenido principal",
    nav_primary_aria: "Navegación principal",
    nav_repos_aria: "Repositorios en GitHub",
    nav_windows: "Windows",
    nav_android: "Android",
    toggle_prerelease: "Incluir pre-releases",
    hero_title: "Descarga directa de NFC Bridge",
    hero_subtitle:
      "Usa tu smartphone como lector NFC para tu PC mediante USB, Wi-Fi, Bluetooth o Relay. Siempre enlazado directamente a la última release publicada en GitHub.",
    detect_loading: "Detectando tu sistema...",
    detect_windows: "Windows ({arch}) detectado — descarga recomendada lista",
    detect_windows_pending: "Windows ({arch}) detectado — aún sin releases publicadas",
    detect_android: "Android detectado — APK lista para descargar",
    detect_android_pending: "Android detectado — aún sin releases publicadas",
    detect_other: "Mostrando todas las plataformas (Windows y Android)",
    hero_cta_loading: "Consultando releases...",
    hero_cta_win: "Descargar NFC Bridge Sync",
    hero_cta_android: "Descargar NFC Bridge Lite",
    hero_cta_fallback: "Explorar descargas",
    btn_refresh: "Actualizar lista",
    section_windows_title: "Windows Desktop y Driver",
    section_windows_desc:
      "El cliente de escritorio requiere NFC Bridge Driver instalado en Windows para exponer el lector PC/SC virtual.",
    section_android_title: "Android (APK)",
    section_android_desc:
      "Elige la edición ligera solo puente o la edición Tools con utilidades NFC integradas en el teléfono.",
    desc_sync:
      "Cliente principal para bandeja del sistema en Windows. Gestiona perfiles, códigos QR y conexiones USB, TCP, Bluetooth, Wi-Fi Direct o Relay.",
    desc_tools:
      "Edición Tools para Windows con identidad dedicada para diagnóstico y utilidades avanzadas de tarjetas NFC junto al puente PC/SC.",
    desc_driver:
      "Servicio de transporte y emulación PC/SC obligatorio en Windows. También se puede instalar o actualizar automáticamente desde Sync o Tools.",
    desc_android_lite:
      "Aplicación Android minimalista enfocada en compartir el chip NFC del móvil con Windows a través de USB, red local, Bluetooth o Relay.",
    desc_android_tools:
      "Incluye el puente hacia PC además de herramientas de inspección, lectura de etiquetas y utilidades avanzadas NFC directamente en Android.",
    label_variant: "Archivo / arquitectura",
    label_apk_variant: "Variante APK",
    option_loading: "Consultando GitHub...",
    option_no_releases: "Sin releases publicadas aún",
    option_repo_unavailable: "Repositorio aún no público o sin releases",
    option_rate_limit: "Límite de API de GitHub alcanzado — abre GitHub Releases",
    btn_download: "Descargar",
    btn_download_apk: "Descargar APK",
    btn_view_releases: "Ver en GitHub",
    btn_files: "Archivos y SHA-256",
    btn_close: "Cerrar",
    btn_open_github: "Ver en GitHub Releases",
    table_caption: "Lista de archivos disponibles y sumas SHA-256",
    col_file: "Archivo",
    col_size: "Tamaño",
    col_sha: "SHA-256",
    col_action: "Descarga",
    dialog_notes: "Notas de la versión",
    dialog_no_notes: "Esta release no incluye notas adicionales.",
    badge_no_releases: "Sin releases",
    badge_unavailable: "Pendiente",
    badge_prerelease: "Pre-release",
    copy_sha: "Copiar",
    copied_sha: "Copiado",
    no_sha: "Ver SHA256SUMS.txt",
    footer_note:
      "Los enlaces apuntan directamente a los ejecutables y APKs alojados en GitHub Releases.",
    status_updated: "Lista de releases actualizada.",
    tag_universal: "Instalador Universal (x64/x86/ARM64)",
    tag_apk_universal: "APK Universal (todas las ABIs)",
    tag_portable: "Portable ZIP",
  },
  en: {
    skip_to_content: "Skip to main content",
    nav_primary_aria: "Primary navigation",
    nav_repos_aria: "GitHub repositories",
    nav_windows: "Windows",
    nav_android: "Android",
    toggle_prerelease: "Include pre-releases",
    hero_title: "Direct NFC Bridge Downloads",
    hero_subtitle:
      "Use your smartphone as an NFC reader for your PC over USB, Wi-Fi, Bluetooth, or Relay. Always linked directly to the latest GitHub Release.",
    detect_loading: "Detecting your system...",
    detect_windows: "Windows ({arch}) detected — recommended download ready",
    detect_windows_pending: "Windows ({arch}) detected — no releases published yet",
    detect_android: "Android detected — APK ready to download",
    detect_android_pending: "Android detected — no releases published yet",
    detect_other: "Showing all platforms (Windows & Android)",
    hero_cta_loading: "Checking releases...",
    hero_cta_win: "Download NFC Bridge Sync",
    hero_cta_android: "Download NFC Bridge Lite",
    hero_cta_fallback: "Browse downloads",
    btn_refresh: "Refresh list",
    section_windows_title: "Windows Desktop & Driver",
    section_windows_desc:
      "The desktop client requires NFC Bridge Driver installed on Windows to expose the virtual PC/SC reader.",
    section_android_title: "Android (APK)",
    section_android_desc:
      "Choose the lightweight bridge-only app or Tools with built-in NFC utilities on your phone.",
    desc_sync:
      "Main Windows system-tray client. Manages saved phone profiles, pairing QR codes, and USB, TCP, Bluetooth, Wi-Fi Direct, or Relay links.",
    desc_tools:
      "Dedicated Tools edition for Windows with advanced NFC diagnostics and utilities alongside the PC/SC bridge.",
    desc_driver:
      "Required Windows transport and PC/SC emulation service. Can also be installed or updated automatically from Sync or Tools.",
    desc_android_lite:
      "Lightweight Android app focused on sharing your phone's NFC reader with Windows over USB, local network, Bluetooth, or Relay.",
    desc_android_tools:
      "Includes the PC bridge plus tag inspection, reading tools, and advanced NFC utilities directly on Android.",
    label_variant: "Package / architecture",
    label_apk_variant: "APK variant",
    option_loading: "Querying GitHub...",
    option_no_releases: "No releases published yet",
    option_repo_unavailable: "Repository private or no releases yet",
    option_rate_limit: "GitHub API rate limit reached — open GitHub Releases",
    btn_download: "Download",
    btn_download_apk: "Download APK",
    btn_view_releases: "View on GitHub",
    btn_files: "Files & SHA-256",
    btn_close: "Close",
    btn_open_github: "View on GitHub Releases",
    table_caption: "Available release files and SHA-256 checksums",
    col_file: "File",
    col_size: "Size",
    col_sha: "SHA-256",
    col_action: "Download",
    dialog_notes: "Release notes",
    dialog_no_notes: "No release notes provided for this version.",
    badge_no_releases: "No releases",
    badge_unavailable: "Pending",
    badge_prerelease: "Pre-release",
    copy_sha: "Copy",
    copied_sha: "Copied",
    no_sha: "See SHA256SUMS.txt",
    footer_note:
      "Links point directly to installers, binaries, and APKs hosted on GitHub Releases.",
    status_updated: "Release list updated.",
    tag_universal: "Universal Installer (x64/x86/ARM64)",
    tag_apk_universal: "Universal APK (all ABIs)",
    tag_portable: "Portable ZIP",
  },
};

const state = {
  lang: (navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en",
  includePrereleases: false,
  clientEnv: { os: "other", arch: "x64" },
  repoCache: new Map(),
  shaCache: new Map(),
  resolvedProducts: new Map(),
};

function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.en;
  let text = dict[key] || I18N.en[key] || key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replace(`{${k}}`, v);
  }
  return text;
}

function announce(message) {
  const el = document.getElementById("live-status");
  if (el) {
    el.textContent = message;
  }
}

async function detectClientEnvironment() {
  const ua = (navigator.userAgent || "").toLowerCase();
  let os = "other";
  let arch = "x64";

  if (ua.includes("android")) {
    os = "android";
  } else if (ua.includes("windows")) {
    os = "windows";
  }

  if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === "function") {
    try {
      const high = await navigator.userAgentData.getHighEntropyValues(["architecture", "bitness", "platform"]);
      if ((high.platform || "").toLowerCase() === "android") os = "android";
      if ((high.platform || "").toLowerCase() === "windows") os = "windows";
      if ((high.architecture || "").toLowerCase() === "arm") arch = "arm64";
      else if (high.bitness === "32") arch = "x86";
      else arch = "x64";
    } catch {
      // Fallback to UA string parsing below
    }
  } else if (ua.includes("arm64") || ua.includes("aarch64") || ua.includes("woa")) {
    arch = "arm64";
  } else if (ua.includes("win32") && !ua.includes("wow64") && !ua.includes("win64")) {
    arch = "x86";
  }

  state.clientEnv = { os, arch };
}

function compareSemver(a, b) {
  const pa = a.split(".").map((n) => Number.parseInt(n, 10) || 0);
  const pb = b.split(".").map((n) => Number.parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length, 3); i += 1) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (va !== vb) return va - vb;
  }
  return 0;
}

function extractVersion(assetName, tagName) {
  for (const source of [assetName, tagName]) {
    const m = source.match(/(\d+\.\d+\.\d+)/);
    if (m) return m[1];
  }
  return tagName.replace(/^v/i, "");
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const units = ["B", "KB", "MB", "GB"];
  let idx = 0;
  let val = bytes;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx += 1;
  }
  return `${val >= 100 || idx === 0 ? Math.round(val) : val.toFixed(1)} ${units[idx]}`;
}

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(state.lang === "es" ? "es" : "en", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

function scoreAsset(assetName, product, clientArch) {
  const lower = assetName.toLowerCase();
  if (product.kind === "android_apk") {
    const isDebug = lower.includes("-debug");
    const isAbiSplit =
      lower.includes("arm64-v8a") ||
      lower.includes("armeabi-v7a") ||
      lower.includes("x86_64");
    let score = isDebug ? 10 : 100;
    if (!isAbiSplit) score += 50;
    else if (lower.includes("arm64-v8a")) score += 30;
    else if (lower.includes("armeabi-v7a")) score += 20;
    return score;
  }

  let score = 0;
  const isSetup = lower.includes("setup") || lower.includes("installer");
  const isUniversal = lower.endsWith("-windows-setup.exe") || lower.includes("universal");
  const isPortableZip = lower.includes("portable") && lower.endsWith(".zip");
  const isPortableExe = lower.includes("portable") && lower.endsWith(".exe");

  if (isSetup && lower.includes(`-${clientArch}-`)) score = 120;
  else if (isUniversal) score = 110;
  else if (isSetup && lower.includes("-x64-")) score = 95;
  else if (isSetup) score = 85;
  else if (isPortableZip) score = 60;
  else if (isPortableExe) score = 50;
  else if (lower.includes(`-${clientArch}.exe`)) score = 45;
  else if (lower.endsWith(".exe")) score = 30;
  return score;
}

function formatVariantLabel(assetName, product) {
  const lower = assetName.toLowerCase();
  const sizePart = "";
  if (product.kind === "android_apk") {
    if (!lower.includes("arm64-v8a") && !lower.includes("armeabi-v7a") && !lower.includes("x86_64") && !lower.includes("debug")) {
      return `${t("tag_apk_universal")} — ${assetName}${sizePart}`;
    }
    return assetName;
  }
  if (lower.endsWith("-windows-setup.exe")) {
    return `${t("tag_universal")} — ${assetName}`;
  }
  if (lower.includes("portable") && lower.endsWith(".zip")) {
    return `${t("tag_portable")} — ${assetName}`;
  }
  return assetName;
}

async function fetchRepoReleases(repo, forceRefresh = false) {
  if (!forceRefresh && state.repoCache.has(repo)) {
    return state.repoCache.get(repo);
  }

  const cacheKey = `${CACHE_PREFIX}${repo}`;
  if (!forceRefresh) {
    try {
      const raw = sessionStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Date.now() - parsed.ts < CACHE_TTL_MS) {
          state.repoCache.set(repo, parsed.result);
          return parsed.result;
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  const url = `https://api.github.com/repos/${OWNER}/${repo}/releases?per_page=15`;
  try {
    const resp = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
    });
    let result;
    if (resp.status === 404) {
      result = { status: "unavailable", releases: [] };
    } else if (resp.status === 403 || resp.status === 429) {
      result = { status: "rate_limited", releases: [] };
    } else if (!resp.ok) {
      result = { status: "error", releases: [] };
    } else {
      const data = await resp.json();
      result = { status: "ok", releases: Array.isArray(data) ? data : [] };
    }

    state.repoCache.set(repo, result);
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), result }));
    } catch {
      // Ignore storage quota
    }
    return result;
  } catch {
    const fallback = { status: "error", releases: [] };
    state.repoCache.set(repo, fallback);
    return fallback;
  }
}

function matchProductRelease(product, repoResult) {
  if (repoResult.status !== "ok") {
    return { status: repoResult.status, release: null, assets: [], version: null, shaAsset: null };
  }

  const candidates = [];
  for (const rel of repoResult.releases) {
    if (rel.draft) continue;
    if (!state.includePrereleases && rel.prerelease) continue;

    const assets = (rel.assets || []).filter((a) => {
      const lower = a.name.toLowerCase();
      const matchesPrefix = product.prefixes.some((p) => lower.startsWith(p));
      const matchesExt = product.extensions.some((ext) => lower.endsWith(ext));
      const excluded = product.excludeTokens.some((tok) => lower.includes(tok));
      return matchesPrefix && matchesExt && !excluded;
    });

    if (assets.length === 0) continue;

    assets.sort(
      (a, b) =>
        scoreAsset(b.name, product, state.clientEnv.arch) -
        scoreAsset(a.name, product, state.clientEnv.arch)
    );

    const version = extractVersion(assets[0].name, rel.tag_name || "");
    const shaAsset = (rel.assets || []).find((a) => a.name.toUpperCase() === "SHA256SUMS.TXT") || null;

    candidates.push({
      status: "ready",
      release: rel,
      assets,
      version,
      shaAsset,
    });
  }

  if (candidates.length === 0) {
    return { status: "empty", release: null, assets: [], version: null, shaAsset: null };
  }

  candidates.sort((a, b) => compareSemver(b.version, a.version));
  return candidates[0];
}

async function loadShaMap(shaAsset) {
  if (!shaAsset) return new Map();
  if (state.shaCache.has(shaAsset.browser_download_url)) {
    return state.shaCache.get(shaAsset.browser_download_url);
  }
  const map = new Map();
  try {
    const resp = await fetch(shaAsset.browser_download_url);
    if (resp.ok) {
      const txt = await resp.text();
      for (const line of txt.split(/\r?\n/)) {
        const m = line.trim().match(/^([a-fA-F0-9]{64})\s+\*?(.+)$/);
        if (m) {
          map.set(m[2].trim(), m[1].toLowerCase());
        }
      }
    }
  } catch {
    // GitHub release asset redirects may block cross-origin text fetch on some setups; fail cleanly
  }
  state.shaCache.set(shaAsset.browser_download_url, map);
  return map;
}

function renderCard(product, resolved) {
  const card = document.querySelector(`.card[data-product="${product.id}"]`);
  if (!card) return;

  const badge = card.querySelector('[data-role="version"]');
  const meta = card.querySelector('[data-role="meta"]');
  const select = card.querySelector('[data-role="variant-select"]');
  const dlBtn = card.querySelector('[data-role="download-btn"]');
  const detailsBtn = card.querySelector('[data-role="details-btn"]');
  const defaultReleasesUrl = `https://github.com/${OWNER}/${product.repo}/releases`;

  const isRecommended =
    (state.clientEnv.os === "windows" && product.platform === "windows") ||
    (state.clientEnv.os === "android" && product.id === "android-lite");
  card.dataset.recommended = isRecommended ? "true" : "false";

  select.replaceChildren();

  if (resolved.status !== "ready") {
    const opt = document.createElement("option");
    opt.value = "";
    if (resolved.status === "rate_limited") {
      opt.textContent = t("option_rate_limit");
      badge.textContent = t("badge_unavailable");
      badge.dataset.state = "error";
    } else if (resolved.status === "unavailable" || resolved.status === "error") {
      opt.textContent = t("option_repo_unavailable");
      badge.textContent = t("badge_unavailable");
      badge.dataset.state = "error";
    } else {
      opt.textContent = t("option_no_releases");
      badge.textContent = t("badge_no_releases");
      badge.dataset.state = "empty";
    }
    select.append(opt);
    select.disabled = true;
    meta.textContent = "";
    dlBtn.href = defaultReleasesUrl;
    dlBtn.removeAttribute("download");
    const labelSpan = dlBtn.querySelector("[data-i18n]");
    if (labelSpan) labelSpan.textContent = t("btn_view_releases");
    detailsBtn.disabled = true;
    return;
  }

  badge.textContent = resolved.release.prerelease
    ? `v${resolved.version} (${t("badge_prerelease")})`
    : `v${resolved.version}`;
  badge.dataset.state = "ready";

  const updateMetaAndLink = () => {
    const chosen = resolved.assets[Number(select.value) || 0] || resolved.assets[0];
    const parts = [];
    const size = formatBytes(chosen.size);
    const date = formatDate(resolved.release.published_at);
    if (size) parts.push(size);
    if (date) parts.push(date);
    meta.textContent = parts.join(" · ");
    dlBtn.href = chosen.browser_download_url;
    dlBtn.setAttribute("download", chosen.name);
    const labelSpan = dlBtn.querySelector("[data-i18n]");
    if (labelSpan) {
      labelSpan.textContent = t(product.kind === "android_apk" ? "btn_download_apk" : "btn_download");
    }
  };

  resolved.assets.forEach((asset, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    const size = formatBytes(asset.size);
    const label = formatVariantLabel(asset.name, product);
    opt.textContent = size ? `${label} (${size})` : label;
    select.append(opt);
  });

  select.disabled = resolved.assets.length <= 1;
  select.onchange = updateMetaAndLink;
  detailsBtn.disabled = false;
  detailsBtn.onclick = () => openReleaseDialog(product, resolved);
  updateMetaAndLink();
}

function updateHeroBanner() {
  const detectPill = document.getElementById("platform-detect");
  const detectText = document.getElementById("platform-detect-text");
  const heroBtn = document.getElementById("hero-primary-btn");
  const { os, arch } = state.clientEnv;

  if (os === "windows") {
    const syncRes = state.resolvedProducts.get("sync");
    if (syncRes && syncRes.status === "ready" && syncRes.assets[0]) {
      detectPill.dataset.state = "ready";
      detectText.textContent = t("detect_windows", { arch: arch.toUpperCase() });
      heroBtn.textContent = `${t("hero_cta_win")} v${syncRes.version}`;
      heroBtn.href = syncRes.assets[0].browser_download_url;
      heroBtn.setAttribute("download", syncRes.assets[0].name);
    } else {
      detectPill.dataset.state = "pending";
      detectText.textContent = t("detect_windows_pending", { arch: arch.toUpperCase() });
      heroBtn.textContent = t("btn_view_releases");
      heroBtn.href = "#windows";
      heroBtn.removeAttribute("download");
    }
  } else if (os === "android") {
    const liteRes = state.resolvedProducts.get("android-lite");
    if (liteRes && liteRes.status === "ready" && liteRes.assets[0]) {
      detectPill.dataset.state = "ready";
      detectText.textContent = t("detect_android");
      heroBtn.textContent = `${t("hero_cta_android")} v${liteRes.version}`;
      heroBtn.href = liteRes.assets[0].browser_download_url;
      heroBtn.setAttribute("download", liteRes.assets[0].name);
    } else {
      detectPill.dataset.state = "pending";
      detectText.textContent = t("detect_android_pending");
      heroBtn.textContent = t("btn_view_releases");
      heroBtn.href = "#android";
      heroBtn.removeAttribute("download");
    }
  } else {
    detectPill.dataset.state = "ready";
    detectText.textContent = t("detect_other");
    heroBtn.textContent = t("hero_cta_fallback");
    heroBtn.href = "#windows";
    heroBtn.removeAttribute("download");
  }
}

async function openReleaseDialog(product, resolved) {
  const dialog = document.getElementById("release-dialog");
  const titleEl = document.getElementById("dialog-title");
  const subEl = document.getElementById("dialog-subtitle");
  const tbody = document.getElementById("dialog-assets-body");
  const notesEl = document.getElementById("dialog-notes");
  const ghLink = document.getElementById("dialog-gh-link");

  titleEl.textContent = `${product.title} — v${resolved.version}`;
  subEl.textContent = `${resolved.release.tag_name || ""} · ${formatDate(resolved.release.published_at)}`;
  notesEl.textContent = (resolved.release.body || "").trim() || t("dialog_no_notes");
  ghLink.href = resolved.release.html_url || `https://github.com/${OWNER}/${product.repo}/releases`;

  tbody.replaceChildren();
  const shaMap = await loadShaMap(resolved.shaAsset);

  for (const asset of resolved.assets) {
    const tr = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = asset.name;

    const tdSize = document.createElement("td");
    tdSize.textContent = formatBytes(asset.size) || "—";

    const tdSha = document.createElement("td");
    tdSha.className = "sha-cell";
    const hash = shaMap.get(asset.name);
    if (hash) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.textContent = `${hash.slice(0, 10)}… (${t("copy_sha")})`;
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(hash);
          btn.textContent = t("copied_sha");
          announce(`${asset.name} SHA-256 ${t("copied_sha")}`);
        } catch {
          btn.textContent = hash.slice(0, 16);
        }
      });
      tdSha.append(btn);
    } else if (resolved.shaAsset) {
      const aSha = document.createElement("a");
      aSha.href = resolved.shaAsset.browser_download_url;
      aSha.textContent = t("no_sha");
      aSha.rel = "noopener";
      tdSha.append(aSha);
    } else {
      tdSha.textContent = "—";
    }

    const tdAct = document.createElement("td");
    const dlA = document.createElement("a");
    dlA.className = "btn btn-secondary";
    dlA.href = asset.browser_download_url;
    dlA.setAttribute("download", asset.name);
    dlA.textContent = t("btn_download");
    tdAct.append(dlA);

    tr.append(tdName, tdSize, tdSha, tdAct);
    tbody.append(tr);
  }

  dialog.showModal();
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  }
  for (const el of document.querySelectorAll("[data-i18n-aria]")) {
    const key = el.getAttribute("data-i18n-aria");
    if (key) el.setAttribute("aria-label", t(key));
  }
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.textContent = state.lang === "es" ? "EN" : "ES";
    langBtn.setAttribute(
      "aria-label",
      state.lang === "es" ? "Switch language to English" : "Cambiar idioma a español"
    );
  }
  const preBtn = document.getElementById("prerelease-toggle");
  if (preBtn) {
    preBtn.setAttribute("aria-pressed", state.includePrereleases ? "true" : "false");
  }

  for (const product of PRODUCTS) {
    const resolved = state.resolvedProducts.get(product.id);
    if (resolved) renderCard(product, resolved);
  }
  updateHeroBanner();
}

async function refreshAllReleases(forceRefresh = false) {
  const uniqueRepos = [...new Set(PRODUCTS.map((p) => p.repo))];
  const entries = await Promise.all(
    uniqueRepos.map(async (repo) => [repo, await fetchRepoReleases(repo, forceRefresh)])
  );
  const byRepo = new Map(entries);

  for (const product of PRODUCTS) {
    const resolved = matchProductRelease(product, byRepo.get(product.repo));
    state.resolvedProducts.set(product.id, resolved);
    renderCard(product, resolved);
  }
  updateHeroBanner();
  if (forceRefresh) announce(t("status_updated"));
}

async function init() {
  await detectClientEnvironment();
  applyTranslations();

  document.getElementById("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "es" ? "en" : "es";
    applyTranslations();
  });

  document.getElementById("prerelease-toggle").addEventListener("click", async () => {
    state.includePrereleases = !state.includePrereleases;
    applyTranslations();
    await refreshAllReleases(false);
  });

  document.getElementById("refresh-releases-btn").addEventListener("click", async () => {
    await refreshAllReleases(true);
  });

  const dialog = document.getElementById("release-dialog");
  document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  await refreshAllReleases(false);
}

init();
