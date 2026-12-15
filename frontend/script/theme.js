function themeSwitch(button, icon) {
  function calculateSettingAsThemeString({
    localStorageTheme,
    systemSettingDark,
  }) {
    if (localStorageTheme !== null) {
      document
        .querySelector("html")
        .setAttribute("data-theme", localStorageTheme);
      const iconLoaded =
        localStorageTheme === "dark"
          ? "icon-theme-toggle moon"
          : "icon-theme-toggle";
      icon.setAttribute("class", iconLoaded);
    }

    if (systemSettingDark.matches) {
      icon.setAttribute("class", "icon-theme-toggle moon");
      return "dark";
    }
    icon.setAttribute("class", "icon-theme-toggle");
    return "light";
  }

  //check in localstorage
  const localStorageTheme = localStorage.getItem("theme");
  const systemSettingDark = window.matchMedia("(prefers-color-scheme: dark)");

  let currentThemeSetting = calculateSettingAsThemeString({
    localStorageTheme,
    systemSettingDark,
  });

  button.addEventListener("click", () => {
    const newTheme = currentThemeSetting === "dark" ? "light" : "dark";

    // update the button text
    const newCta =
      newTheme === "dark" ? "Change to light theme" : "Change to dark theme";
    const newIcon =
      newTheme === "dark" ? "icon-theme-toggle moon" : "icon-theme-toggle";
    // use an aria-label if you are omitting text on the button
    // and using sun/moon icons, for example
    button.setAttribute("aria-label", newCta);
    icon.setAttribute("class", newIcon);

    // update theme attribute on HTML to switch theme in CSS
    document.querySelector("html").setAttribute("data-theme", newTheme);
    const darkSources = document.querySelectorAll("source");
    console.log(darkSources);

    darkSources.forEach((source) => {
      if (newTheme === "dark") {
        source.media = "all"; // Force l'image sombre
      } else if (newTheme === "light") {
        source.media = "not all"; // Désactive l'image sombre
      } else {
        source.media = "(prefers-color-scheme: dark)"; // Retour au mode auto
      }
    });

    // update in local storage
    localStorage.setItem("theme", newTheme);

    // update the currentThemeSetting in memory
    currentThemeSetting = newTheme;
  });
}

const thmBtn = document.querySelector(".toggleTheme");
const thmIco = document.querySelector(".icon-theme-toggle");

const token = localStorage.getItem("token");
let userName;
const userEl = document.getElementById("username");
const discoEl = document.getElementById("disco");
const logEl = document.getElementById("loga");
const userMenu = document.getElementById("userMenu");
//AJOUTER

async function init() {
  themeSwitch(thmBtn, thmIco);
  try {
    await GETUsername();
    if (userName !== undefined) {
      UserInterface();
    }
  } catch (err) {
    console.error("Erreur :", err);
  }
}

function UserInterface() {
  discoEl.addEventListener("click", () => {
    localStorage.removeItem("token");
  });
  console.log("appelé");

  logEl.style.display = "none";
  userMenu.style.display = "inline";
  userEl.innerHTML = userName;
}

async function GETUsername() {
  try {
    const response = await fetch(`http://localhost:3000/api/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token");
      return;
    }

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const doc = await response.json();
    console.log(doc);

    if (doc === null) {
      console.log("NO USERNAME");
      return;
    }

    userName = doc.username;
  } catch (error) {
    console.error("Impossible de récupérer USERNAME :", error);
  }
}

init();
