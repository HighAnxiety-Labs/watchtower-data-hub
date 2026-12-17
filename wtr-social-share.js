/* ============================================================================
   [-WTR-] WATCHTOWER MULTI-PLATFORM SHARE ENGINE (DISCORD • FACEBOOK • STEAM)
   Renders compact quarter-sized HA Logo (44px) + 1-Click Copy Text,
   Copy Share Card PNG, and Copy Quarter HA Logo PNG
   ============================================================================ */
(function initWtrSocialShare() {
  const WTR_LOGO_REMOTE = "https://highanxiety-labs.github.io/watchtower-data-hub/assets/images/ha-og-preview-1200x630.png";
  const WTR_BADGE_REMOTE = "https://highanxiety-labs.github.io/watchtower-data-hub/assets/images/ha-logo-badge.png";
  const WTR_BADGE_LOCAL = "./assets/images/ha-logo-badge.png";

  function ensureMetaProperty(head, prop, content) {
    let el = head.querySelector(`meta[property="${prop}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("property", prop);
      head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function ensureOgImageFallback() {
    const head = document.head || document.getElementsByTagName("head")[0];
    if (!head) return;
    let ogImg = head.querySelector('meta[property="og:image"]');
    const currentOg = ogImg ? String(ogImg.getAttribute("content") || "").trim() : "";
    const isLegacySquare = /\/wtr-logo\.png(\?|$)/i.test(currentOg) || /\/ha-logo\.webp(\?|$)/i.test(currentOg);
    const resolvedImg = (currentOg && !/^data:/i.test(currentOg) && !isLegacySquare) ? currentOg : WTR_LOGO_REMOTE;
    if (!ogImg) {
      ogImg = document.createElement("meta");
      ogImg.setAttribute("property", "og:image");
      head.appendChild(ogImg);
    }
    if (!currentOg || /^data:/i.test(currentOg) || isLegacySquare) {
      ogImg.setAttribute("content", resolvedImg);
    }
    if (resolvedImg === WTR_LOGO_REMOTE) {
      ensureMetaProperty(head, "og:image:width", "1200");
      ensureMetaProperty(head, "og:image:height", "630");
      ensureMetaProperty(head, "og:image:type", "image/png");
    }
    let twCard = head.querySelector('meta[name="twitter:card"]');
    if (!twCard) {
      twCard = document.createElement("meta");
      twCard.setAttribute("name", "twitter:card");
      twCard.setAttribute("content", "summary_large_image");
      head.appendChild(twCard);
    }
    let twImg = head.querySelector('meta[name="twitter:image"]');
    const currentTw = twImg ? String(twImg.getAttribute("content") || "").trim() : "";
    const isLegacyTw = /\/wtr-logo\.png(\?|$)/i.test(currentTw) || /\/ha-logo\.webp(\?|$)/i.test(currentTw);
    if (!twImg) {
      twImg = document.createElement("meta");
      twImg.setAttribute("name", "twitter:image");
      head.appendChild(twImg);
    }
    if (!currentTw || /^data:/i.test(currentTw) || isLegacyTw) {
      twImg.setAttribute("content", resolvedImg);
    }
  }

  function injectStyles() {
    if (document.getElementById("wtrSocialShareStyles")) return;
    const st = document.createElement("style");
    st.id = "wtrSocialShareStyles";
    st.textContent = `
      .wtr-share-btn-group {
        display: inline-flex; align-items: center; gap: 5px; flex-wrap: wrap;
      }
      .wtr-sbtn {
        display: inline-flex; align-items: center; gap: 4px;
        padding: 5px 10px; border-radius: 4px; cursor: pointer;
        font-family: monospace; font-size: 11px; font-weight: 900;
        letter-spacing: 0.4px; text-transform: uppercase; text-decoration: none;
        transition: all 0.14s ease; white-space: nowrap;
      }
      .wtr-sbtn-discord {
        background: rgba(88, 101, 242, 0.22); border: 1px solid rgba(129, 140, 248, 0.8); color: #c7d2fe;
      }
      .wtr-sbtn-discord:hover { background: #5865f2; border-color: #a5b4fc; color: #fff; }
      .wtr-sbtn-facebook {
        background: rgba(24, 119, 242, 0.22); border: 1px solid rgba(96, 165, 250, 0.8); color: #bfdbfe;
      }
      .wtr-sbtn-facebook:hover { background: #1877f2; border-color: #93c5fd; color: #fff; }
      .wtr-sbtn-steam {
        background: rgba(27, 40, 56, 0.88); border: 1px solid rgba(102, 192, 244, 0.8); color: #66c0f4;
      }
      .wtr-sbtn-steam:hover { background: #2a475e; border-color: #bae6fd; color: #fff; }
      .wtr-sbtn-share {
        background: rgba(0, 230, 118, 0.14); border: 1px solid rgba(0, 230, 118, 0.75); color: #b9f6ca;
        padding: 5px 12px;
      }
      .wtr-sbtn-share:hover { background: #00e676; border-color: #b9f6ca; color: #03140a; }
      body.wtr-in-viewport .wtr-sbtn-share,
      body.wtr-in-viewport .wtr-auto-share-dock { display: none !important; }
      body.wtr-in-viewport:not(.wtr-hdr-expanded) .class-bar-top,
      body.wtr-in-viewport:not(.wtr-hdr-expanded) .hero-banner,
      body.wtr-in-viewport:not(.wtr-hdr-expanded) .gallery-hero-banner,
      body.wtr-in-viewport:not(.wtr-hdr-expanded) .hero-header,
      body.wtr-in-viewport:not(.wtr-hdr-expanded) .vault-header,
      body.wtr-in-viewport:not(.wtr-hdr-expanded) header.event-header,
      body.wtr-in-viewport:not(.wtr-hdr-expanded) .brief-card > .header,
      body.wtr-in-viewport:not(.wtr-hdr-expanded) .terminal-frame > .header,
      body.wtr-in-viewport:not(.wtr-hdr-expanded) .report-header {
        display: none !important;
      }
      body.wtr-in-viewport:not(.wtr-hdr-expanded) {
        padding-top: 8px !important;
      }
      .wtr-vp-hdr-toggle {
        position: fixed; top: 6px; right: 12px; z-index: 9400;
        display: inline-flex; align-items: center; gap: 4px;
        padding: 3px 8px; border-radius: 999px;
        font-family: monospace; font-size: 9.5px; font-weight: 900; letter-spacing: 0.5px;
        text-transform: uppercase; cursor: pointer;
        background: rgba(8, 14, 22, 0.88); color: #7dd3fc;
        border: 1px solid rgba(56, 189, 248, 0.45);
        opacity: 0.78; transition: opacity 0.14s ease, background 0.14s ease, color 0.14s ease;
      }
      .wtr-vp-hdr-toggle:hover { opacity: 1; background: #0ea5e9; color: #04101a; border-color: #bae6fd; }
      body:not(.sb-tabs-unlocked) .locked-top-hud { position: sticky; top: 0; z-index: 25; }
      body.sb-tabs-unlocked .locked-top-hud { position: relative !important; top: auto !important; }
      .sb-rail-actions { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; padding-bottom: 5px; }
      .sb-lock-btn {
        display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; border-radius: 4px;
        font-family: monospace; font-size: 11px; font-weight: 900; letter-spacing: 0.4px;
        text-transform: uppercase; cursor: pointer;
        background: rgba(56, 189, 248, 0.16); border: 1px solid rgba(56, 189, 248, 0.78); color: #7dd3fc;
        transition: all 0.14s ease;
      }
      .sb-lock-btn:hover { background: #38bdf8; color: #03111c; }
      .sb-lock-btn.is-unlocked { background: rgba(255, 215, 0, 0.16); border-color: rgba(255, 215, 0, 0.82); color: #ffd700; }
      .sb-lock-btn.is-unlocked:hover { background: #ffd700; color: #05080d; }
      .wtr-auto-share-dock {
        position: fixed; top: 10px; right: 14px; z-index: 9500;
        display: inline-flex; align-items: center; gap: 6px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.65);
        border-radius: 5px;
      }
      @media print { .wtr-auto-share-dock { display: none !important; } }

      .wtr-share-backdrop {
        position: fixed; inset: 0; z-index: 12000;
        background: rgba(3, 7, 12, 0.86);
        -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px);
        display: none; align-items: center; justify-content: center; padding: 14px;
      }
      .wtr-share-backdrop.open { display: flex; }
      .wtr-share-modal {
        width: 100%; max-width: 720px; max-height: 92vh;
        background: #0b1118; border: 1.5px solid #00e676; border-radius: 8px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.94), 0 0 24px rgba(0, 230, 118, 0.2);
        display: flex; flex-direction: column; overflow: hidden;
        color: #e2e8f0; font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      }
      .wtr-share-top {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 12px 16px;
        background: linear-gradient(90deg, #0d2218 0%, #0b1118 65%, #111c29 100%);
        border-bottom: 1px solid #1f3b2b;
      }
      .wtr-share-brand {
        display: flex; align-items: center; gap: 11px; min-width: 0; flex: 1;
        font-size: 13px; line-height: 1.35;
      }
      .wtr-share-logo-3line {
        height: 46px; width: 46px; min-width: 46px;
        border-radius: 50%; object-fit: cover; display: block;
        border: none;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
        background: transparent; flex-shrink: 0;
      }
      .wtr-share-brand-lines { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .wtr-share-kicker {
        font-family: monospace; font-size: 10.5px; font-weight: 900;
        color: #00e676; letter-spacing: 0.8px; text-transform: uppercase;
      }
      .wtr-share-title {
        font-family: 'Arial Black', sans-serif; font-size: 14.5px; color: #ffffff;
        letter-spacing: 0.6px; text-transform: uppercase;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .wtr-share-sub { font-family: monospace; font-size: 11px; color: #94a3b8; }
      .wtr-share-close {
        background: #241215; border: 1px solid #ef4444; color: #fca5a5;
        font-family: monospace; font-size: 12px; font-weight: 900;
        padding: 5px 10px; border-radius: 4px; cursor: pointer; flex-shrink: 0;
      }
      .wtr-share-close:hover { background: #ef4444; color: #fff; }
      .wtr-share-tabs {
        display: flex; align-items: center; gap: 7px; flex-wrap: wrap;
        padding: 10px 16px; background: #070c11; border-bottom: 1px solid #1a2d3d;
      }
      .wtr-share-tab {
        padding: 6px 13px; border-radius: 999px; border: 1px solid #2b3f54;
        background: #0d1620; color: #cbd5e1; font-family: monospace;
        font-size: 11.5px; font-weight: 900; cursor: pointer; transition: all 0.14s ease;
      }
      .wtr-share-tab:hover { border-color: #94a3b8; color: #fff; }
      .wtr-share-tab.active-discord { background: #5865f2; color: #fff; border-color: #a5b4fc; }
      .wtr-share-tab.active-facebook { background: #1877f2; color: #fff; border-color: #93c5fd; }
      .wtr-share-tab.active-steam { background: #1b2838; color: #66c0f4; border-color: #66c0f4; }
      .wtr-share-tab.active-link { background: #00e676; color: #03140a; border-color: #b9f6ca; }
      .wtr-share-body { padding: 14px 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
      .wtr-share-hint {
        font-family: monospace; font-size: 11px; color: #94a3b8;
        background: rgba(15, 25, 36, 0.9); border: 1px solid #1e3448;
        border-left: 3px solid #ffd700; padding: 7px 10px; border-radius: 4px; line-height: 1.45;
      }
      .wtr-share-textarea {
        width: 100%; min-height: 130px; max-height: 220px; resize: vertical;
        background: #05080c; border: 1px solid #243b4f; border-radius: 5px;
        color: #e2e8f0; font-family: 'JetBrains Mono', Consolas, monospace;
        font-size: 12px; line-height: 1.48; padding: 10px 12px; outline: none;
        box-sizing: border-box;
      }
      .wtr-share-textarea:focus { border-color: #00e676; }
      .wtr-share-preview-box {
        background: #0d131b; border: 1px solid #1f3347; border-radius: 6px;
        padding: 10px 12px; display: flex; flex-direction: column; gap: 8px;
      }
      .wtr-share-preview-bar {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        font-family: monospace; font-size: 10px; font-weight: 900;
        letter-spacing: 0.7px; text-transform: uppercase; color: #7dd3fc;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 5px;
      }
      .wtr-share-preview-card {
        display: flex; align-items: flex-start; gap: 10px;
        font-family: 'Segoe UI', system-ui, sans-serif; font-size: 12.5px;
        line-height: 1.42; color: #e2e8f0;
      }
      .wtr-share-preview-logo {
        width: 44px; height: 44px; border-radius: 50%; object-fit: cover;
        flex-shrink: 0; display: block; border: none;
      }
      .wtr-share-preview-text {
        flex: 1; min-width: 0; word-break: break-word;
      }
      .wtr-share-preview-text a { color: #38bdf8; text-decoration: underline; }
      .wtr-share-preview-text .pv-h { font-weight: 900; color: #ffffff; font-size: 13.5px; margin-bottom: 2px; }
      .wtr-share-preview-text .pv-quote { border-left: 3px solid #38bdf8; padding-left: 8px; color: #cbd5e1; margin: 3px 0; }
      .wtr-share-preview-text .pv-tag { color: #60a5fa; font-size: 11.5px; margin-top: 4px; }
      .wtr-share-preview-text ul { margin: 4px 0 0 16px; padding: 0; }
      .wtr-share-preview-text li { margin-bottom: 2px; }
      .wtr-share-foot {
        display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;
        padding: 10px 16px; background: #070c11; border-top: 1px solid #1a2d3d;
      }
      .wtr-share-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
      .wtr-share-copy-btn {
        background: #00e676; color: #03140a; border: 1px solid #b9f6ca;
        padding: 7px 14px; border-radius: 4px; font-family: monospace;
        font-size: 11.5px; font-weight: 900; letter-spacing: 0.5px;
        text-transform: uppercase; cursor: pointer;
      }
      .wtr-share-copy-btn:hover { background: #69f0ae; }
      .wtr-share-img-btn {
        background: rgba(255, 215, 0, 0.14); color: #ffd700; border: 1px solid rgba(255, 215, 0, 0.7);
        padding: 7px 11px; border-radius: 4px; font-family: monospace;
        font-size: 11px; font-weight: 900; letter-spacing: 0.4px;
        text-transform: uppercase; cursor: pointer;
      }
      .wtr-share-img-btn:hover { background: #ffd700; color: #05080c; }
    `;
    document.head.appendChild(st);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectStyles();
      ensureOgImageFallback();
    });
  } else {
    injectStyles();
    ensureOgImageFallback();
  }

  let currentPayloads = null;
  let currentMeta = { title: "SHARE WATCHTOWER BRIEF", subtitle: "" };
  let currentFormat = "discord";

  function ensureModal() {
    injectStyles();
    let el = document.getElementById("wtrSocialShareBackdrop");
    if (el) return el;
    el = document.createElement("div");
    el.id = "wtrSocialShareBackdrop";
    el.className = "wtr-share-backdrop";
    el.innerHTML = `
      <div class="wtr-share-modal" role="dialog" aria-modal="true" aria-label="Share WatchToweR Brief">
        <div class="wtr-share-top">
          <div class="wtr-share-brand">
            <img id="wtrShareLogoImg" class="wtr-share-logo-3line" src="${WTR_BADGE_LOCAL}" onerror="this.onerror=null;this.src='${WTR_BADGE_REMOTE}';" alt="WatchToweR Logo">
            <div class="wtr-share-brand-lines">
              <span class="wtr-share-kicker">[-WTR-] WATCHTOWER SHARE BRIEF</span>
              <span class="wtr-share-title" id="wtrShareModalTitle">SHARE BRIEF</span>
              <span class="wtr-share-sub" id="wtrShareModalSub">Discord Markdown • Facebook Plain Text • Steam BBCode</span>
            </div>
          </div>
          <button type="button" class="wtr-share-close" id="wtrShareCloseBtn">✕ CLOSE</button>
        </div>
        <div class="wtr-share-tabs">
          <button type="button" class="wtr-share-tab active-discord" data-wtr-fmt="discord">💬 DISCORD</button>
          <button type="button" class="wtr-share-tab" data-wtr-fmt="facebook">📘 FACEBOOK</button>
          <button type="button" class="wtr-share-tab" data-wtr-fmt="steam">🎮 STEAM (BBCode)</button>
          <button type="button" class="wtr-share-tab" data-wtr-fmt="link">🔗 PAGE LINK</button>
        </div>
        <div class="wtr-share-body">
          <div class="wtr-share-hint" id="wtrSharePlatformHint"></div>
          <div class="wtr-share-preview-box" id="wtrSharePreviewBox">
            <div class="wtr-share-preview-bar">
              <span id="wtrSharePreviewLabel">LIVE OUTPUT SAMPLE</span>
              <span style="color:#94a3b8;">HA LOGO • TEXT-HEIGHT MATCHED</span>
            </div>
            <div class="wtr-share-preview-card" id="wtrSharePreviewContent"></div>
          </div>
          <textarea id="wtrShareOutputArea" class="wtr-share-textarea" aria-label="Formatted share text" spellcheck="false"></textarea>
        </div>
        <div class="wtr-share-foot">
          <span id="wtrShareCharStat" style="font-family:monospace; font-size:11px; color:#94a3b8;">0 chars</span>
          <div class="wtr-share-actions">
            <button type="button" class="wtr-share-img-btn" id="wtrShareLogoBtn" title="Copy or download the quarter-sized 44x44 HA Logo PNG to paste alongside your post">🛡️ QUARTER HA LOGO PNG</button>
            <button type="button" class="wtr-share-img-btn" id="wtrShareCardBtn" title="Render this brief + compact quarter-sized HA Logo as a graphic PNG card (Ctrl+V into Discord/Facebook)">🖼️ COPY CARD PNG</button>
            <button type="button" class="wtr-share-copy-btn" id="wtrShareCopyBtn">📋 COPY FOR DISCORD</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(el);

    el.addEventListener("click", (e) => {
      if (e.target === el) closeShareModal();
    });
    el.querySelector("#wtrShareCloseBtn").addEventListener("click", closeShareModal);
    el.querySelectorAll(".wtr-share-tab").forEach(btn => {
      btn.addEventListener("click", () => switchFormat(btn.getAttribute("data-wtr-fmt") || "discord"));
    });
    el.querySelector("#wtrShareCopyBtn").addEventListener("click", copyActiveText);
    el.querySelector("#wtrShareCardBtn").addEventListener("click", copyOrDownloadCardPng);
    el.querySelector("#wtrShareLogoBtn").addEventListener("click", copyOrDownloadBadgePng);
    el.querySelector("#wtrShareOutputArea").addEventListener("input", () => renderLivePreview(currentFormat));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && el.classList.contains("open")) closeShareModal();
    });
    return el;
  }

  function escPreviewHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function syncShareLogoToTextHeight() {
    const el = document.getElementById("wtrSocialShareBackdrop");
    if (!el) return;
    const logo = el.querySelector("#wtrShareLogoImg");
    const lines = el.querySelector(".wtr-share-brand-lines");
    if (logo && lines) {
      const h = Math.round(lines.getBoundingClientRect().height);
      if (h >= 24 && h <= 80) {
        logo.style.height = h + "px";
        logo.style.width = h + "px";
        logo.style.minWidth = h + "px";
      }
    }
  }

  function renderLivePreview(fmt) {
    const el = document.getElementById("wtrSocialShareBackdrop");
    if (!el) return;
    const box = el.querySelector("#wtrSharePreviewContent");
    const lbl = el.querySelector("#wtrSharePreviewLabel");
    const ta = el.querySelector("#wtrShareOutputArea");
    if (!box) return;
    const raw = (ta ? ta.value : "") || "";
    const logoSrc = window.location.protocol === "file:" ? WTR_BADGE_LOCAL : WTR_BADGE_REMOTE;
    const logoFallback = WTR_BADGE_LOCAL;
    const names = { discord: "DISCORD SAMPLE", facebook: "FACEBOOK SAMPLE", steam: "STEAM BBCODE SAMPLE", link: "PAGE LINK SAMPLE" };
    if (lbl) lbl.textContent = "LIVE PREVIEW — " + (names[fmt] || "OUTPUT");

    if (fmt === "link") {
      const url = raw.trim();
      box.innerHTML = `
        <img class="wtr-share-preview-logo" src="${logoSrc}" onerror="this.onerror=null;this.src='${logoFallback}';" alt="HA Logo">
        <div class="wtr-share-preview-text">
          <div class="pv-h">${escPreviewHtml(currentMeta.title || "WatchToweR Data Hub")}</div>
          <div style="font-size:11.5px; color:#94a3b8; margin-bottom:2px;">Direct shareable URL (clean, zero clutter)</div>
          <a href="${escPreviewHtml(url)}" target="_blank" rel="noopener">${escPreviewHtml(url)}</a>
        </div>
      `;
      return;
    }

    const lines = raw.split(/\r?\n/);
    let bodyHtml = "";
    let inList = false;
    lines.forEach((line) => {
      const t = line.trim();
      if (!t) return;
      if (/^\[img\][^\[]+\[\/img\]$/i.test(t)) return;
      if (/^\[list\]$/i.test(t)) { inList = true; bodyHtml += "<ul>"; return; }
      if (/^\[\/list\]$/i.test(t)) { if (inList) { bodyHtml += "</ul>"; inList = false; } return; }
      let htmlLine = escPreviewHtml(t)
        .replace(/\[img\][^\[]+\[\/img\]\s*/gi, "")
        .replace(/\[h3\](.*?)\[\/h3\]/gi, '<div class="pv-h">$1</div>')
        .replace(/\[b\](.*?)\[\/b\]/gi, "<strong>$1</strong>")
        .replace(/\[i\](.*?)\[\/i\]/gi, "<em>$1</em>")
        .replace(/\[url=([^\]]+)\](.*?)\[\/url\]/gi, '<a href="$1" target="_blank" rel="noopener">$2</a>')
        .replace(/^###\s+(.+)$/, '<div class="pv-h">$1</div>')
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/&lt;(https?:\/\/[^&]+)&gt;/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
        .replace(/(^|\s)(https?:\/\/[^\s<]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
      if (/^\[\*\]\s*/.test(t)) {
        htmlLine = htmlLine.replace(/^\[\*\]\s*/, "");
        bodyHtml += `<li>${htmlLine}</li>`;
      } else if (/^&gt;\s+/.test(htmlLine)) {
        bodyHtml += `<div class="pv-quote">${htmlLine.replace(/^&gt;\s+/, "")}</div>`;
      } else if (/^#/.test(t)) {
        bodyHtml += `<div class="pv-tag">${htmlLine}</div>`;
      } else {
        bodyHtml += `<div>${htmlLine}</div>`;
      }
    });
    if (inList) bodyHtml += "</ul>";

    box.innerHTML = `
      <img class="wtr-share-preview-logo" src="${logoSrc}" onerror="this.onerror=null;this.src='${logoFallback}';" alt="HA Logo">
      <div class="wtr-share-preview-text">${bodyHtml}</div>
    `;
  }

  function closeShareModal() {
    const el = document.getElementById("wtrSocialShareBackdrop");
    if (el) el.classList.remove("open");
  }

  function switchFormat(fmt) {
    currentFormat = fmt;
    const el = ensureModal();
    el.querySelectorAll(".wtr-share-tab").forEach(btn => {
      const f = btn.getAttribute("data-wtr-fmt");
      btn.className = "wtr-share-tab" + (f === fmt ? (" active-" + fmt) : "");
    });
    const txt = (currentPayloads && currentPayloads[fmt]) ? currentPayloads[fmt] : "";
    const ta = el.querySelector("#wtrShareOutputArea");
    if (ta) ta.value = txt;
    const stat = el.querySelector("#wtrShareCharStat");
    if (stat) stat.textContent = `${txt.length} chars • Quarter HA Logo (44px) Ready`;
    renderLivePreview(fmt);
    requestAnimationFrame(syncShareLogoToTextHeight);
    const copyBtn = el.querySelector("#wtrShareCopyBtn");
    if (copyBtn) {
      copyBtn.textContent = fmt === "discord" ? "📋 COPY FOR DISCORD" : (fmt === "facebook" ? "📋 COPY FOR FACEBOOK" : (fmt === "steam" ? "📋 COPY FOR STEAM" : "🔗 COPY PAGE LINK"));
    }
    const hint = el.querySelector("#wtrSharePlatformHint");
    if (hint) {
      if (fmt === "discord") {
        hint.innerHTML = "💬 <strong>Discord Tip:</strong> Plain text cannot embed inline images. Click <strong>🖼️ COPY CARD PNG</strong> to paste a clean card with the quarter-sized HA Logo via <code>Ctrl+V</code>, or paste the Markdown text below.";
      } else if (fmt === "facebook") {
        hint.innerHTML = "📘 <strong>Facebook Tip:</strong> Facebook strips inline image tags from text. Use <strong>🖼️ COPY CARD PNG</strong> (or <strong>🛡️ QUARTER HA LOGO PNG</strong>) to attach the compact badge, then paste the text below.";
      } else if (fmt === "steam") {
        hint.innerHTML = "🎮 <strong>Steam Tip:</strong> Uses compact quarter-sized 44×44 <code>[img]ha-logo-badge.png[/img]</code> so it never overpowers your post text.";
      } else {
        hint.innerHTML = "🔗 <strong>Direct Page Link:</strong> Clean URL only — paste anywhere (chat, SMS, email, or social) for a quick direct link.";
      }
    }
  }

  function flashBtn(btn, msg) {
    if (!btn) return;
    const prev = btn.textContent;
    btn.textContent = msg;
    setTimeout(() => { btn.textContent = prev; }, 2200);
  }

  function copyActiveText() {
    const el = ensureModal();
    const ta = el.querySelector("#wtrShareOutputArea");
    const copyBtn = el.querySelector("#wtrShareCopyBtn");
    if (!ta) return;
    const txt = ta.value || "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => flashBtn(copyBtn, "✅ COPIED TEXT!")).catch(() => {
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        flashBtn(copyBtn, "✅ COPIED TEXT!");
      });
    } else {
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      flashBtn(copyBtn, "✅ COPIED TEXT!");
    }
  }

  function loadLogoImage() {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => {
        const img2 = new Image();
        img2.onload = () => resolve(img2);
        img2.onerror = () => resolve(null);
        img2.src = WTR_BADGE_LOCAL;
      };
      img.src = window.location.protocol === "file:" ? WTR_BADGE_LOCAL : WTR_BADGE_REMOTE;
    });
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function writePngBlobOrDownload(blob, filename, btn, copiedLabel, dlLabel) {
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        flashBtn(btn, copiedLabel);
        return;
      }
    } catch (e) {}
    downloadBlob(blob, filename);
    flashBtn(btn, dlLabel);
  }

  async function copyOrDownloadBadgePng() {
    const btn = document.getElementById("wtrShareLogoBtn");
    const img = await loadLogoImage();
    const canvas = document.createElement("canvas");
    canvas.width = 44; canvas.height = 44;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 44, 44);
    ctx.save();
    ctx.beginPath();
    ctx.arc(22, 22, 22, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    if (img) ctx.drawImage(img, 0, 0, 44, 44);
    ctx.restore();
    canvas.toBlob((blob) => {
      if (blob) writePngBlobOrDownload(blob, "ha-logo-badge-44px.png", btn, "✅ HA LOGO COPIED (CTRL+V)!", "⬇️ HA LOGO PNG SAVED!");
    }, "image/png");
  }

  function stripMarkupForCard(txt) {
    return String(txt || "")
      .replace(/\[img\][^\[]*\[\/img\]\s*/gi, "")
      .replace(/\[url=([^\]]+)\]([^\[]+)\[\/url\]/gi, "$2 ($1)")
      .replace(/\[\/?(?:b|i|u|list|\*)\]/gi, "")
      .replace(/\*\*/g, "")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/<((?:https?:\/\/)[^>]+)>/g, "$1");
  }

  async function copyOrDownloadCardPng() {
    const btn = document.getElementById("wtrShareCardBtn");
    const ta = document.getElementById("wtrShareOutputArea");
    const rawLines = stripMarkupForCard(ta ? ta.value : "").split(/\r?\n/).filter(l => l.trim().length > 0);
    const width = 760;
    const padX = 24;
    const lineH = 22;
    const headerH = 62; // compact quarter-sized HA logo header
    const maxW = width - padX * 2;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = "14px Consolas, 'Segoe UI', monospace";

    const wrapped = [];
    rawLines.forEach(line => {
      const words = line.split(" ");
      let cur = "";
      words.forEach(w => {
        const test = cur ? (cur + " " + w) : w;
        if (ctx.measureText(test).width > maxW && cur) {
          wrapped.push(cur);
          cur = w;
        } else {
          cur = test;
        }
      });
      if (cur) wrapped.push(cur);
    });

    const height = Math.max(210, headerH + 22 + wrapped.length * lineH + 24);
    canvas.width = width;
    canvas.height = height;

    // Tactical dark background
    ctx.fillStyle = "#080e14";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "#00e676";
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, width - 3, height - 3);

    // Header gradient bar
    const grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0, "#0d2218");
    grad.addColorStop(0.65, "#0b1118");
    grad.addColorStop(1, "#122030");
    ctx.fillStyle = grad;
    ctx.fillRect(3, 3, width - 6, headerH);
    ctx.fillStyle = "#1f3b2b";
    ctx.fillRect(3, headerH + 2, width - 6, 1.5);

    // Borderless HA Logo matched to exact combined height of the 3 header text lines (44x44)
    const img = await loadLogoImage();
    const lx = 18, ly = 11, ls = 44;
    ctx.save();
    ctx.beginPath();
    ctx.arc(lx + ls / 2, ly + ls / 2, ls / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    if (img) ctx.drawImage(img, lx, ly, ls, ls);
    ctx.restore();

    // Header 3 lines next to logo (vertical span: 11px -> 55px = exact 44px match)
    ctx.fillStyle = "#00e676";
    ctx.font = "bold 11px Consolas, monospace";
    ctx.fillText("[-WTR-] WATCHTOWER TACTICAL DATA HUB", 74, 21);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 16px 'Arial Black', Arial, sans-serif";
    ctx.fillText(String(currentMeta.title || "WATCHTOWER BRIEF").toUpperCase().slice(0, 52), 74, 39);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px Consolas, monospace";
    ctx.fillText(String(currentMeta.subtitle || "highanxiety-labs.github.io/watchtower-data-hub").slice(0, 78), 74, 54);

    // Body lines
    let y = headerH + 28;
    wrapped.forEach((line, idx) => {
      if (idx === 0) {
        ctx.fillStyle = "#ffd700";
        ctx.font = "bold 14px Consolas, 'Segoe UI', monospace";
      } else if (/https?:\/\//i.test(line)) {
        ctx.fillStyle = "#38bdf8";
        ctx.font = "13.5px Consolas, 'Segoe UI', monospace";
      } else {
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "14px Consolas, 'Segoe UI', monospace";
      }
      ctx.fillText(line, padX, y);
      y += lineH;
    });

    canvas.toBlob((blob) => {
      if (blob) {
        const slug = String(currentMeta.title || "wtr-brief").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 32);
        writePngBlobOrDownload(blob, `${slug}-card.png`, btn, "✅ CARD PNG COPIED (CTRL+V)!", "⬇️ CARD PNG SAVED!");
      }
    }, "image/png");
  }

  const HUB_BASE = "https://highanxiety-labs.github.io/watchtower-data-hub/";

  const PAGE_CATALOG = {
    "2026-dec-sector-breach-brief.html": {
      icon: "💥", title: "DEC 2026 SECTOR BREACH BRIEF",
      detail: "**Schedule:** Fri Dec 18 → Tue Dec 22 | **Store Closes:** Wed Dec 23 @ 10 AM PST",
      extraLinks: [
        { icon: "🧮", label: "Event Calculator", url: HUB_BASE + "event-calculator.html?mode=breach" },
        { icon: "👑", label: "WARLORD ROCKSLIDE Asset Brief", url: HUB_BASE + "asset-briefs.html?unit=WARLORD%20ROCKSLIDE" }
      ]
    },
    "2026-nov-sector-breach-brief.html": {
      icon: "💥", title: "NOV 2026 SECTOR BREACH BRIEF",
      detail: "**Schedule:** Fri Nov 20 @ 10 AM PST → Tue Nov 24 @ 10 AM PST (Store Closes Wed Nov 25)",
      extraLinks: [
        { icon: "🧮", label: "Event Calculator", url: HUB_BASE + "event-calculator.html?mode=breach" },
        { icon: "🛡️", label: "ESCORT Asset Brief", url: HUB_BASE + "asset-briefs.html?unit=ESCORT" }
      ]
    },
    "2026-dec-holdout-brief.html": {
      icon: "🛡️", title: "DEC 2026 HOLDOUT BRIEF",
      detail: "**Schedule:** Fri Dec 11 → Tue Dec 15 | **Store Closes:** Wed Dec 16 @ 10 AM PST",
      extraLinks: [
        { icon: "🧮", label: "Event Calculator", url: HUB_BASE + "event-calculator.html?mode=holdout" }
      ]
    },
    "2026-nov-holdout-brief.html": {
      icon: "🛡️", title: "NOV 2026 HOLDOUT BRIEF",
      detail: "**Schedule:** Fri Nov 13 → Tue Nov 17 | **Store Closes:** Wed Nov 18 @ 10 AM PST"
    },
    "operation-blue-baron.html": {
      icon: "⚔️", title: "NOV 2026 OPERATION: BLUE BARON BRIEF",
      detail: "**Main Event Brief:** Full Schedule, Store Prizes & Basic Training Intel",
      extraLinks: [
        { icon: "🧮", label: "Event Calculator", url: HUB_BASE + "event-calculator.html?mode=operations" }
      ]
    },
    "2026-dec-shadow-ops-brief.html": {
      icon: "🐉", title: "DEC 2026 SHADOW OPS — DRIFTING DRAGON CH.2",
      detail: "**Phases 4–6 (Dec 11 – Jan 6):** Unique Hover Tank THE KOMODO (Up to x3 Parts) & 4 Coalheart Techs"
    },
    "2026-nov-shadow-ops-brief.html": {
      icon: "🐉", title: "NOV 2026 SHADOW OPS — DRIFTING DRAGON",
      detail: "**Event Brief:** Active Shadow Ops Schedule, Parts & Rewards"
    },
    "2026-nov-skirmish-brief.html": {
      icon: "🎖️", title: "NOV 2026 SKIRMISH BRIEF",
      detail: "**Schedule:** Fri Nov 27 → Tue Dec 1 @ 10 AM PST (Store Closes Wed Dec 2)",
      extraLinks: [
        { icon: "🧮", label: "Event Calculator", url: HUB_BASE + "event-calculator.html?mode=skirmish" }
      ]
    },
    "2026-pvp-season-60-brief.html": {
      icon: "🏆", title: "2026 PVP SEASON 60 BRIEF",
      detail: "**PVP Season Intel:** Leaderboard Payouts, Tiers & Season Dates"
    },
    "2026-dec-operation-brief.html": {
      icon: "🔒", title: "DEC 2026 MAIN OPERATION BRIEF",
      detail: "**Upcoming Main Event:** Pre-Release Schedule & Holding Brief"
    },
    "asset-matchup.html": {
      icon: "🎯", title: "ASSET MATCHUP SIMULATOR & THREAT RADAR",
      detail: "**Combat Radar:** 2× Counter-Armor, Range Advantage & Best Workshop Advisor"
    },
    "event-calculator.html": {
      icon: "🧮", title: "MULTI-EVENT XP & STORE CALCULATOR",
      detail: "**Alliance Requisition Planner:** Operations, Holdout, Sector Breach & Skirmish"
    },
    "asset-briefs.html": {
      icon: "🛡️", title: "WATCHTOWER ASSET BRIEFS DATABASE",
      detail: "**Full 40-Lvl Reports:** Stats, Talents, Workshops, Warpaints & Side-by-Side Compare"
    },
    "building-briefs.html": {
      icon: "🏗️", title: "BUILDING BRIEFS — BASE INFRASTRUCTURE",
      detail: "**Tactical Building Data:** Upgrade Levels, HP, Ranges & Requirements"
    },
    "agency-contractors.html": {
      icon: "🕵️", title: "AGENCY CONTRACTORS INTEL",
      detail: "**Contractor Profiles:** Active Agents, Perks & Deployment Intel"
    },
    "faction-intel.html": {
      icon: "🏛️", title: "FACTION INTEL & ROSTERS",
      detail: "**All Factions:** Sentinels, Equinox, Corpus, Rangers, Vortex & Retaliators"
    },
    "damage-type.html": {
      icon: "📊", title: "3×3 DAMAGE & ARMOR COUNTER MATRIX",
      detail: "**Combat Multipliers:** Burst / Sustain / Area vs Light / Medium / Heavy Armor"
    },
    "platoon-guide.html": {
      icon: "🪖", title: "PLATOON GUIDE & FORMATIONS",
      detail: "**Tactical Loadouts:** Proven Platoon Synergies & Roles"
    },
    "base-defense-planning.html": {
      icon: "🧱", title: "BASE DEFENSE PLANNING",
      detail: "**Defensive Layouts:** Turret Coverage, Traps & Garrison Strategy"
    },
    "cc22-upgrade-path.html": {
      icon: "⬆️", title: "CC22 UPGRADE PATH",
      detail: "**Command Center 22:** Full Prerequisite Tree, Costs & Timers"
    },
    "cc-22-pre-release.html": {
      icon: "📡", title: "CC22 PRE-RELEASE INTEL",
      detail: "**Preview Intel:** Upcoming CC22 Unlocks & Base Changes"
    },
    "event-calendar.html": {
      icon: "📅", title: "2026 WAR COMMANDER EVENT CALENDAR",
      detail: "**Full Year Schedule:** Operations, Holdout, Sector Breach & Skirmish Dates"
    },
    "sector-status-sheet.html": {
      icon: "🗺️", title: "SECTOR STATUS SHEET",
      detail: "**Live Sector Tracking:** Alliance Sector Intel & Map Status"
    },
    "video-recon.html": {
      icon: "🎥", title: "VIDEO RECON — CREATOR GUIDES",
      detail: "**Community Recon:** Latest Walkthroughs, Base Hits & Event Guides"
    },
    "keyboard-commands.html": {
      icon: "⌨️", title: "WAR COMMANDER KEYBOARD COMMANDS",
      detail: "**Hotkeys Reference:** Micro Shortcuts & Combat Controls"
    },
    "whats-broken.html": {
      icon: "🐛", title: "WHAT'S BROKEN — DEFECT TRACKER",
      detail: "**Active Bug Log:** Known Game Issues, Workarounds & Fix Status"
    },
    "report-war-crimes.html": {
      icon: "🚨", title: "REPORT WAR CRIMES",
      detail: "**Alliance Intake:** Submit Incident Reports & Evidence"
    },
    "vault-event-history.html": {
      icon: "🗄️", title: "EVENT VAULT & ARCHIVE HISTORY",
      detail: "**Historical Archive:** Past 2026 Event Briefs & Store Logs"
    }
  };

  function getCurrentFileName() {
    try {
      const p = decodeURIComponent(window.location.pathname || "").replace(/\\/g, "/");
      const seg = p.split("/").filter(Boolean).pop() || "index.html";
      return seg.toLowerCase();
    } catch (e) {
      return "index.html";
    }
  }

  function buildStandardPayloads(cfg) {
    const file = String(cfg.file || getCurrentFileName()).replace(/^\.\//, "");
    const pageUrl = cfg.pageUrl || (HUB_BASE + file);
    const icon = cfg.icon || "📡";
    const title = String(cfg.title || document.title || "WATCHTOWER DATA HUB").replace(/^\[?-WTR-\]?\s*/i, "").trim();
    const detail = cfg.detail || "";
    const extras = Array.isArray(cfg.extraLinks) ? cfg.extraLinks : [];

    const discord = [
      `### ${icon} [-WTR-] ${title}`,
      ...(detail ? [`> ${detail}`] : []),
      `🔗 **Open Page:** ${pageUrl}`,
      ...extras.map(ex => `${ex.icon || "🔗"} **${ex.label}:** <${ex.url}>`)
    ].join("\n");

    const facebook = [
      `${icon} [-WTR-] ${title}`,
      ...(detail ? [`📌 ${detail.replace(/\*\*/g, "")}`] : []),
      `🔗 Direct Link: ${pageUrl}`,
      ...extras.map(ex => `${ex.icon || "🔗"} ${ex.label}: ${ex.url}`),
      "",
      "#WarCommander #WatchToweR #HighAnxietyLabs"
    ].join("\n");

    const steam = [
      `[img]${WTR_BADGE_REMOTE}[/img]`,
      `[h3]${icon} [-WTR-] ${title}[/h3]`,
      "[list]",
      ...(detail ? [`  [*] ${detail.replace(/\*\*([^*]+)\*\*/g, "[b]$1[/b]")}`] : []),
      `  [*] 🔗 [url=${pageUrl}]Open ${title}[/url]`,
      ...extras.map(ex => `  [*] ${ex.icon || "🔗"} [url=${ex.url}]${ex.label}[/url]`),
      "[/list]"
    ].join("\n");

    return {
      title,
      subtitle: `${file} • Discord • Facebook • Steam • Page Link`,
      pageUrl,
      discord,
      facebook,
      steam
    };
  }

  function resolvePageLink(opts) {
    if (opts && opts.pageUrl) return String(opts.pageUrl).trim();
    const combined = `${opts.discord || ""}\n${opts.facebook || ""}`;
    const m = combined.match(/https:\/\/highanxiety-labs\.github\.io\/watchtower-data-hub\/[^\s<>\]"']+/i);
    if (m && m[0] && !/assets\/images\//i.test(m[0])) return m[0];
    try {
      if (/^https?:/i.test(window.location.href)) return window.location.href;
    } catch (e) {}
    return HUB_BASE;
  }

  window.WTRSocialShare = {
    LOGO_URL: WTR_LOGO_REMOTE,
    LOGO_BADGE_URL: WTR_BADGE_REMOTE,
    PAGE_CATALOG: PAGE_CATALOG,
    openPage: function(fileOrOpts) {
      let cfg = {};
      if (typeof fileOrOpts === "string") {
        const cleanFile = fileOrOpts.replace(/^https?:\/\/[^/]+\/watchtower-data-hub\//i, "").replace(/^\.\//, "");
        const baseFile = cleanFile.split("?")[0].split("#")[0].toLowerCase();
        const cat = PAGE_CATALOG[baseFile] || {};
        cfg = Object.assign({}, cat, { file: cleanFile, pageUrl: HUB_BASE + cleanFile });
      } else if (fileOrOpts && typeof fileOrOpts === "object") {
        const baseFile = String(fileOrOpts.file || getCurrentFileName()).split("?")[0].toLowerCase();
        cfg = Object.assign({}, PAGE_CATALOG[baseFile] || {}, fileOrOpts);
      } else {
        const f = getCurrentFileName();
        cfg = Object.assign({}, PAGE_CATALOG[f] || {}, { file: f });
      }
      const built = buildStandardPayloads(cfg);
      window.WTRSocialShare.open(built);
    },
    open: function(opts) {
      const el = ensureModal();
      const steamFixed = String(opts.steam || "").replace(/wtr-logo(?:-badge)?\.png/gi, "ha-logo-badge.png");
      currentPayloads = {
        discord: opts.discord || "",
        facebook: opts.facebook || "",
        steam: steamFixed,
        link: resolvePageLink(opts)
      };
      currentMeta = {
        title: opts.title || "SHARE WATCHTOWER BRIEF",
        subtitle: opts.subtitle || "Discord Markdown • Facebook Plain Text • Steam BBCode"
      };
      const titleEl = el.querySelector("#wtrShareModalTitle");
      if (titleEl) titleEl.textContent = currentMeta.title;
      const subEl = el.querySelector("#wtrShareModalSub");
      if (subEl) subEl.textContent = currentMeta.subtitle;
      switchFormat(opts.initialFormat || opts.defaultFormat || "discord");
      el.classList.add("open");
      requestAnimationFrame(syncShareLogoToTextHeight);
    }
  };

  function isInsideActiveModuleViewport() {
    try {
      if (window.self !== window.top) {
        if (window.frameElement && window.frameElement.id === "inlineViewportIframe") return true;
        if (window.parent && window.parent.document && window.parent.document.getElementById("popoutShareBtn")) return true;
      }
    } catch (e) {}
    return false;
  }

  function mountViewportHeaderToggleIfNeeded() {
    if (!document.body || document.getElementById("wtrVpHdrToggleBtn")) return;
    const hdrSel = ".class-bar-top, .hero-banner, .gallery-hero-banner, .hero-header, .vault-header, header.event-header, .brief-card > .header, .terminal-frame > .header, .report-header";
    if (!document.querySelector(hdrSel)) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "wtrVpHdrToggleBtn";
    btn.className = "wtr-vp-hdr-toggle";
    btn.title = "Toggle full page header (auto-collapsed inside Hub viewport; always shown on Pop-Out)";
    btn.textContent = "▾ SHOW HEADER";
    btn.addEventListener("click", () => {
      const exp = document.body.classList.toggle("wtr-hdr-expanded");
      btn.textContent = exp ? "▴ HIDE HEADER" : "▾ SHOW HEADER";
    });
    document.body.appendChild(btn);
  }

  function autoMountShareButtonIfRequested() {
    if (isInsideActiveModuleViewport()) {
      if (document.body) {
        document.body.classList.add("wtr-in-viewport");
        mountViewportHeaderToggleIfNeeded();
      }
      return;
    }
    const scripts = document.querySelectorAll('script[src*="wtr-social-share.js"]');
    let autoRequested = false;
    scripts.forEach(s => {
      if (s.getAttribute("data-wtr-auto-share") === "true") autoRequested = true;
    });
    if (!autoRequested) return;
    if (document.querySelector(".wtr-sbtn-share") || document.getElementById("wtrAutoShareDock")) return;
    const dock = document.createElement("div");
    dock.id = "wtrAutoShareDock";
    dock.className = "wtr-auto-share-dock";
    dock.innerHTML = `<button type="button" class="wtr-sbtn wtr-sbtn-share" title="Share this page (Discord, Facebook, Steam &amp; Direct Link)">🔗 SHARE THIS PAGE</button>`;
    dock.querySelector("button").addEventListener("click", () => {
      window.WTRSocialShare.openPage(window.WTR_SHARE_CONFIG || getCurrentFileName());
    });
    document.body.appendChild(dock);
  }

  window.toggleEventBriefTabLock = function(storageKey) {
    const unlocked = document.body.classList.toggle("sb-tabs-unlocked");
    const btn = document.getElementById("btnToggleTabLock");
    if (btn) {
      btn.classList.toggle("is-unlocked", unlocked);
      btn.textContent = unlocked ? "🔓 UNLOCKED" : "🔒 LOCKED";
      btn.title = unlocked
        ? "Tabs unlocked (scrolling freely with page) — click to Lock tabs at top"
        : "Tabs locked at top while scrolling — click to Unlock full page scroll";
    }
    if (storageKey) {
      try { localStorage.setItem(storageKey, unlocked ? "1" : "0"); } catch (e) {}
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMountShareButtonIfRequested);
  } else {
    autoMountShareButtonIfRequested();
  }
})();
