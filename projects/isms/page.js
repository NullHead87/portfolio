const BN = {
    critical: ["Kriittinen", "Critical"],
    high: ["Korkea", "High"],
    medium: ["Keskitaso", "Medium"],
    low: ["Matala", "Low"],
  },
  band = (s) => (s >= 16 ? "critical" : s >= 10 ? "high" : s >= 5 ? "medium" : "low");
const CS = {
    3: ["Käytössä", "Implemented"],
    2: ["Osittain käytössä", "Partially implemented"],
    1: ["Suunniteltu", "Planned"],
  },
  RS = { 3: ["Valmis", "Ready"], 2: ["Osittain valmis", "Partial"], 1: ["Puuttuu", "Gap"] };
let view = "before",
  own = "",
  sel = "R01";
const fi = () => lang === "fi",
  sc = (r) => (view === "before" ? [r.l, r.i] : [r.rl, r.ri]);
const date = (d) =>
  d
    ? fi()
      ? d.split("-").reverse().map(Number).join(".")
      : new Date(d + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "";
const lvl = (s) => `<span class="lv"><span class="key ${band(s)}"></span>${L(BN[band(s)])} ${s}</span>`;
function chips(el, cur, opts, set) {
  el.querySelectorAll("button").forEach((b) => b.remove());
  opts.forEach(([v, t], i) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.textContent = t;
    b.setAttribute("aria-pressed", cur === v);
    b.onclick = () => {
      set(v);
      render();
      el.querySelectorAll("button")[i].focus();
    };
    el.append(b);
  });
}
function info(r) {
  const K = fi()
    ? ["Riski", "Kohde", "Uhkatyyppi", "Pisteet", "Omistaja", "Käsittely", "Määräaika", "Hallintakeinot"]
    : ["Risk", "Asset", "Threat type", "Score", "Owner", "Treatment", "Due", "Controls"];
  return `<dl><dt>${K[0]}</dt><dd>${esc(L(r.d))}</dd><dt>${K[1]}</dt><dd>${L(AS[r.as])}</dd><dt>${K[2]}</dt><dd>${L(ST[r.st])}</dd><dt>${K[3]}</dt><dd>${r.l} × ${r.i} = ${lvl(r.l * r.i)}${r.due ? `<br>${fi() ? "Käsittelyn jälkeen" : "After treatment"} ${r.rl} × ${r.ri} = ${lvl(r.rl * r.ri)}` : ""}</dd><dt>${K[4]}</dt><dd>${L(OWN[r.ow])}</dd><dt>${K[5]}</dt><dd>${esc(L(r.a))}</dd>${r.due ? `<dt>${K[6]}</dt><dd>${date(r.due)}</dd>` : ""}<dt>${K[7]}</dt><dd>${r.c.map((c) => c + " " + L(CONTROLS.find((x) => x[0] === c).slice(2))).join("<br>")}</dd></dl>`;
}
function pick(id, go) {
  sel = id;
  if (own && RISKS.find((r) => r.id === id).ow !== own) own = "";
  render();
  if (go) {
    $("#mx")
      .closest(".panel")
      .scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    $(`#mx [data-id=${id}]`).focus({ preventScroll: true });
  } else if (innerWidth <= 900) $("#detail").scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function stack(el, leg, names, vals) {
  const t = vals.reduce((a, b) => a + b, 0);
  el.innerHTML = [3, 2, 1]
    .map(
      (s, i) =>
        `<span class="s${s}" style="width:${(vals[i] / t) * 100}%" data-tip="${L(names[s])}: ${vals[i]}"></span>`,
    )
    .join("");
  leg.innerHTML = [3, 2, 1]
    .map((s, i) => `<li><span class="key s${s}"></span>${L(names[s])} ${vals[i]}</li>`)
    .join("");
}
function render() {
  chips(
    $("#fv"),
    view,
    [
      ["before", fi() ? "Ennen käsittelyä" : "Before treatment"],
      ["after", fi() ? "Käsittelyn jälkeen" : "After treatment"],
    ],
    (v) => (view = v),
  );
  chips(
    $("#fo"),
    own,
    [
      ["", fi() ? "Kaikki 22" : "All 22"],
      ...Object.keys(OWN).map((o) => [o, L(OWN[o]) + " " + RISKS.filter((r) => r.ow === o).length]),
    ],
    (v) => {
      own = v;
      if (own && RISKS.find((r) => r.id === sel).ow !== own) sel = RISKS.find((r) => r.ow === own).id;
    },
  );
  $("#mxnote").textContent =
    view === "before"
      ? fi()
        ? "Valitse riski, niin näet sen tiedot."
        : "Select a risk to see the details."
      : fi()
        ? "Arvio suunnitelman toimenpiteiden jälkeen. Riskit R14–R22 on hyväksytty, joten niiden pisteet eivät muutu."
        : "Estimate after the planned actions. Risks R14–R22 are accepted, so their scores do not change.";
  let m = "";
  for (let l = 5; l >= 1; l--) {
    m += `<span>${l}</span>`;
    for (let i = 1; i <= 5; i++)
      m += `<div class="cell ${band(l * i)}">${RISKS.filter((r) => sc(r)[0] === l && sc(r)[1] === i)
        .map(
          (r) =>
            `<button data-id="${r.id}" class="${own && r.ow !== own ? "dim" : ""}" aria-pressed="${r.id === sel}" data-tip="${r.id} ${esc(L(r.t))}">${r.id}</button>`,
        )
        .join("")}</div>`;
  }
  m += "<span></span>" + [1, 2, 3, 4, 5].map((i) => `<span>${i}</span>`).join("");
  $("#mx").innerHTML = m;
  $("#mx")
    .querySelectorAll("button")
    .forEach(
      (b) =>
        (b.onclick = () => {
          pick(b.dataset.id);
          $(`#mx [data-id=${b.dataset.id}]`).focus({ preventScroll: true });
        }),
    );
  $("#legend").innerHTML = [
    ["critical", "16–25"],
    ["high", "10–15"],
    ["medium", "5–9"],
    ["low", "1–4"],
  ]
    .map(
      ([b, s]) =>
        `<li><span class="key ${b}"></span>${L(BN[b])} ${s}: ${RISKS.filter((r) => (!own || r.ow === own) && band(sc(r)[0] * sc(r)[1]) === b).length}</li>`,
    )
    .join("");
  const r = RISKS.find((x) => x.id === sel);
  $("#detail").innerHTML = `<h2>${r.id} ${esc(L(r.t))}</h2>${info(r)}`;
  const cur = RISKS.filter((x) => !own || x.ow === own);
  $("#regh").textContent =
    (fi() ? "Riskirekisteri: " : "Risk register: ") +
    cur.length +
    (fi() ? " riskiä" : " risks") +
    " · " +
    (view === "before"
      ? L(["Ennen käsittelyä", "Before treatment"])
      : L(["Käsittelyn jälkeen (arvio)", "After treatment (estimate)"]));
  const op = new Set([...document.querySelectorAll("#list details[open]")].map((d) => d.id));
  $("#list").innerHTML = cur
    .map(
      (x) =>
        `<details id="d${x.id}"${op.has("d" + x.id) ? " open" : ""}><summary><span class="num sub">${x.id}</span><b>${esc(L(x.t))}</b><span class="sub">${L(OWN[x.ow])}</span>${lvl(sc(x)[0] * sc(x)[1])}</summary><div class="body">${info(x)}</div></details>`,
    )
    .join("");
  const cnt = (a, k) => [3, 2, 1].map((s) => a.filter((x) => x[k] === s).length);
  stack($("#cbar"), $("#cleg"), CS, cnt(CONTROLS, 1));
  stack($("#rbar"), $("#rleg"), RS, cnt(READY, 1));
  $("#ctl").innerHTML = [3, 2, 1]
    .flatMap((s) => CONTROLS.filter((c) => c[1] === s))
    .map(
      (c) =>
        `<li><span class="key s${c[1]}" role="img" aria-label="${L(CS[c[1]])}"></span><span class="num">${c[0]}</span><span>${L(c.slice(2))}</span><span>${RISKS.filter(
          (x) => x.c.includes(c[0]),
        )
          .map((x) => `<button data-go="${x.id}" data-tip="${esc(L(x.t))}">${x.id}</button>`)
          .join("")}</span></li>`,
    )
    .join("");
  $("#ctl")
    .querySelectorAll("button")
    .forEach((b) => (b.onclick = () => pick(b.dataset.go, true)));
  $("#rdy").innerHTML = [3, 2, 1]
    .flatMap((s) => READY.filter((c) => c[1] === s))
    .map(
      (c) =>
        `<li><span class="key s${c[1]}" role="img" aria-label="${L(RS[c[1]])}"></span><span class="num">${c[0]}</span><span>${L(c[2])}<br><span class="sub">${L(c[3])}</span></span><span></span></li>`,
    )
    .join("");
  $("#bcp").innerHTML = BCP.map(
    (b) =>
      `<tr><th scope="row">${L(b[0])}</th><td><div class="rto"><span class="num">${b[1]} h</span><i style="width:${(b[1] / 24) * 100}%"></i></div></td><td class="num">${L(b[2])}</td><td class="sub">${L(b[3])}</td></tr>`,
  ).join("");
  const M = fi()
    ? ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"]
    : ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  $("#gantt").innerHTML =
    '<span class="m"></span>' +
    M.map(
      (x, i) =>
        `<span class="m" style="grid-column:${i + 2};grid-row:1;padding-left:6px">${x}${fi() ? "." : ""}</span>`,
    ).join("") +
    ROAD.map(
      ([t, s], n) =>
        `<span class="t" style="grid-column:1;grid-row:${n + 2}">${L(t)}</span>` +
        M.map((_, i) => `<span class="g" style="grid-column:${i + 2};grid-row:${n + 2}"></span>`).join("") +
        s
          .map(
            ([a, b]) =>
              `<span class="b" style="grid-column:${a + 2}/${b + 3};grid-row:${n + 2}" data-tip="${esc(L(t))}: ${M[a]}${fi() ? "." : ""}${b > a ? "–" + M[b] + (fi() ? "." : "") : ""}"></span>`,
          )
          .join(""),
    ).join("");
}
start(["ISMS-riskinäkymä – Kari Jänkälä", "ISMS risk view – Kari Jänkälä"], render);
