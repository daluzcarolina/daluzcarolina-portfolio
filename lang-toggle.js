(function () {
  const defaultLang = "pt";
  const labels = {
    pt: {
      navbarTitle: "Portfólio de Dados",
      navHome: "Início",
      navProjects: "Projetos",
      navAbout: "Sobre",
      navContact: "Contato",
      footerLeft: "Feito com Quarto para apresentar projetos de dados com clareza.",
      switcherLabel: "Idioma",
      htmlLang: "pt-BR",
      titlePortfolio: "Portfólio",
      titleAbout: "Sobre"
    },
    en: {
      navbarTitle: "Data Portfolio",
      navHome: "Home",
      navProjects: "Projects",
      navAbout: "About",
      navContact: "Contact",
      footerLeft: "Built with Quarto to present data projects with clarity.",
      switcherLabel: "Language",
      htmlLang: "en",
      titlePortfolio: "Portfolio",
      titleAbout: "About"
    }
  };

  function currentPageKey() {
    const path = window.location.pathname.toLowerCase();
    return path.includes("about") ? "titleAbout" : "titlePortfolio";
  }

  function setLanguage(lang) {
    const value = labels[lang] ? lang : defaultLang;
    document.documentElement.dataset.lang = value;
    document.documentElement.lang = labels[value].htmlLang;
    localStorage.setItem("portfolio-lang", value);

    document.querySelectorAll(".lang-switcher button").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.lang === value);
      button.setAttribute("aria-pressed", button.dataset.lang === value ? "true" : "false");
    });

    const navbarTitle = document.querySelector(".navbar-title");
    if (navbarTitle) navbarTitle.textContent = labels[value].navbarTitle;

    const menuTexts = document.querySelectorAll(".navbar .menu-text");
    if (menuTexts[0]) menuTexts[0].textContent = labels[value].navHome;
    if (menuTexts[1]) menuTexts[1].textContent = labels[value].navProjects;
    if (menuTexts[2]) menuTexts[2].textContent = labels[value].navAbout;
    if (menuTexts[3]) menuTexts[3].textContent = labels[value].navContact;

    const footerLeft = document.querySelector(".nav-footer-left p");
    if (footerLeft) footerLeft.textContent = labels[value].footerLeft;

    const switcherLabel = document.querySelector(".lang-switcher-label");
    if (switcherLabel) switcherLabel.textContent = labels[value].switcherLabel;

    document.title = labels[value][currentPageKey()] + " – " + labels[value].navbarTitle;
  }

  function createSwitcher() {
    const switcher = document.createElement("div");
    switcher.className = "lang-switcher";
    switcher.innerHTML = [
      '<span class="lang-switcher-label">Idioma</span>',
      '<div class="lang-switcher-buttons">',
      '<button type="button" data-lang="pt" aria-pressed="false">PT</button>',
      '<button type="button" data-lang="en" aria-pressed="false">EN</button>',
      "</div>"
    ].join("");

    switcher.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", function () {
        setLanguage(this.dataset.lang);
      });
    });

    document.body.appendChild(switcher);
  }

  document.addEventListener("DOMContentLoaded", function () {
    createSwitcher();
    setLanguage(localStorage.getItem("portfolio-lang") || defaultLang);
  });
})();
