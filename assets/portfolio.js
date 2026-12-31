/* Projektien näyttäminen ja kielivalinta */
const $ = (s) => document.querySelector(s),
  list = $("#project-list"),
  dialog = $("#project-dialog"),
  body = $("#dialog-body");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tagHTML = (tags) =>
  '<div class="tags">' + tags.map((t) => '<span class="tag">' + t + "</span>").join("") + "</div>";
let lang = "fi",
  paused = reduced;
document.querySelectorAll("[data-en]").forEach((e) => (e.dataset.fi = e.innerHTML));
function renderProjects() {
  const t = T[lang];
  list.innerHTML = projects
    .map((p) => {
      const x = p[lang];
      return `<a class="project"${p.id === "vuln-scanner" ? ' id="own-tools"' : ""} href="#project/${p.id}"><div class="project-art ${p.color || ""}"><svg aria-hidden="true" viewBox="0 0 300 140" fill="none" stroke="currentColor" stroke-width="1.4" style="color:${p.color === "blue" ? "#77b7fc" : p.color === "violet" ? "#b9a3ff" : "#50e7ff"}">${arts[p.art]}</svg>${x.score ? '<span class="grade">' + x.score + "</span>" : ""}</div><div class="project-content"><span class="project-type">${x.type}</span><h3>${x.title}</h3><p>${x.desc}</p>${tagHTML(p.tags)}<span class="project-link">${t.open}</span></div></a>`;
    })
    .join("");
  $("#more").innerHTML = more
    .map((m) => {
      const [n, d] = lang === "fi" ? [m[1], m[2]] : [m[3], m[4]];
      return (
        "<li>" +
        (m[0]
          ? `<a href="${portfolioLanguage.path(m[0])}"${m[0].startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${n}</a>`
          : "<b>" + n + "</b>") +
        "<span>" +
        d +
        "</span></li>"
      );
    })
    .join("");
}
function openFromHash() {
  const id = location.hash.startsWith("#project/") && location.hash.slice(9),
    p = projects.find((p) => p.id === id);
  if (!p) {
    if (dialog.open) dialog.close();
    return;
  }
  const x = p[lang],
    t = T[lang],
    ul = (a) => "<ul>" + a.map((i) => "<li>" + i + "</li>").join("") + "</ul>";
  body.innerHTML = `<div class="project-type">${x.type}${x.score ? " · " + x.score : ""}</div><h2 id="dialog-title">${x.title}</h2><h3>${t.start}</h3><p>${x.start}</p><h3>${t.part}</h3>${ul(x.part)}<h3>${t.results}</h3>${ul(x.results)}${tagHTML(p.tags)}<div class="actions">${p.links.map((l, i) => `<a class="btn${i ? "" : " btn-primary"}" href="${portfolioLanguage.path(l[2])}"${l[2].startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${l[lang === "fi" ? 0 : 1]}</a>`).join("")}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function pauseLabel() {
  const b = $("#pause");
  b.textContent = paused ? "▶" : "Ⅱ";
  b.setAttribute("aria-label", T[lang][paused ? "play" : "pause"]);
}
function setLang(l, save) {
  lang = l;
  portfolioLanguage.update(l, save);
  document.title = T[l].title;
  $(".nav").setAttribute("aria-label", l === "en" ? "Main navigation" : "Päävalikko");
  const description =
    l === "en"
      ? "ICT engineering student at JAMK specialising in cybersecurity. Security audits, risk management and nearly 20 years of experience in industry."
      : "Kyberturvallisuuteen suuntautuva ICT-insinööriopiskelija JAMKissa. Tietoturva-auditointeja, riskienhallintaa ja lähes 20 vuoden kokemus teollisuudesta.";
  $('meta[name="description"]').content = description;
  $('meta[property="og:description"]').content = description;
  $('meta[property="og:title"]').content = document.title;
  document.querySelectorAll("[data-en]").forEach((e) => (e.innerHTML = e.dataset[l]));
  $(".close").setAttribute("aria-label", T[l].close);
  renderProjects();
  pauseLabel();
  if (dialog.open) openFromHash();
}
$("#lang").onclick = () => {
  setLang(lang === "fi" ? "en" : "fi", true);
  if (nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
};
setLang(portfolioLanguage.read());
addEventListener("hashchange", openFromHash);
openFromHash();
$(".close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  if (!location.hash.startsWith("#project/")) return;
  const id = location.hash.slice(9);
  try {
    history.replaceState(null, "", location.pathname + location.search);
  } catch {}
  list.querySelector(`[href="#project/${id}"]`)?.focus({ preventScroll: true });
});
const menu = $(".menu"),
  nav = $(".nav-links"),
  setMenu = (o) => {
    nav.classList.toggle("open", o);
    menu.setAttribute("aria-expanded", String(o));
  };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.querySelectorAll("a").forEach((a) => (a.onclick = () => setMenu(false)));
document.addEventListener("pointerdown", (e) => {
  if (nav.classList.contains("open") && !e.target.closest(".nav")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
if ("IntersectionObserver" in window && !reduced) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("shown");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          nav
            .querySelectorAll("a")
            .forEach((a) => a.classList.toggle("active", a.hash === "#" + e.target.id));
      }),
    { rootMargin: "-20% 0px -55% 0px" },
  );
  document.querySelectorAll("main section,header").forEach((s) => io.observe(s));
}
const progress = $(".progress");
function updateProgress() {
  progress.style.width =
    (100 * scrollY) / Math.max(1, document.documentElement.scrollHeight - innerHeight) + "%";
}
addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
$("#year").textContent = new Date().getFullYear();

/* Maapallon animaatio */
let seed = 99;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const cv = document.querySelector("canvas"),
  c = cv.getContext("2d"),
  pi = Math.PI,
  rad = pi / 180,
  tau = 2 * pi;
let t = 0,
  w,
  h,
  r,
  active = true,
  hover = 0,
  spin = 0;
const land = [
  [
    -17, 15, -9, 30, 1, 36, 13, 37, 19, 32, 31, 31, 35, 22, 44, 12, 51, 12, 48, 3, 42, -3, 40, -14, 34, -23,
    29, -33, 18, -35, 12, -18, 8, -2, 10, 5, 0, 5, -12, 6,
  ],
  [
    -10, 36, -9, 44, -2, 44, -5, 49, 7, 54, 10, 58, 14, 54, 24, 55, 29, 60, 21, 59, 15, 56, 5, 59, 8, 64, 23,
    71, 34, 69, 42, 66, 50, 69, 64, 69, 72, 73, 81, 71, 100, 77, 122, 73, 140, 72, 151, 68, 177, 66, 177, 58,
    155, 52, 141, 55, 135, 44, 127, 40, 130, 35, 123, 39, 120, 28, 111, 21, 105, 19, 110, 11, 104, 9, 99, 15,
    103, 1, 97, 5, 93, 19, 87, 22, 80, 10, 77, 8, 71, 21, 61, 25, 57, 27, 48, 31, 56, 23, 52, 17, 43, 13, 34,
    31, 35, 37, 27, 37, 30, 42, 39, 41, 38, 46, 30, 46, 26, 41, 23, 36, 17, 42, 13, 45, 17, 38, 13, 38, 8, 44,
    3, 43, -5, 36,
  ],
  [-8, 50, 1, 51, -4, 59, -7, 57],
  [-11, 51, -6, 51, -6, 55, -10, 55],
  [-23, 63, -14, 63, -15, 67, -24, 67],
  [-53, 59, -42, 61, -22, 71, -13, 81, -45, 84, -68, 79, -58, 70],
  [
    -166, 64, -155, 70, -111, 73, -80, 70, -65, 60, -56, 48, -73, 42, -81, 31, -80, 25, -88, 30, -96, 27, -91,
    19, -84, 15, -78, 9, -84, 9, -100, 17, -116, 30, -125, 45, -132, 55, -150, 60,
  ],
  [-81, 9, -69, 12, -53, 4, -47, -2, -35, -6, -40, -20, -55, -33, -67, -55, -74, -46, -72, -19, -81, -6],
  [45, -13, 50, -14, 47, -25, 43, -24],
  [112, -23, 132, -12, 144, -11, 153, -28, 144, -38, 116, -34],
  [130, 32, 140, 36, 145, 44, 139, 42],
];

/* Mannerten muuntaminen pisteiksi */
const map = document.createElement("canvas");
map.width = 720;
map.height = 360;
let m = map.getContext("2d");
for (let poly of land) {
  m.beginPath();
  for (let j = 0; j < poly.length; j += 2) m.lineTo(360 + poly[j] * 2, 180 - poly[j + 1] * 2);
  m.fill();
}
let pixels = m.getImageData(0, 0, 720, 360).data;
function xyz(x, y) {
  x *= rad;
  y *= rad;
  return [Math.sin(x) * Math.cos(y), Math.sin(y), Math.cos(x) * Math.cos(y)];
}
const dots = [];
for (let y = -85; y < 85; y += 1.02)
  for (let x = -180; x < 180; x += 1.02 / Math.cos(y * rad))
    if (pixels[(Math.floor(180 - y * 2) * 720 + Math.floor(360 + x * 2)) * 4 + 3])
      dots.push([...xyz(x, y), rand()]);
const stars = Array.from({ length: 365 }, () => [rand() - 0.5, rand() - 0.5, rand()]);
const cities = [
  [24, 65],
  [-74, 41],
  [-46, -23],
  [13, 52],
  [-1, 51],
  [55, 25],
  [78, 20],
  [104, 1],
  [37, 56],
  [18, -34],
  [-6, 34],
  [32, 30],
  [93, 56],
  [4, 7],
  [120, 33],
  [-21, 64],
].map((p) => xyz(...p));
const routes = [
  [0, 1],
  [0, 5],
  [0, 4],
  [0, 12],
  [0, 10],
  [3, 6],
  [4, 2],
  [5, 7],
  [5, 9],
  [5, 11],
  [11, 13],
  [10, 13],
  [8, 14],
  [6, 12],
  [10, 1],
  [13, 9],
  [3, 15],
  [3, 8],
  [6, 7],
  [4, 11],
];
function circle(x, y, s, color, fill = false, a = 0, b = tau) {
  c.beginPath();
  c.arc(x, y, s, a, b);
  if (fill) {
    c.fillStyle = color;
    c.fill();
  } else {
    c.strokeStyle = color;
    c.stroke();
  }
}
function halo(x, y, s, color) {
  let g = c.createRadialGradient(x, y, 0, x, y, s);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + "00");
  circle(x, y, s, g, true);
}
function render() {
  c.clearRect(0, 0, w, h);
  c.save();
  c.translate(w * 0.5, h * 0.48);
  c.scale(r, r);
  c.lineWidth = 0.003;
  for (let [x, y, z] of stars) circle((x * w) / r, (y * h) / r, z * 0.005, "#8deaff80", true);
  for (let i = 0; i < 4; i++) {
    c.setLineDash(i % 2 ? [0.004, 0.029] : []);
    circle(0, 0, 1.08 + i * 0.065, "#55ccff50");
  }
  c.setLineDash([]);
  for (let i = 0; i < 12; i++) {
    let a = (i * pi) / 6 + t * 0.07;
    c.lineWidth = i % 3 ? 0.006 : 0.014;
    circle(0, 0, 1.146, i % 3 ? "#49dcff90" : "#ff7848", false, a, a + (i % 3 ? 0.11 : 0.26));
  }
  c.lineWidth = 0.003;
  halo(0, 0, 1.36, "#16beffff");
  circle(0, 0, 1, "#05152c", true);
  halo(-0.36, -0.4, 1.25, "#105082ab");
  let g = c.createRadialGradient(0, 0, 0.7, 0, 0, 1);
  g.addColorStop(0, "#0069bf00");
  g.addColorStop(0.93, "#007bd943");
  g.addColorStop(1, "#42dfffcc");
  circle(0, 0, 1, g, true);
  circle(0, 0, 1, "#8bf7ff");
  let angle = 0.38 + 0.25 * Math.sin(t * 0.15) + spin,
    sa = Math.sin(angle),
    ca = Math.cos(angle),
    sb = 0.54,
    cb = Math.sqrt(1 - sb * sb);
  function proj([x, y, z]) {
    let d = x * sa + z * ca;
    return [x * ca - z * sa, d * sb - y * cb, y * sb + d * cb];
  }
  c.strokeStyle = "#37b4fa38";
  c.beginPath();
  for (let i = -180; i < 180; i += 15)
    for (let j = -90; j < 90; j += 3) {
      for (let v = 0; v < 2; v++) {
        if (v && j % 15) continue;
        let [x, y, z] = proj(xyz(i, j)),
          [X, Y, Z] = proj(xyz(i + (v ? 15 : 0), j + (v ? 0 : 3)));
        if (z > 0 && Z > 0) {
          c.moveTo(x, y);
          c.lineTo(X, Y);
        }
      }
    }
  c.stroke();
  for (let p of dots) {
    let [x, y, z] = proj(p);
    if (z < 0) continue;
    c.fillStyle = p[3] > 0.76 ? "#82faff" : p[3] > 0.28 ? "#1fbee8" : "#0e80bf";
    let size = 0.003 + 0.005 * z;
    c.fillRect(x, y, size, size);
  }
  for (let [i, j] of routes) {
    let [a, b, d] = proj(cities[i]),
      [x, y, z] = proj(cities[j]);
    if (z < -0.15 || d < -0.15) continue;
    let u = (x + a) * 0.61 + (y - b) * 0.19,
      v = (y + b) * 0.61 - (x - a) * 0.19;
    c.beginPath();
    c.moveTo(a, b);
    c.quadraticCurveTo(u, v, x, y);
    c.strokeStyle = i === 0 ? "#ff8b53bd" : "#67edff95";
    c.lineWidth = 0.004;
    c.stroke();
    let k = (t * 0.28 + j * 0.37) % 1,
      l = 1 - k;
    circle(
      l * l * a + 2 * l * k * u + k * k * x,
      l * l * b + 2 * l * k * v + k * k * y,
      0.009,
      "#fffada",
      true,
    );
  }
  cities.forEach((p, i) => {
    let [x, y, z] = proj(p);
    if (z < 0) return;
    let s = i ? 0.13 : 0.24;
    halo(x, y, s, "#ff4014ff");
    halo(x, y, s * 0.5, "#ff6c30ff");
    circle(x, y, s * 0.24, "#ff995f");
    circle(x, y, s * 0.12, "#fff4cd", true);
    circle(x, y, s * (0.33 + 0.13 * Math.sin(t * 2 + i)), "#ff784680");
  });
  c.restore();
}
function size() {
  w = cv.clientWidth;
  h = cv.clientHeight;
  r = Math.min(w * 0.38, h * 0.395);
  let scale = Math.min(2, devicePixelRatio);
  cv.width = w * scale;
  cv.height = h * scale;
  c.setTransform(scale, 0, 0, scale, 0, 0);
  render();
}
new ResizeObserver(size).observe(cv);
new IntersectionObserver((es) => (active = es[0].isIntersecting)).observe(cv);
cv.onpointermove = (e) => (hover = (e.offsetX / w - 0.5) * 0.8);
cv.onpointerleave = () => (hover = 0);
$("#pause").onclick = () => {
  paused = !paused;
  pauseLabel();
};
size();
let prev = 0;
function frame(ms) {
  if (ms - prev > 33) {
    if (!paused && active) {
      t += Math.min(0.06, (ms - prev) / 1000);
      spin += (hover - spin) * 0.07;
      render();
    }
    prev = ms;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
