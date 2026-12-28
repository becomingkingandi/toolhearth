/* Paid links on ToolHearth. When a program approves us, paste its tracked link in `link`.
   Every matching link on the comparison pages and the AI directory then switches over, is marked
   as sponsored, and the note at the top of the page changes from "not paid" to "affiliate links".
   Course platforms are left out on purpose: they compete with Nyvolz. */
(function () {
  var PARTNERS = [
    { site: "hubspot.com", link: "" },
    { site: "kit.com", link: "" },
    { site: "mailerlite.com", link: "" },
    { site: "brevo.com", link: "" },
    { site: "beehiiv.com", link: "" },
    { site: "pipedrive.com", link: "" },
    { site: "close.com", link: "" },
    { site: "jasper.ai", link: "" },
    { site: "grammarly.com", link: "" },
    { site: "canva.com", link: "" },
    { site: "descript.com", link: "" },
    { site: "adcreative.ai", link: "" },
    { site: "clickup.com", link: "" },
    { site: "notion.com", link: "" },
    { site: "notion.so", link: "" },
    { site: "siteground.com", link: "" },
    { site: "kinsta.com", link: "" },
    { site: "wpengine.com", link: "" },
    { site: "digitalocean.com", link: "" },
    { site: "nordvpn.com", link: "" },
    { site: "expressvpn.com", link: "" },
    { site: "protonvpn.com", link: "" }
  ].filter(function (p) { return /^https:\/\//.test(p.link); });
  var box = document.querySelector(".tool-content") || document.querySelector("article") || document.querySelector("main");
  if (!box || !PARTNERS.length) return;
  var paid = 0;
  box.querySelectorAll('a[href^="https://"]').forEach(function (a) {
    var p = PARTNERS.find(function (x) { return a.hostname === x.site || a.hostname.endsWith("." + x.site); });
    if (!p) return;
    a.href = p.link; a.rel = "sponsored noopener"; paid++;
  });
  if (!paid) return;
  var note = box.querySelector(".affiliate-disclosure");
  if (!note) { note = document.createElement("aside"); note.className = "affiliate-disclosure"; box.insertBefore(note, box.querySelector("h1") || box.firstChild); }
  note.innerHTML = "<strong>Affiliate links.</strong> Some links on this page are affiliate links. If you buy through one, ToolHearth may earn a commission at no extra cost to you. We have not lab-tested these products, and nobody can pay to be listed first.";
})();
