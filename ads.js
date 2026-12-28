/* Every ad on ToolHearth. Change the list below, or put a network tag in place of render(). */
(function () {
  var ADS = [
    { name: "Nyvolz", head: "Teach what you know.", copy: "Host your course, take payments and give students an AI coach, all in one login.", cta: "See Nyvolz", url: "https://www.nyvolz.com/" },
    { name: "PLR Shipped", head: "Finished ebooks, ready for your name.", copy: "Private label titles you can rebrand and sell as your own.", cta: "See the books", url: "https://plrshipped.com/" },
    { name: "Trovlr", head: "Going somewhere?", copy: "Which tickets to book early, where to stay and how to find a fair fare.", cta: "Read Trovlr", url: "https://trovlr.com/destinations" }
  ];
  var css = ".th-ad{max-width:1080px;margin:28px auto;padding:16px 22px 18px;border:1px solid #DDD7CC;border-radius:22px;background:#fff;color:#111113;font-size:15.5px;line-height:1.45;box-sizing:border-box}.th-ad span,.th-ad small{display:block;font-size:13px;color:#5F5A52}.th-ad a{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 24px;padding:8px 0 10px;color:inherit;text-decoration:none}.th-ad strong{display:block;font-size:20px;line-height:1.25;letter-spacing:-.01em}.th-ad b{font-weight:600;padding:11px 18px;border-radius:999px;background:#111113;color:#fff;white-space:nowrap}.th-ad a:focus-visible{outline:3px solid #80540F;outline-offset:3px}@media(max-width:1120px){.th-ad{margin-left:16px;margin-right:16px}}";
  function render(seed) {
    var n = 7; for (var i = 0; i < seed.length; i++) n = (n * 31 + seed.charCodeAt(i)) >>> 0;
    var a = ADS[n % ADS.length], box = document.createElement("aside");
    box.className = "th-ad"; box.setAttribute("aria-label", "Advertisement");
    box.innerHTML = '<span>Advertisement</span><a href="' + a.url + '" rel="sponsored noopener"><div><strong>' + a.head + "</strong>" + a.copy + "</div><b>" + a.cta + "</b></a><small>" + a.name + " and ToolHearth are both 3787 McCree companies.</small>";
    return box;
  }
  var page = location.pathname.replace(/\.html$/, "");
  if (/privacy|terms|contact|about|404/.test(page)) return;
  var home = page === "/" || page === "/index";
  var spot = home ? document.getElementById("tools") : document.querySelector(".tool-content") || document.querySelector("article") || document.querySelector("main");
  if (!spot) return;
  var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
  spot.insertAdjacentElement("afterend", render(page));
})();
