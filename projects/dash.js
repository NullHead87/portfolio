// Shared by the dashboards: language, tooltip and small helpers
const $ = (s) => document.querySelector(s),
  esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let lang = "fi";
const L = (a) => a[lang === "fi" ? 0 : 1];
document.querySelectorAll("[data-en]").forEach((e) => (e.dataset.fi = e.innerHTML));
function setLang(l, titles, render) {
  lang = l;
  const meta = document.querySelector('meta[name="description"]');
  meta.dataset.fi ??= meta.content;
  meta.content =
    l === "fi"
      ? meta.dataset.fi
      : document.querySelector("#mx")
        ? "Explore 22 security risks, controls, business continuity and certification readiness for a fictional SaaS company."
        : "Review 38 findings from three Windows systems, including validation, impact and recommended fixes.";
  document.title = L(titles);
  document.querySelectorAll("[data-en]").forEach((e) => (e.innerHTML = e.dataset[l]));
  render();
}
function start(titles, render) {
  const change = (value, save = false) => {
    portfolioLanguage.update(value, save);
    setLang(value, titles, render);
    const back = $(".top a");
    back.href = "../../?lang=" + value + back.hash;
    tip.style.display = "none";
  };
  change(portfolioLanguage.read());
  $("#lang").onclick = () => change(lang === "fi" ? "en" : "fi", true);
}
const tip = document.body.appendChild(Object.assign(document.createElement("div"), { className: "tip" }));
function place(x, y) {
  tip.style.display = "block";
  const r = tip.getBoundingClientRect();
  tip.style.left = Math.max(8, Math.min(x + 14, innerWidth - r.width - 8)) + "px";
  tip.style.top = (y + r.height + 24 > innerHeight ? y - r.height - 12 : y + 16) + "px";
}
addEventListener("pointermove", (e) => {
  const t = e.target.closest?.("[data-tip]");
  if (!t) {
    tip.style.display = "none";
    return;
  }
  tip.textContent = t.dataset.tip;
  place(e.clientX, e.clientY);
});
addEventListener("focusin", (e) => {
  const t = e.target.closest?.("[data-tip]");
  if (!t) {
    tip.style.display = "none";
    return;
  }
  tip.textContent = t.dataset.tip;
  const r = t.getBoundingClientRect();
  place(r.left, r.bottom);
});
addEventListener("scroll", () => (tip.style.display = "none"), { passive: true });
