/* >>> NURICLE-VIDEOS START — product video circles + player (no third-party app). Delete this block to remove. */
(function () {
  if (window.__NVID) return; window.__NVID = 1;
  if (/[?&]nvid=off/.test(location.search)) return;

  // Video host (our own). Each entry: [video URL, cover URL].
  var BASE = window.__NVID_BASE || "https://albndry23.github.io/nuricle-media/";
  var V = {
    "PRIMING-GRIP-DOSE": [["01M3AEP54YD379CGAR7S3HWTZ2"], ["01M3A7M78G8EZRYKE8VB1KEJGJ"]],
    "BOOSTING-DOSE": [["01M3A92RM2D8YG3CVXMR0ARZ5D"], ["01M3B5BNXSRX9F8YE47GAQVCX6"]],
    "RESCUE-DOSE": [["01M3BBC39G27M816K8QYH3Q7F5"], ["01M3AC9G2RDZ0SH0YG0NTJ9FY1"], ["01M3BC760KMR1P46PPDVA9NBVR"], ["01M3C4A7BJFV39DDGEDN3ACEZC"], ["01M3A8XRP64476NQ4H8FCC37DV"], ["01M3B61CM6VPJCRZG5G0S0KX37"], ["01M3B2HNTNHSHQ1RYFT9BREREX"], ["01M3ATFDE8HK3FWS6CGFCHN4TP"], ["01M3AE4ATEJKT8Z99SBTSCSFRS"], ["01M39TW6WEF3ZWCPBEED98HG4G"], ["01M3AP0ERFA64BG5FJSCDQ0VE6"]],
    "EXOSOME-DOSE": [["01M20QXY9TD8BAS7MA815EQWKC"], ["01M3AVB1W9KBW7DPBYMSRSQWDC"], ["01M3A8XRP64476NQ4H8FCC37DV"], ["01M3B2HNTNHSHQ1RYFT9BREREX"], ["01M3BQ4E35GPW8HB3TGDC2S7F0"], ["01M3B3PH3D5DFRA37AR2C4ZKZ2"], ["01M39ZGTY3C5ZGVYDGQXNG2GZK"]],
    "EXTREME-PDRN-DOSE": [["01M3AVTQTFP3FF4FM9VBN2DEKQ"], ["01M3BZBC6E1765E11EKS7PC7TT"], ["01M3AVB1W9KBW7DPBYMSRSQWDC"], ["01M3B61CM6VPJCRZG5G0S0KX37"], ["01M3AE4ATEJKT8Z99SBTSCSFRS"], ["01M3AZDSVQSV2N90EPB9HP7R9V"], ["01M3B9FW5SN4K1RPHR334MTXYH"], ["01M3BQMTS7ZXP5TSJ9RNPHXGKK"], ["01M3B3PH3D5DFRA37AR2C4ZKZ2"]],
    "__home": [["01M20R3WFYGVKHNG95SDRVJAZG"], ["01M3AVTQTFP3FF4FM9VBN2DEKQ", "EXTREME-PDRN-DOSE"], ["01M3BBC39G27M816K8QYH3Q7F5", "RESCUE-DOSE"], ["01M3BMWJBWW49J77P8KZ2D0STB"], ["01M3BS9FZW3B84EFGH2RHWBJSH"], ["01M3C0ZKPH2RDSB9SAQH5DF9R8"], ["01M3A07FKHF4M9A8MJGCH6RSAV"], ["01M3BK34BXX51YXZVSXY1BN66J"], ["01M3ACS402ZVQ41J6BZ0ZV6GEW"], ["01M3AM7VWYKSZ0XG4DWX9V9ABA"], ["01M3AV58M03RRA7SFYBKQE3Y7P"], ["01M3AM61R7CD11K1REZCA0BTVN"], ["01M3BH27JMH7RZVZK7ZYBHDE8H"], ["01M39XWPXK3ZNDXAD7239118D1"], ["01M3B8FG4XDZH1FKESVNAHWDRJ"], ["01M3ACR65S1ER32EMYB5PPFY6F"], ["01M3BZBC6E1765E11EKS7PC7TT", "EXTREME-PDRN-DOSE"], ["01M3A92RM2D8YG3CVXMR0ARZ5D", "BOOSTING-DOSE"], ["01M39YN7GME8G4CBCENTHS5XGV"]]
  };
  function src(id) { return window.__NVID_SRC ? window.__NVID_SRC(id) : BASE + id + ".mp4"; }
  function cover(id) { return window.__NVID_COVER ? window.__NVID_COVER(id) : BASE + id + ".jpg"; }

  var path = location.pathname.replace(/\/+$/, "");
  var HOME = /^(\/[a-z]{2}-[a-z]{2})?$/i.test(path);
  var m = path.match(/\/products\/([^\/?#]+)/);
  var slug = m ? decodeURIComponent(m[1]) : "";
  var key = HOME ? "__home" : Object.keys(V).filter(function (k) { return k !== "__home" && k.toLowerCase() === slug.toLowerCase(); })[0];
  if (!key || !V[key] || !V[key].length) return;
  var list = V[key];
  function prodOf(n) { return HOME ? (list[n][1] || "") : key; }
  var EN = /^en/i.test(document.documentElement.lang || "");

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
  var SND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
  var MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* ---------- circles ---------- */
  function circles() {
    var row = el("div", HOME ? "nvid-row nvid-row--cards" : "nvid-row");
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
  var ov, track, muted = false, cur = -1, cache = {};
  function getProduct(ps, cb) {
    if (cache[ps]) { if (cache[ps].id) cb(cache[ps]); else cache[ps].push(cb); return; }
    cache[ps] = [cb];
    fetch("/api/v1/products/" + encodeURIComponent(ps), { credentials: "same-origin", headers: { Accept: "application/json", "Accept-Language": EN ? "en" : "ar" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { var p = d && (d.product || d), q = cache[ps]; if (p && p.id && p.price != null) { cache[ps] = p; q.forEach(function (f) { f(p); }); } })
      .catch(function () {});
  }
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
      s.addEventListener("click", function (e) { if (e.target === s) close(false); });
      track.appendChild(s);
      var ps = prodOf(k); if (ps) getProduct(ps, function (p) { s.querySelector(".nvid-frame").appendChild(card(p)); });
    });
    var top = el("div", "nvid-top");
    var mb = el("button", "nvid-btn nvid-mute"); mb.type = "button"; mb.setAttribute("aria-label", EN ? "Sound" : "الصوت");
    var cb = el("button", "nvid-btn nvid-close", X); cb.type = "button"; cb.setAttribute("aria-label", EN ? "Close" : "إغلاق");
    top.appendChild(cb); top.appendChild(mb);
    ov.appendChild(track); ov.appendChild(top);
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
    if (HOME) { var u = p.html_url || ("/products/" + p.slug); c.querySelector("b").style.cursor = "pointer"; c.querySelector("b").addEventListener("click", function () { location.href = u; }); var im = c.querySelector("img"); if (im) im.addEventListener("click", function () { location.href = u; }); }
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

  /* ---------- place: product = under the price; home = old Tolstoy spot (after skin quiz) ---------- */
  function place() {
    if (document.querySelector(".nvid-row")) return true;
    if (HOME) {
      var wrap = el("section", "nvid-home");
      var q = document.querySelector("section.nsi-home"), tk = document.querySelector(".home > .text-ticker-section");
      var h = document.querySelector("#necto-launch") || document.querySelector("section.main-slider");
      if (q) q.parentNode.insertBefore(wrap, q.nextSibling);
      else if (tk) tk.parentNode.insertBefore(wrap, tk);
      else if (h && Date.now() - t0 > 6000) h.parentNode.insertBefore(wrap, h.nextSibling);
      else return false;
      wrap.appendChild(circles()); return true;
    }
    var pr = document.querySelector(".product-main-block .block-price-w");
    if (pr) {
      var pp = pr.parentElement, cs = pp && getComputedStyle(pp);
      if (cs && cs.display.indexOf("flex") > -1 && cs.flexDirection.indexOf("row") === 0) pr = pp;
      var r = circles(); r.classList.add("nvid-row--price"); pr.parentNode.insertBefore(r, pr.nextSibling); return true;
    }
    var anchor = document.querySelector(".product-info-block .block-payments-widget") ||
                 document.querySelector(".product-info-block .loyalty-points-widget") ||
                 document.querySelector(".product-info-block .product-data");
    if (!anchor) return false;
    anchor.parentNode.insertBefore(circles(), anchor.nextSibling);
    return true;
  }
  var t0 = Date.now();
  (function tryPlace() { if (!place() && Date.now() - t0 < 15000) setTimeout(tryPlace, 250); })();

})();
/* product card hover image (v5) */
(function () {
  if (window.__NHOV || /[?&]nvid=off/.test(location.search)) return; window.__NHOV = 1;
  var BASE = window.__NVID_BASE || "https://albndry23.github.io/nuricle-media/";
  var H = { "RESCUE-DOSE":1, "EXOSOME-DOSE":1, "BOOSTING-DOSE":1, "PRIMING-GRIP-DOSE":1, "EXTREME-PDRN-DOSE":1 };
  function scan() {
    var boxes = document.querySelectorAll(".product-box:not([data-nhov])");
    for (var i = 0; i < boxes.length; i++) {
      var b = boxes[i]; b.setAttribute("data-nhov", "1");
      var a = b.querySelector('a[href*="/products/"]'), m = a && a.getAttribute("href").match(/\/products\/([^/?#]+)/);
      var slug = m && decodeURIComponent(m[1]); if (!slug || !H[slug]) continue;
      var pic = a.querySelector(".pt-100"); if (!pic) continue;
      var d = document.createElement("div"); d.className = "nhov-img"; d.setAttribute("aria-hidden", "true");
      d.style.backgroundImage = 'url("' + BASE + "hover-" + slug + '.jpg")';
      pic.appendChild(d); b.classList.add("nhov");
    }
  }
  scan(); var n = 0, iv = setInterval(function () { scan(); if (++n > 40) clearInterval(iv); }, 500);
  if (window.MutationObserver) new MutationObserver(function () { scan(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
/* <<< NURICLE-VIDEOS END */
