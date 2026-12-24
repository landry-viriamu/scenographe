const playSelectionScreen = document.getElementById("playSelectionScreen");
const noPlayDataText = document.getElementById("noPlayDataText");
const newPlayBtn = document.getElementById("newPlayBtn");
const playDataSlot = document.getElementById("playDataSlot");

//VAR AJOUTER

const token = localStorage.getItem("token");
let username;
let role;
const userEl = document.getElementById("username");
const discoEl = document.getElementById("disco");
const logEl = document.getElementById("loga");
const userMenu = document.getElementById("userMenu");
const userUl = document.getElementById("user-ul");

//AJOUTER

function redirect() {
  window.location.href = "index.html";
}

function UserInterface() {
  discoEl.addEventListener("click", () => {
    localStorage.removeItem("token");
  });
  logEl.style.display = "none";
  userMenu.style.display = "inline";
  userEl.innerHTML = username;
  let attributes = {
    attType: ["href"],
    attValue: ["./editor-select.html"],
  };
  if (role === "editor" || role === "admin") {
    const li = createHtmlElement("li");
    const a = createHtmlElement(
      "a",
      attributes,
      "Éditeur de mise en scène",
      li,
    );
    userUl.prepend(li);
  }
  attributes = {
    attType: ["href"],
    attValue: ["./admin-dashboard.html"],
  };
  if (role === "admin") {
    const li = createHtmlElement("li");

    const a = createHtmlElement(
      "a",
      attributes,
      "Tableau de bord administrateur",
      li,
    );
    userUl.prepend(li);
  }
}

let playId_array = [];
let dbdata;
let playData;

class playIds {
  constructor(idArray) {
    this.playIds = idArray;
  }
}
const playIdDataKey = "playIds";
const curPlayIdKey = "currentPlayId";

class playId {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}

function launchThemeButton() {
  const thmBtn = document.querySelector(".toggleTheme");
  const thmIco = document.querySelector(".icon-theme-toggle");
  themeSwitch(thmBtn, thmIco);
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
}

function updatePlaySlots() {
  if (playId_array.length > 0) {
    for (let index = 0; index < playId_array.length; index++) {
      const element = playId_array[index];
      const playId = element.id;
      const playName = element.name;
      addPlayArticle(playId, playName);
      //FAIRE LISTE DES ELEMENTS
    }
  }
}

async function init() {
  try {
    await GETUsername();
    if (username !== undefined) {
      UserInterface();
    } else {
      redirect();
    }
    await GETplayids("playids");
    updatePlaySlots();
    launchThemeButton();
  } catch (err) {
    console.error("erreur:", err);
  }

  async function GETplayids(id) {
    try {
      const response = await fetch(`/api/playids/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      const doc = await response.json();
      console.log(doc);

      if (doc === null || doc.ids.length === 0) {
        console.log("NO PLAY ID DATA");
        noPlayDataText.style.display = "block";
        return;
      }

      playId_array = doc.ids;
    } catch (error) {
      console.error("Impossible de récupérer le document :", error);
    }
  }

  async function GETUsername() {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.replace("./login.html");
      return;
    }

    try {
      const response = await fetch("/api/me", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      // Jeton expiré ou invalide -> on déconnecte et on renvoie au login
      if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.replace("./login.html");
        return;
      }

      if (!response.ok) {
        window.location.replace("./index.html");
        return;
      }

      // 1. On lit le JSON AVANT de vérifier le rôle
      const doc = await response.json();

      if (!doc) {
        console.log("NO USERNAME");
        return;
      }

      // 2. On vérifie que le rôle fait partie des rôles autorisés
      const allowedRoles = ["admin", "editor"];
      if (!allowedRoles.includes(doc.role)) {
        window.location.replace("./index.html"); // Redirige vers l'accueil plutôt que de déconnecter
        return;
      }
      role = doc.role;
      username = doc.username;
    } catch (error) {
      console.error("Impossible de récupérer USERNAME :", error);
    }
  }
}

addEventListener("load", () => {
  init();
});

function addPlayArticle(id, name) {
  let attributes = {
    attType: ["id"],
    attValue: [id],
  };
  const article = createHtmlElement("article", attributes);
  playDataSlot.appendChild(article);
  attributes = {
    attType: ["id", "href", "data-playId", "title", "aria-label", "class"],
    attValue: [`play-${id}`, "./scenesEditor.html", id, name, name, "playBtn"],
  };
  let innerHtml = name;
  const main = createHtmlElement("a", attributes, innerHtml, article);
  main.addEventListener("click", (e) => {
    const id = e.target.dataset.playid;
    let curPlay_id = new playId(id, name);
    localStorage.setItem(curPlayIdKey, JSON.stringify(curPlay_id));
  });
  attributes = {
    attType: [],
    attValue: [],
  };
  const footer = createHtmlElement("footer", attributes);
  let delTitle = "Supprimer données de mise en scène";
  attributes = {
    attType: [
      "id",
      "type",
      "data-playId",
      "title",
      "aria-label",
      "class",
      "value",
    ],
    attValue: [
      `delete-${id}`,
      "button",
      id,
      delTitle,
      delTitle,
      "outline secondary material-symbols-rounded",
      "delete",
    ],
  };
  const deleteInput = createHtmlElement("input", attributes, "", footer);
  deleteInput.addEventListener("click", () => {
    const titleModal = `<h4>Supprimer <cite>${name}</cite> ?</h4>`;
    const textModal = `<p>Cette action sera irréversible. Confirmer ?</p>`;
    addModal(titleModal, textModal, id);
  });
  article.appendChild(footer);
}

function deletePlay(playId) {
  async function DELETEPlayData(id) {
    const response = await fetch(`/api/playdatas/${id}`, {
      method: "DELETE",
      //IL FAUDRA AJOUTER UN TOKEN AU HEADER OU IL SE METTRA TOUT SEUL JE PENSE
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token");
      window.location.href = "login.html";
      return;
    }
    if (!response.ok) {
      //si pas de fichier, créer un nouveau fichier
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    const result = await response.json();
    console.log("Réponse du serveur :", result);
    return result;
  }
  async function DELETEResource(id) {
    const response = await fetch(`/api/resources/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token");
      window.location.href = "login.html";
      return;
    }
    if (!response.ok) {
      //si pas de fichier, créer un nouveau fichier
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const result = await response.json();
    console.log("Réponse du serveur :", result);
    return result;
  }
  async function PUTplayids(playids) {
    const response = await fetch(`/api/playids/playids`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(playids),
    });
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token");
      window.location.href = `login.html`;
      return;
    }
    if (!response.ok) {
      //si pas de fichier, créer un nouveau fichier
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const result = await response.json();
    console.log("Réponse du serveur :", result);
    return result;
  }

  const playHtml = document.getElementById(playId);
  playHtml.remove();
  const index = playId_array.findIndex((objet) => objet.id === playId);
  playId_array.splice(index, 1);
  // let playIdsData = new playIds(playId_array);
  let playids = {
    _id: "playids",
    ids: playId_array,
  };
  PUTplayids(playids);
  DELETEPlayData(playId);
  DELETEResource(playId);
  //fichier ressource
}

function createHtmlElement(type, attributes, innerHtml, target) {
  const fragment = document.createDocumentFragment();
  const element = document.createElement(type);
  if (attributes) {
    const { attType, attValue } = attributes;
    for (let index = 0; index < attType.length; index++) {
      const elementType = attType[index];
      const typeValue = attValue[index];
      element.setAttribute(elementType, typeValue);
    }
  }

  if (innerHtml) {
    element.innerHTML = innerHtml;
  }

  if (target) {
    fragment.appendChild(element);
    target.appendChild(fragment);
  }
  return element;
}

function addModal(titleText, mainText, id) {
  const headerHtml = document.getElementById("dialogHeader");
  const dialogHtml = document.getElementById("dialog");
  const mainHtml = document.getElementById("dialogMain");
  const footerHtml = document.getElementById("dialogFooter");

  //vide le contenu du modal
  headerHtml.innerHTML = "";
  mainHtml.innerHTML = "";
  footerHtml.innerHTML = "";

  const googleMaterial = "material-symbols-rounded";
  const picoOutline = "outline";

  //place les boutons et listeners correspondant au type de modal (info ou confirmation)
  let attributes = {
    attType: ["id", "class", "title", "aria-label"],
    attValue: [
      "modalCancel",
      `${googleMaterial} contrast ${picoOutline}`,
      "Annuler",
      "Annuler",
    ],
  };
  const cancel = createHtmlElement("button", attributes, "undo", footerHtml);
  cancel.addEventListener("click", () => {
    dialogHtml.close();
  });
  attributes = {
    attType: ["id", "class", "title", "aria-label"],
    attValue: [
      "modalConfirm",
      `${googleMaterial} contrast ${picoOutline}`,
      "Confirmer",
      "Confirmer",
    ],
  };
  const confirm = createHtmlElement("button", attributes, "check", footerHtml);
  confirm.addEventListener("click", () => {
    deletePlay(id);
    dialogHtml.close();
  });

  //gestion du contenu écrit
  headerHtml.innerHTML = titleText ? titleText : "";
  mainHtml.innerHTML = mainText ? mainText : "";
  //afficher modal
  dialogHtml.showModal();
}

newPlayBtn.addEventListener("click", () => {
  const id = "new";
  let curPlay_id = new playId(id);
  localStorage.setItem(curPlayIdKey, JSON.stringify(curPlay_id));
});
