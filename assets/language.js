// Keep language choices consistent across pages, including shared links.
const portfolioLanguage = (() => {
  function read() {
    const param = new URLSearchParams(location.search).get("lang");
    if (param === "fi" || param === "en") return param;
    try {
      return localStorage.getItem("lang") === "en" ? "en" : "fi";
    } catch {
      return "fi";
    }
  }
  function update(value, save = false) {
    document.documentElement.lang = value;
    const control = document.querySelector("#lang");
    if (control) {
      control.lang = value === "fi" ? "en" : "fi";
      control.textContent = control.lang.toUpperCase();
      control.setAttribute("aria-label", value === "fi" ? "Switch to English" : "Vaihda suomeksi");
    }
    if (save) {
      try {
        localStorage.setItem("lang", value);
      } catch {}
      const url = new URL(location.href);
      url.searchParams.set("lang", value);
      try {
        history.replaceState(history.state, "", url);
      } catch {}
    }
  }
  function path(url) {
    if (!/^(projects|demos)\//.test(url)) return url;
    return url + "?lang=" + document.documentElement.lang;
  }
  return { read, update, path };
})();
