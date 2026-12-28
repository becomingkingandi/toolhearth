/* Every ad on ToolHearth. Change the list below, or put a network tag in place of render(). */
(function () {
  var ADS = [
    { name: "Nyvolz", head: "Teach what you know.", copy: "Host your course, take payments and give students an AI coach, all in one login.", cta: "See Nyvolz", url: "https://www.nyvolz.com/" },
    { name: "PLR Shipped", head: "Finished ebooks, ready for your name.", copy: "Private label titles you can rebrand and sell as your own.", cta: "See the books", url: "https://plrshipped.com/" },
    { name: "Trovlr", head: "Going somewhere?", copy: "Which tickets to book early, where to stay and how to find a fair fare.", cta: "Read Trovlr", url: "https://trovlr.com/destinations" }
  ];
  var css = ".th-ad{max-width:1080px;margin:28px auto;padding:16px 22px 18px;border:1px solid #DDD7CC;border-radius:22px;background:#fff;color:#111113;font-size:15.5px;line-height:1.45;box-sizing:border-box}.th-ad span,.th-ad small{display:block;font-size:13px;color:#5F5A52}.th-ad a{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 24px;padding:8px 0 10px;color:inherit;text-decoration:none}.th-ad strong{display:block;font-size:20px;line-height:1.25;letter-spacing:-.01em}.th-ad b{font-weight:600;padding:11px 18px;border-radius:999px;background:#111113;color:#fff;white-space:nowrap}.th-ad a:focus-visible{outline:3px solid #80540F;outline-offset:3px}@media(max-width:1120px){.th-ad{margin-left:16px;margin-right:16px}}";
  css += ".th-ad.top{margin:14px 0 24px;padding:10px 20px 12px;border-radius:18px;max-width:none}.th-ad.top a{padding:4px 0;flex-wrap:nowrap}.th-ad.top strong{font-size:17px}.th-ad.top b{padding:9px 16px}.th-ad-row{background:#E9E4DA;padding:22px clamp(22px,3.6vw,52px) 0}.th-ad-row .th-ad{margin:0 auto}@media(max-width:640px){.th-ad.top{padding:8px 14px 10px}.th-ad.top em{display:none}}";
  var page = location.pathname.replace(/\.html$/, "");
  if (/privacy|terms|contact|about|404/.test(page)) return;
  var next = 7; for (var i = 0; i < page.length; i++) next = (next * 31 + page.charCodeAt(i)) >>> 0;
  // Each call takes the next ad in the list, so a page never shows the same one twice.
  function render(kind) {
    var a = ADS[next++ % ADS.length], box = document.createElement("aside");
    box.className = "th-ad" + (kind ? " " + kind : ""); box.setAttribute("aria-label", "Advertisement");
    box.innerHTML = '<span>Advertisement</span><a href="' + a.url + '" rel="sponsored noopener"><div><strong>' + a.head + "</strong> <em>" + a.copy + "</em></div><b>" + a.cta + "</b></a><small>" + a.name + " and ToolHearth are both 3787 McCree companies.</small>";
    return box;
  }
  var s = document.createElement("style"); s.textContent = css + ".th-ad em{font-style:normal}"; document.head.appendChild(s);
  if (page === "/" || page === "/index") {
    // Front page: one between the headline and the tool list, one after the list.
    var tools = document.getElementById("tools"); if (!tools) return;
    var row = document.createElement("div"); row.className = "th-ad-row"; row.appendChild(render("top"));
    tools.insertAdjacentElement("beforebegin", row); tools.insertAdjacentElement("afterend", render());
    return;
  }
  // Every other page: one at the top, one halfway through long articles, one at the end.
  var spot = document.querySelector(".tool-content") || document.querySelector("article") || document.querySelector("main");
  if (!spot) return;
  spot.insertAdjacentElement("beforebegin", render("top"));
  var heads = /^\/blog\/./.test(page) || /ai-tools-for-small-business/.test(page) ? spot.querySelectorAll("h2") : [];
  if (heads.length > 3) heads[Math.floor(heads.length / 2)].insertAdjacentElement("beforebegin", render());
  spot.insertAdjacentElement("afterend", render());
})();
