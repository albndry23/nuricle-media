/* >>> NURICLE-VIDEOS START — product video circles + player (no third-party app). Delete this block to remove. */
(function () {
  if (window.__NVID) return; window.__NVID = 1;
  if (/[?&]nvid=off/.test(location.search)) return;

  // Video host (our own). Each entry: [video URL, cover URL].
  var BASE = window.__NVID_BASE || "https://albndry23.github.io/nuricle-media/";
  var V = {
    "PRIMING-GRIP-DOSE": [
      ["01M3AEP54YD379CGAR7S3HWTZ2"],
      ["01M3A7M78G8EZRYKE8VB1KEJGJ"]
    ]
  };
  function src(id) { return window.__NVID_SRC ? window.__NVID_SRC(id) : BASE + id + ".mp4"; }
  function cover(id) { return window.__NVID_COVER ? window.__NVID_COVER(id) : BASE + id + ".jpg"; }

  var m = location.pathname.match(/\/products\/([^\/?#]+)/); if (!m) return;
  var slug = decodeURIComponent(m[1]);
  var key = Object.keys(V).filter(function (k) { return k.toLowerCase() === slug.toLowerCase(); })[0];
  if (!key || !V[key].length) return;
  var list = V[key];
  var EN = /^en/i.test(document.documentElement.lang || "");

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
  var SND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
  var MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* ---------- circles ---------- */
  function circles() {
    var row = el("div", "nvid-row");
    row.setAttribute("role", "list");
    list.forEach(function (v, i) {
      var b = el("button", "nvid-dot");
      b.type = "button"; b.setAttribute("role", "listitem");
      b.setAttribute("aria-label", (EN ? "Play video " : "تشغيل الفيديو ") + (i + 1));
      b.innerHTML = '<span class="nvid-dot__img"><img src="' + cover(v[0]) + '" alt="" loading="lazy" decoding="async"></span><span class="nvid-dot__play">' + PLAY + '</span>';
      b.addEventListener("click", function () { open(i); });
      b.querySelector("img").addEventListener("error", function () { b.remove(); if (!row.children.length) row.remove(); });
      row.appendChild(b);
    });
    return row;
  }

  /* ---------- player ---------- */
  var ov, track, muted = false, cur = -1, product = null;
  function open(i) {
    if (!ov) build();
    document.documentElement.classList.add("nvid-lock");
    ov.hidden = false;
    try { history.pushState({ nvid: 1 }, ""); } catch (e) {}
    requestAnimationFrame(function () {
      track.scrollTo({ top: i * track.clientHeight, behavior: "instant" });
      activate(i, true);
    });
  }
  function close(fromPop) {
    if (!ov || ov.hidden) return;
    [].forEach.call(track.querySelectorAll("video"), function (v) { v.pause(); });
    ov.hidden = true; cur = -1;
    document.documentElement.classList.remove("nvid-lock");
    if (!fromPop) { try { if (history.state && history.state.nvid) history.back(); } catch (e) {} }
  }
  function activate(i, force) {
    if (i === cur && !force) return;
    cur = i;
    [].forEach.call(track.children, function (s, n) {
      var v = s.querySelector("video");
      if (n === i) {
        if (!v.getAttribute("src")) v.setAttribute("src", src(list[n][0]));
        v.muted = muted; v.currentTime = 0;
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () { v.muted = muted = true; syncMute(); v.play().catch(function () {}); });
      } else {
        v.pause();
        // keep the next one warm, drop far ones
        if (Math.abs(n - i) === 1 && !v.getAttribute("src")) { v.preload = "metadata"; v.setAttribute("src", src(list[n][0])); }
      }
    });
  }
  function syncMute() { if (ov) ov.querySelector(".nvid-mute").innerHTML = muted ? MUTE : SND; }
  function build() {
    ov = el("div", "nvid-ov"); ov.hidden = true;
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    track = el("div", "nvid-track");
    list.forEach(function (v, k) {
      var s = el("div", "nvid-slide"), segs = "";
      for (var j = 0; j < list.length; j++) segs += '<span' + (j < k ? ' class="is-done"' : '') + '><i></i></span>';
      s.innerHTML = '<div class="nvid-frame"><video playsinline webkit-playsinline preload="none" loop poster="' + cover(v[0]) + '"></video><div class="nvid-bar">' + segs + '</div></div>';
      var vid = s.querySelector("video"), bar = s.querySelectorAll(".nvid-bar i")[k];
      vid.addEventListener("timeupdate", function () { if (vid.duration) bar.style.width = (vid.currentTime / vid.duration * 100) + "%"; });
      vid.addEventListener("click", function () { vid.paused ? vid.play() : vid.pause(); });
      vid.addEventListener("error", function () { if (vid.getAttribute("src")) close(false); });
      track.appendChild(s);
    });
    var top = el("div", "nvid-top");
    var mb = el("button", "nvid-btn nvid-mute"); mb.type = "button"; mb.setAttribute("aria-label", EN ? "Sound" : "الصوت");
    var cb = el("button", "nvid-btn nvid-close", X); cb.type = "button"; cb.setAttribute("aria-label", EN ? "Close" : "إغلاق");
    top.appendChild(cb); top.appendChild(mb);
    ov.appendChild(track); ov.appendChild(top);
    if (product) ov.appendChild(card(product));
    document.body.appendChild(ov);
    syncMute();
    mb.addEventListener("click", function () { muted = !muted; var v = track.children[cur] && track.children[cur].querySelector("video"); if (v) v.muted = muted; syncMute(); });
    cb.addEventListener("click", function () { close(false); });
    var t; track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(function () { activate(Math.round(track.scrollTop / track.clientHeight)); }, 90); }, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (ov.hidden) return;
      if (e.key === "Escape") close(false);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); var n = Math.max(0, Math.min(list.length - 1, cur + (e.key === "ArrowDown" ? 1 : -1))); track.scrollTo({ top: n * track.clientHeight, behavior: "smooth" }); }
    });
    window.addEventListener("popstate", function () { close(true); });
  }

  /* ---------- product card inside the player (name + real price from Zid) ---------- */
  function money(n) { var v = Number(n); return (v % 1 ? v.toFixed(2) : String(v)) + (EN ? " SAR" : " ر.س"); }
  function card(p) {
    var c = el("div", "nvid-card");
    var img = (p.main_image && p.main_image.image && (p.main_image.image.small || p.main_image.image.medium)) || "";
    var sale = p.sale_price != null && Number(p.sale_price) < Number(p.price);
    var inStock = p.in_stock !== false && (p.is_infinite || Number(p.quantity) > 0);
    c.innerHTML = (img ? '<img src="' + img + '" alt="">' : "") +
      '<div class="nvid-card__t"><b></b><span>' + money(sale ? p.sale_price : p.price) + (sale ? ' <del>' + money(p.price) + '</del>' : "") + '</span></div>' +
      (inStock ? '<button type="button" class="nvid-add"></button>' : "");
    c.querySelector("b").textContent = p.name;
    var add = c.querySelector(".nvid-add");
    if (add) {
      add.textContent = EN ? "Add to cart" : "أضف للسلة";
      add.addEventListener("click", function () {
        add.disabled = true; var done = function () { add.disabled = false; };
        if (typeof window.addToCart === "function") window.addToCart(p.id, 1, function (r) { if (r && !r.error && typeof window.AddToCartNotification === "function") { close(false); window.AddToCartNotification(r); } done(); });
        else if (window.zid && zid.cart && zid.cart.addProduct) zid.cart.addProduct({ product_id: p.id, quantity: 1 }).then(done, done);
        else done();
      });
    }
    return c;
  }

  /* ---------- place under the payment/installments block ---------- */
  function place() {
    var anchor = document.querySelector(".product-info-block .block-payments-widget") ||
                 document.querySelector(".product-info-block .loyalty-points-widget") ||
                 document.querySelector(".product-info-block .product-data");
    if (!anchor || document.querySelector(".nvid-row")) return !!anchor;
    anchor.parentNode.insertBefore(circles(), anchor.nextSibling);
    return true;
  }
  var t0 = Date.now();
  (function tryPlace() { if (!place() && Date.now() - t0 < 15000) setTimeout(tryPlace, 250); })();

  fetch("/api/v1/products/" + encodeURIComponent(slug), { credentials: "same-origin", headers: { Accept: "application/json", "Accept-Language": EN ? "en" : "ar" } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { var p = d && (d.product || d); if (p && p.id && p.price != null) { product = p; if (ov) ov.appendChild(card(p)); } })
    .catch(function () {});
})();
/* <<< NURICLE-VIDEOS END */
