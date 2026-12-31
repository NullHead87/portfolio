const R = [
  {
    id: "list",
    m: "GET",
    p: "/albums?sort=-year&limit=2",
    sent: null,
    auth: false,
    status: 200,
    body: {
      pagination: {
        totalItems: 4,
        totalPages: 2,
        currentPage: 1,
        limit: 2,
        hasNextPage: true,
        hasPrevPage: false,
      },
      data: [
        {
          _id: "6b36151ab58d0a23294ad8ac",
          artist: "Nightwish",
          title: "Once",
          trackCount: 11,
          year: 2004,
          genre: "Metal",
          artistTitle: "Nightwish::Once",
          __v: 0,
          ageInYears: 22,
          id: "6b36151ab58d0a23294ad8ac",
        },
        {
          _id: "6b36151ab58d0a23294ad8a9",
          artist: "Daft Punk",
          title: "Discovery",
          trackCount: 14,
          year: 2001,
          genre: "Electronic",
          artistTitle: "Daft Punk::Discovery",
          __v: 0,
          ageInYears: 25,
          id: "6b36151ab58d0a23294ad8a9",
        },
      ],
    },
  },
  {
    id: "search",
    m: "GET",
    p: "/albums?search=wall&fields=artist,title,year",
    sent: null,
    auth: false,
    status: 200,
    body: {
      pagination: {
        totalItems: 1,
        totalPages: 1,
        currentPage: 1,
        limit: 10,
        hasNextPage: false,
        hasPrevPage: false,
      },
      data: [
        {
          _id: "6b36151ab58d0a23294ad8a6",
          artist: "Pink Floyd",
          title: "The Wall",
          year: 1979,
          ageInYears: 47,
          id: "6b36151ab58d0a23294ad8a6",
        },
      ],
    },
  },
  {
    id: "regex",
    m: "GET",
    p: "/albums?search=.*",
    sent: null,
    auth: false,
    status: 200,
    body: {
      pagination: {
        totalItems: 0,
        totalPages: 0,
        currentPage: 1,
        limit: 10,
        hasNextPage: false,
        hasPrevPage: false,
      },
      data: [],
    },
  },
  {
    id: "noauth",
    m: "POST",
    p: "/albums",
    sent: { artist: "Nirvana", title: "Nevermind", year: 1991, genre: "Rock", trackCount: 12 },
    auth: false,
    status: 401,
    body: { status: "fail", error: "Authorization token missing or invalid" },
  },
  {
    id: "register",
    m: "POST",
    p: "/register",
    sent: {
      name: "Demo User",
      email: "demo@example.com",
      password: "demo-password",
      password_confirmation: "demo-password",
    },
    auth: false,
    status: 201,
    body: {
      message: "User registered successfully",
      user: { id: "6b36151ab58d0a23294ad8b6", name: "Demo User", email: "demo@example.com" },
    },
  },
  {
    id: "wrong",
    m: "POST",
    p: "/login",
    sent: { email: "demo@example.com", password: "wrong" },
    auth: false,
    status: 401,
    body: { status: "fail", error: "Invalid email or password" },
  },
  {
    id: "login",
    m: "POST",
    p: "/login",
    sent: { email: "demo@example.com", password: "demo-password" },
    auth: false,
    status: 200,
    body: { message: "Login successful", token: "\u003cJWT>" },
  },
  {
    id: "create",
    m: "POST",
    p: "/albums",
    sent: { artist: "Nirvana", title: "Nevermind", year: 1991, genre: "Rock", trackCount: 12 },
    auth: true,
    status: 201,
    body: {
      artist: "Nirvana",
      title: "Nevermind",
      trackCount: 12,
      year: 1991,
      genre: "Rock",
      _id: "6b36151bb58d0a23294ad8ba",
      artistTitle: "Nirvana::Nevermind",
      __v: 0,
      ageInYears: 35,
      id: "6b36151bb58d0a23294ad8ba",
      isClassic: true,
    },
  },
  {
    id: "usersno",
    m: "GET",
    p: "/users",
    sent: null,
    auth: false,
    status: 401,
    body: { status: "fail", error: "Authorization token missing or invalid" },
  },
  {
    id: "users",
    m: "GET",
    p: "/users",
    sent: null,
    auth: true,
    status: 200,
    body: [
      {
        _id: "6b36151ab58d0a23294ad8a0",
        name: "Seed",
        email: "seed@example.com",
        createdAt: "2026-12-31T08:40:58.779Z",
      },
      {
        _id: "6b36151ab58d0a23294ad8b6",
        name: "Demo User",
        email: "demo@example.com",
        createdAt: "2026-12-31T08:40:58.976Z",
      },
    ],
  },
];
const N = {
  list: [
    "Hae uusimmat albumit",
    "Lajittelu ja sivutus tehdään palvelimella.",
    "List the newest albums",
    "Sorting and paging are done on the server.",
  ],
  search: [
    "Hae hakusanalla",
    "Vastaukseen voi valita vain tarvittavat kentät.",
    "Search by word",
    "The response can be limited to the fields you need.",
  ],
  regex: [
    "Kokeile hakua merkeillä .*",
    "Erikoismerkit tulkitaan tekstiksi. Aiemmin tämä haku palautti kaikki albumit.",
    "Try searching for .*",
    "Special characters are treated as text. This search used to return every album.",
  ],
  noauth: [
    "Lisää albumi ilman tokenia",
    "Rajapinta hylkää pyynnön, eikä albumia tallenneta.",
    "Add an album without a token",
    "The API rejects the request and saves nothing.",
  ],
  register: [
    "Rekisteröidy",
    "Vastaus ei sisällä salasanaa. Tietokantaan tallennetaan vain sen tiiviste.",
    "Register",
    "The response does not contain the password. Only its hash is stored.",
  ],
  wrong: [
    "Kirjaudu väärällä salasanalla",
    "Virheilmoitus ei kerro, oliko vika sähköpostissa vai salasanassa.",
    "Log in with a wrong password",
    "The message does not reveal whether the email or the password was wrong.",
  ],
  login: [
    "Kirjaudu",
    "Token on voimassa tunnin. Tässä se on korvattu tekstillä <JWT>.",
    "Log in",
    "The token is valid for one hour. Here it is replaced with <JWT>.",
  ],
  create: [
    "Lisää albumi tokenilla",
    "Nyt pyyntö hyväksytään.",
    "Add an album with a token",
    "Now the request is accepted.",
  ],
  usersno: [
    "Hae käyttäjät ilman tokenia",
    "Aiemmin nimet ja sähköpostit sai tästä ilman kirjautumista. Vika on korjattu.",
    "List users without a token",
    "Names and email addresses used to be available here without login. This has been fixed.",
  ],
  users: [
    "Hae käyttäjät tokenilla",
    "Salasanojen tiivisteitä ei palauteta.",
    "List users with a token",
    "Password hashes are not returned.",
  ],
};
const $ = (s) => document.querySelector(s);
let lang = "fi",
  cur = "list";
document.querySelectorAll("[data-en]").forEach((e) => (e.dataset.fi = e.textContent));
function show() {
  const r = R.find((x) => x.id === cur),
    k = lang === "fi" ? 0 : 2;
  $("#rq").textContent =
    r.m +
    " " +
    r.p +
    (r.auth ? "\nAuthorization: Bearer <JWT>" : "") +
    (r.sent ? "\nContent-Type: application/json\n\n" + JSON.stringify(r.sent, null, 2) : "");
  const s = document.createElement("span");
  s.className = "st " + (r.status < 400 ? "ok" : "no");
  s.textContent = r.status + " " + ({ 200: "OK", 201: "Created", 401: "Unauthorized" }[r.status] || "");
  $("#rs").replaceChildren(s, "\n\n" + JSON.stringify(r.body, null, 2));
  $("#rs").scrollTop = 0;
  $("#note").textContent = N[cur][k + 1];
  document
    .querySelectorAll("#reqs button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === cur));
}
document.querySelectorAll("[data-alt]").forEach((img) => (img.dataset.original = img.alt));
function set(l, save = false) {
  lang = l;
  const meta = document.querySelector('meta[name="description"]');
  meta.dataset.fi ??= meta.content;
  meta.content =
    l === "fi"
      ? meta.dataset.fi
      : "Recorded requests, responses and screenshots from three Node.js applications.";
  portfolioLanguage.update(l, save);
  document
    .querySelectorAll("[data-alt]")
    .forEach((img) => (img.alt = l === "fi" ? img.dataset.original : img.dataset.alt));
  $(".top a").href = "../../?lang=" + l + "#more";
  document.title = l === "fi" ? "Backend-sovellukset – Kari Jänkälä" : "Backend applications – Kari Jänkälä";
  document.querySelectorAll("[data-en]").forEach((e) => (e.textContent = e.dataset[l]));
  $("#reqs").innerHTML = "";
  for (const r of R) {
    const li = document.createElement("li"),
      b = document.createElement("button");
    b.dataset.id = r.id;
    b.textContent = N[r.id][l === "fi" ? 0 : 2];
    b.onclick = () => {
      cur = r.id;
      show();
      if (innerWidth <= 760) $(".out").scrollIntoView({ behavior: "smooth" });
    };
    li.append(b);
    $("#reqs").append(li);
  }
  show();
}
$("#lang").onclick = () => set(lang === "fi" ? "en" : "fi", true);
set(portfolioLanguage.read());
