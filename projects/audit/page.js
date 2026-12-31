const LV = { high: ["Korkea", "High"], medium: ["Keskitaso", "Medium"], low: ["Matala", "Low"] },
  RK = ["high", "medium", "low"];
const AR = {
  end: ["Laitteiden ja järjestelmien koventaminen", "Endpoint and system hardening"],
  data: ["Tietojen suojaus", "Data security and privacy"],
  net: ["Verkon tietoturva", "Network security"],
  iam: ["Käyttäjät ja pääsynhallinta", "Identity and access management"],
  pol: ["Käytännöt ja perusasetukset", "Policies and baselines"],
  inc: ["Lokitus ja poikkeamien hallinta", "Logging and incident response"],
};
let f = { h: "", r: "", a: "" };
const hit = (x, skip) => ["h", "r", "a"].every((k) => k === skip || !f[k] || x[k] === f[k]);
const toggle = (k, v) => {
  f[k] = f[k] === v ? "" : v;
  render();
};
function chips(el, key, opts) {
  el.querySelectorAll("button").forEach((b) => b.remove());
  for (const [v, t, c] of opts) {
    const b = document.createElement("button");
    b.className = "chip";
    b.setAttribute("aria-pressed", f[key] === v);
    if (c) {
      const k = document.createElement("span");
      k.className = "key " + c;
      b.append(k);
    }
    b.append(t);
    b.onclick = () => {
      toggle(key, v);
      el.querySelectorAll("button")[opts.findIndex((o) => o[0] === v)].focus();
    };
    el.append(b);
  }
}
function render() {
  const n = (x) => x.length,
    fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  chips(
    $("#fh"),
    "h",
    Object.keys(HOSTS).map((h) => [h, HOSTS[h].name]),
  );
  chips(
    $("#fr"),
    "r",
    RK.map((r) => [r, L(LV[r]), r]),
  );
  $("#reset").hidden = !f.h && !f.r && !f.a;
  document.querySelectorAll(".node[data-h]").forEach((b) => {
    const h = b.dataset.h,
      c = n(FINDINGS.filter((x) => x.h === h));
    b.innerHTML = `<b>${HOSTS[h].name}</b><small>${L(HOSTS[h].role)} · ${c} ${lang === "fi" ? "löydöstä" : "findings"}</small>`;
    b.setAttribute("aria-pressed", f.h === h);
    b.onclick = () => toggle("h", h);
  });
  const max = Math.max(...Object.keys(HOSTS).map((h) => n(FINDINGS.filter((x) => x.h === h))));
  if (!$("#hosts").children.length)
    $("#hosts").innerHTML = Object.keys(HOSTS)
      .map(
        (h) =>
          `<div class="row" data-h="${h}"><span>${HOSTS[h].name}</span><div class="bar">${RK.map((r) => `<span class="${r}" style="width:0" data-r="${r}"></span>`).join("")}</div><span class="num"></span></div>`,
      )
      .join("");
  void $("#hosts").offsetWidth;
  document.querySelectorAll("#hosts .row").forEach((w) => {
    const h = w.dataset.h,
      all = FINDINGS.filter((x) => x.h === h && hit(x));
    w.style.opacity = f.h && f.h !== h ? 0.35 : 1;
    w.lastElementChild.textContent = n(all);
    w.querySelectorAll(".bar span").forEach((s) => {
      const c = n(all.filter((x) => x.r === s.dataset.r));
      s.style.width = (c / max) * 100 + "%";
      s.style.display = c ? "block" : "none";
      s.dataset.tip = `${HOSTS[h].name}: ${L(LV[s.dataset.r])} ${c}`;
    });
  });
  const cur = FINDINGS.filter((x) => hit(x));
  $("#legend").innerHTML = RK.map(
    (r) => `<li><span class="key ${r}"></span>${L(LV[r])} ${n(cur.filter((x) => x.r === r))}</li>`,
  ).join("");
  const H = f.h && HOSTS[f.h];
  $("#facts").innerHTML = H
    ? [
        [["Järjestelmä", "System"], H.os],
        [["IP-osoite", "IP address"], H.ip],
        [["Avoimet TCP-portit", "Open TCP ports"], H.ports],
        [["Päivitykset", "Updates"], H.upd],
      ]
        .map(([k, v]) => `<dt>${L(k)}</dt><dd>${Array.isArray(v) ? L(v) : v}</dd>`)
        .join("")
    : "";
  const ac = Object.keys(AR).map((a) => [a, n(FINDINGS.filter((x) => x.a === a && hit(x, "a")))]),
    am = Math.max(1, ...Object.keys(AR).map((a) => n(FINDINGS.filter((x) => x.a === a))));
  if (!$("#areas").children.length)
    $("#areas").innerHTML = ac
      .map(
        ([a]) =>
          `<button data-a="${a}"><span></span><span><i style="width:0"></i></span><span class="num"></span></button>`,
      )
      .join("");
  void $("#areas").offsetWidth;
  document.querySelectorAll("#areas button").forEach((b, i) => {
    const [a, c] = ac[i];
    b.children[0].textContent = L(AR[a]);
    b.querySelector("i").style.width = (c / am) * 100 + "%";
    b.children[2].textContent = c;
    b.setAttribute("aria-pressed", f.a === a);
    b.onclick = () => toggle("a", a);
  });
  $("#count").textContent =
    (lang === "fi"
      ? n(cur) === 1
        ? "1 löydös"
        : n(cur) + " löydöstä"
      : n(cur) + (n(cur) === 1 ? " finding" : " findings")) + (f.a ? " · " + L(AR[f.a]) : "");
  const K =
    lang === "fi"
      ? ["Havainto", "Näin varmistettiin", "Vaikutus", "Korjaus", "Raportissa"]
      : ["Observation", "Validation", "Impact", "Fix", "In the report"];
  const open = new Set([...document.querySelectorAll("#list details[open]")].map((d) => d.id));
  $("#list").innerHTML =
    RK.flatMap((r) => cur.filter((x) => x.r === r))
      .map((x) => {
        const t = L([x.fi, x.en]),
          id = x.h + "-" + x.n;
        return `<details id="${id}"${open.has(id) ? " open" : ""}><summary><span class="lv"><span class="key ${x.r}"></span>${L(LV[x.r])}</span><span class="sub">${HOSTS[x.h].name}</span><b>${esc(t[0])}</b></summary><div class="body"><dl>${[1, 2, 3, 4].map((i) => `<dt>${K[i - 1]}</dt><dd>${fmt(t[i])}</dd>`).join("")}<dt>${K[4]}</dt><dd><a href="https://github.com/NullHead87/ICT-Projects/blob/main/security-audit/reports/${x.h}.md#${x.s}" target="_blank" rel="noopener">${HOSTS[x.h].name}, ${lang === "fi" ? "löydös" : "finding"} ${x.n}</a> · ${x.w}</dd></dl></div></details>`;
      })
      .join("") ||
    `<p class="sub">${lang === "fi" ? "Näillä rajauksilla ei ole löydöksiä." : "No findings match these filters."}</p>`;
  $("#ok").innerHTML = Object.keys(HOSTS)
    .map(
      (h) =>
        `<div><h3>${HOSTS[h].name}: ${HOSTS[h].okn}</h3><ul>${L(HOSTS[h].ok)
          .map((o) => `<li>${o}</li>`)
          .join("")}</ul></div>`,
    )
    .join("");
}
$("#reset").onclick = () => {
  f = { h: "", r: "", a: "" };
  render();
};
start(["Auditoinnin tulokset – Kari Jänkälä", "Security audit results – Kari Jänkälä"], render);
