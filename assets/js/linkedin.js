/**
 * Standalone LinkedIn Feed Page Controller (linkedin.html)
 * Authentic LinkedIn post layout — zero Like/Comment/Repost/Send bar,
 * click outer blank margin to return to index.html.
 */
(function () {
  let activeFilter = "all";
  const expandedPosts = {};
  const translatedPosts = {};

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatLiBody(copy, hashtags) {
    const linked = escapeHtml(copy).replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener" style="color:#0a66c2;font-weight:600;text-decoration:none;">$1</a>'
    );
    const tagHtml = hashtags
      ? `\n\n<span class="li-hashtag">${escapeHtml(hashtags)}</span>`
      : "";
    return linked + tagHtml;
  }

  function uiText() {
    const isEn = window.I18N && window.I18N.getLang() === "en";
    return isEn
      ? {
          back: "← Back",
          label: "Click outside to return",
          all: "All",
          image: "Image",
          video: "Video"
        }
      : {
          back: "← 返回",
          label: "点击空白处返回",
          all: "全部",
          image: "图文",
          video: "视频"
        };
  }

  function renderHeader() {
    const t = uiText();
    const backEl = document.getElementById("li-back-link");
    const labelEl = document.getElementById("li-topbar-label");
    if (backEl) backEl.textContent = t.back;
    if (labelEl) labelEl.textContent = t.label;
    const fg = document.getElementById("li-filter-group");
    if (fg) fg.innerHTML = "";
  }

  function renderBrandCard() {
    const b = window.LINKEDIN_DATA && window.LINKEDIN_DATA.brand;
    if (!b) return;
    const note = window.I18N ? window.I18N.pick(b.note) : b.note.zh;
    const logoHtml = b.avatar
      ? `<img src="${escapeHtml(b.avatar)}" alt="${escapeHtml(
          b.name
        )}" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:8px;">`
      : escapeHtml(b.initials);

    document.getElementById("li-brand-card").innerHTML = `
      <div class="li-brand-banner">
        <svg viewBox="0 0 580 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <line x1="0" y1="22" x2="580" y2="22" stroke="#FFFFFF" stroke-width="0.6"/>
          <line x1="0" y1="45" x2="580" y2="45" stroke="#FFFFFF" stroke-width="0.6"/>
          <line x1="116" y1="0" x2="116" y2="68" stroke="#FFFFFF" stroke-width="0.6"/>
          <line x1="232" y1="0" x2="232" y2="68" stroke="#FFFFFF" stroke-width="0.6"/>
          <line x1="348" y1="0" x2="348" y2="68" stroke="#FFFFFF" stroke-width="0.6"/>
          <line x1="464" y1="0" x2="464" y2="68" stroke="#FFFFFF" stroke-width="0.6"/>
        </svg>
      </div>
      <div class="li-brand-body">
        <div class="li-brand-logo" style="padding:0;overflow:hidden;">${logoHtml}</div>
        <div class="li-brand-name">${escapeHtml(b.name)}</div>
        <div class="li-brand-sub">${escapeHtml(b.subtitle)}</div>
        <div class="li-brand-note">${escapeHtml(note)}</div>
      </div>
    `;
  }

  function renderPosts() {
    const b = window.LINKEDIN_DATA.brand;
    const posts = window.LINKEDIN_DATA.posts || [];
    const pick = window.I18N ? window.I18N.pick : (o) => (typeof o === "string" ? o : o.zh || "");

    const visible =
      activeFilter === "all" ? posts : posts.filter((p) => p.type === activeFilter);

    const avatarHtml = b.avatar
      ? `<img src="${escapeHtml(b.avatar)}" alt="${escapeHtml(
          b.author
        )}" style="width:48px;height:48px;border-radius:4px;object-fit:cover;border:1px solid rgba(0,0,0,0.08);flex-shrink:0;">`
      : `<div class="li-avatar">${escapeHtml(b.initials)}</div>`;

    const isZhMode = !window.I18N || window.I18N.getLang() === "zh";

    const wrap = document.getElementById("li-posts-wrap");
    wrap.innerHTML = visible
      .map((post) => {
        const showTrans = isZhMode && !!translatedPosts[post.id] && !!post.zhCopy;
        const activeCopy = showTrans ? post.zhCopy : post.copy;
        const isLong = (activeCopy || "").length > (showTrans ? 110 : 220);
        const isExpanded = !!expandedPosts[post.id] || !isLong;
        let mediaHtml = "";

        if (post.type === "video") {
          if (post.videoSrc) {
            mediaHtml = `<video class="li-real-video" src="${escapeHtml(
              post.videoSrc
            )}" poster="${escapeHtml(post.posterSrc || "")}" controls playsinline preload="metadata"></video>`;
          } else {
            mediaHtml = `
              <a href="${escapeHtml(post.url || "#")}" target="_blank" rel="noopener" style="position:relative;display:block;background:#000;text-decoration:none;overflow:hidden;">
                <img src="${escapeHtml(post.posterSrc || "")}" alt="${escapeHtml(
              post.imageAlt || "LinkedIn video"
            )}" style="width:100%;height:auto;display:block;" loading="lazy">
                <span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.18);">
                  <span style="width:56px;height:56px;border-radius:50%;background:rgba(0,0,0,0.68);border:2px solid rgba(255,255,255,0.9);color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;padding-left:3px;">▶</span>
                </span>
                ${
                  post.durationLabel
                    ? `<span class="font-mono" style="position:absolute;right:12px;bottom:12px;background:rgba(0,0,0,0.78);color:#fff;font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:4px;">${escapeHtml(
                        post.durationLabel
                      )}</span>`
                    : ""
                }
              </a>`;
          }
        } else if (post.type === "image" && post.imageSrc) {
          mediaHtml = `<img class="li-image-real" src="${escapeHtml(
            post.imageSrc
          )}" alt="${escapeHtml(post.imageAlt || "LinkedIn post image")}" loading="lazy">`;
        }

        return `
          <article class="li-post-card" data-li-type="${escapeHtml(post.type)}" style="border-radius:8px;">
            <div class="li-post-head" style="align-items:center;">
              <div class="li-post-author-row" style="align-items:center;">
                ${avatarHtml}
                <div>
                  <a href="${escapeHtml(
                    post.url || "#"
                  )}" target="_blank" rel="noopener" class="li-author-name" style="text-decoration:none;display:block;">${escapeHtml(
          b.author
        )}</a>
                  <div class="li-author-industry">${escapeHtml(b.industry)}</div>
                </div>
              </div>
              ${
                post.url
                  ? `<a href="${escapeHtml(
                      post.url
                    )}" target="_blank" rel="noopener" title="LinkedIn" style="color:rgba(0,0,0,0.45);text-decoration:none;font-size:14px;padding:4px 6px;">↗</a>`
                  : ""
              }
            </div>

            <div class="li-post-copy-wrap">
              <div id="li-text-${post.id}" class="li-post-copy ${
          isExpanded ? "" : "li-clamp-3"
        }">${formatLiBody(activeCopy, post.hashtags)}</div>
              <div style="display:flex;align-items:center;gap:14px;margin-top:6px;flex-wrap:wrap;">
                ${
                  isLong
                    ? `<button type="button" onclick="window.LinkedInApp.toggleExpand('${
                        post.id
                      }', this)" class="li-expand-btn" style="margin-top:0;">${
                        isExpanded ? (isZhMode ? "收起" : "show less") : isZhMode ? "...更多" : "...more"
                      }</button>`
                    : ""
                }
                ${
                  isZhMode && post.zhCopy
                    ? `<button type="button" onclick="window.LinkedInApp.toggleTranslate('${
                        post.id
                      }')" style="border:0;background:none;padding:0;color:#0a66c2;font-size:13px;font-weight:600;cursor:pointer;">${
                        showTrans ? "显示原文" : "显示译文"
                      }</button>`
                    : ""
                }
              </div>
            </div>

            ${mediaHtml}
          </article>
        `;
      })
      .join("");
  }

  function toggleExpand(postId, btn) {
    const el = document.getElementById(`li-text-${postId}`);
    if (!el) return;
    expandedPosts[postId] = !expandedPosts[postId];
    el.classList.toggle("li-clamp-3", !expandedPosts[postId]);
    const isZh = !window.I18N || window.I18N.getLang() === "zh";
    btn.textContent = expandedPosts[postId]
      ? isZh
        ? "收起"
        : "show less"
      : isZh
      ? "...更多"
      : "...more";
  }

  function toggleTranslate(postId) {
    translatedPosts[postId] = !translatedPosts[postId];
    if (translatedPosts[postId]) expandedPosts[postId] = true;
    renderPosts();
  }

  function filter(type) {
    activeFilter = type;
    renderHeader();
    renderPosts();
  }

  function renderAll() {
    renderHeader();
    renderBrandCard();
    renderPosts();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    if (window.I18N) {
      window.I18N.onLangChange(renderAll);
    }
    document.body.addEventListener("click", (e) => {
      if (!e.target.closest(".li-feed-container") && !e.target.closest(".li-topbar")) {
        window.location.href = "./index.html";
      }
    });
  });

  window.LinkedInApp = {
    filter,
    toggleExpand,
    toggleTranslate
  };
})();
