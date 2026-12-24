import * as common from "../script/common.js";
import * as character from "../script/character.js";
import * as costumes from "../script/costumes.js";
import * as props from "../script/props.js";

export let dbResource;
let curPlay_id;
let resourceFile;
let resFilTit;
let loadOpened = false;
let alertDel = false;

//nav
export const delBtnHtml = document.getElementById("delBtn");
export const saveBtnHtml = document.getElementById("saveBtn");
export const loadBtnHtml = document.getElementById("loadBtn");
const togLoad = document.getElementById("togLoad");
const loadHtml = document.getElementById("load");
const saveJSONHtml = document.getElementById("saveJSON");
const loadJSONHtml = document.getElementById("loadJSON");
const loadJSONFieldHtml = document.getElementById("loadJSONField");
const metaInfo_html = document.getElementById("metaInfo");
const created_html = document.getElementById("created");
const lastEdited_html = document.getElementById("lastEdited");
const contributors_html = document.getElementById("contributors");
const lastAuthor_html = document.getElementById("lastAuthor");
const playTitle_html = document.getElementById("playTitle");
const noPlayId_html = document.getElementById("noPlayId");
const toHideIfNoPlayId_html = document.getElementById("toHideIfNoPlayId");

let currentMetaData;
const curPlayIdKey = "currentPlayId";

//VAR AJOUTER

const token = localStorage.getItem("token");
let userName;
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
  userEl.innerHTML = userName;
  let attributes = {
    attType: ["href"],
    attValue: ["./editor-select.html"],
  };
  if (role === "editor" || role === "admin") {
    const li = common.createHtmlElement("li");
    const a = common.createHtmlElement(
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
    const li = common.createHtmlElement("li");

    const a = common.createHtmlElement(
      "a",
      attributes,
      "Tableau de bord administrateur",
      li,
    );
    userUl.prepend(li);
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
    console.log(doc);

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

    userName = doc.username;
    role = doc.role;
  } catch (error) {
    console.error("Impossible de récupérer USERNAME :", error);
  }
}

addEventListener("load", () => {
  loadPlayId();
  async function init() {
    try {
      await GETUsername();
      if (userName !== undefined) {
        UserInterface();
      } else {
        redirect();
        return;
      }
      await GETResource(curPlay_id);
      displayResInfo();
      exportDataToScripts();
      common.turnOffSaveBtn();
    } catch (err) {
      console.error("Erreur :", err);
    }
  }
  init();
});

function displayResInfo() {
  if (dbResource) {
    const name = dbResource.metaData.lastAuthor;
    const authors = dbResource.metaData.authors;
    let contributors = "";
    for (let index = 0; index < authors.length; index++) {
      const element = authors[index];
      if (index === 0) {
        contributors += `${element}`;
      } else {
        contributors += `, ${element}`;
      }
    }
    const created = dbResource.metaData.creationDate;
    const lastedit = dbResource.metaData.lastEditionDate;
    lastAuthor_html.innerHTML = `Par : <i>${name}</i>`;
    let oldDat = common.convertDateInFr(created, true);
    let newDat = common.convertDateInFr(lastedit, true);
    lastEdited_html.innerHTML = `Dernière modification : le ${newDat}`;
    //CONTINUER LES METADONNES
    created_html.innerHTML = `<small>Fichier créé le : ${oldDat}</small>`;
    contributors_html.innerHTML = `<small>Contributeurs et contributrices : ${contributors}</small>`;
  } else {
    metaInfo_html.style.display = "none";
  }
}

//FETCH CUR PLAY
function loadPlayId() {
  function loadFromLocalStorage(key) {
    let data = localStorage.getItem(key);
    if (data) {
      data = JSON.parse(data);
      return data;
    } else {
      return null;
    }
  }

  let idData = loadFromLocalStorage(curPlayIdKey);
  if (idData !== undefined) {
    playTitle_html.innerText = idData.name;
    curPlay_id = idData.id;
    resFilTit = idData.name.replace(/\s+/g, "-");
  } else {
    noPlayId_html.style.display = "block";
    toHideIfNoPlayId_html.style.display = "none";
  }
}

//COMMON
function initMetaData(boolIsResourceFile) {
  const today = common.fetchNewDate();
  let authors = [];
  const currentAuthor = userName;
  authors.push(userName);

  const newId = curPlay_id;
  const type = boolIsResourceFile ? "res" : "pln";
  const newMetaData = new metaData(
    newId,
    type,
    today,
    today,
    authors,
    currentAuthor,
  );
  return newMetaData;
}

export function prepareNewSaveFile(boolIsResourceFile) {
  //new meta
  currentMetaData = initMetaData(boolIsResourceFile);
  const newResourceFile = new resourceObject(
    currentMetaData,
    character.characterArray,
    character.actorArray,
    costumes.costumesArray,
    props.propsArray,
  );
  return newResourceFile;
}

export function overwriteFile(file) {
  // metaData

  let metaData = file.metaData;
  const today = common.fetchNewDate();
  const currentAuthor = userName;
  metaData.lastEditionDate = today;
  if (!metaData.authors.includes(currentAuthor)) {
    metaData.authors.push(currentAuthor);
  }
  metaData.lastAuthor =
    metaData.lastAuthor === currentAuthor ? metaData.lastAuthor : currentAuthor;
}

//save
export function saveInLocalStorage(file, name) {
  localStorage.setItem(name, JSON.stringify(file));
}

//JSON SAVE
const downloadJSONFile = (fileObject) => {
  const date = common.convertDateInFr(fileObject.metaData.creationDate, true);
  const link = document.createElement("a");
  const jsonElement = JSON.stringify(fileObject);
  const file = new Blob([jsonElement], { type: "application/json" });
  link.href = URL.createObjectURL(file);
  link.download = `${resFilTit}-${date}`;
  link.click();
  URL.revokeObjectURL(link.href);
};

//load

async function GETResource(id) {
  try {
    const response = await fetch(`/api/resources/${id}`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const doc = await response.json();

    if (doc === null) {
      delBtnHtml.disabled = true;
      console.log("aucune donnée de ressources pour cette pièce");
      return;
    }

    dbResource = doc;
    delBtnHtml.disabled = false;
  } catch (error) {
    console.error("Impossible de récupérer le document :", error);
  }
}

export function exportDataToScripts() {
  character.loadCharactersActorsFromLocal();
  costumes.loadCostumesFromLocal();
  props.loadPropsFromLocal();
}

//delete
//local

//VERSIONING

//ajouter code pour gérer les id

//RESSOURCE MODE

class resourceObject {
  constructor(metaData, characters, actors, costumes, props) {
    this.metaData = metaData;
    this.characters = characters;
    this.actors = actors;
    this.costumes = costumes;
    this.props = props;
  }
}

class metaData {
  constructor(id, type, creationDate, lastEditionDate, authors, lastAuthor) {
    this.id = id;
    this.creationDate = creationDate;
    this.lastEditionDate = lastEditionDate;
    this.authors = authors;
    this.lastAuthor = lastAuthor;
    this.type = type;
  }
}

//solution provisoire
//ces fonctions seront amenées à évoluer avec NODE + EXPRESS

async function POSTResource(resourceFile) {
  resourceFile._id = curPlay_id;
  const response = await fetch(`/api/resources`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(resourceFile),
  });
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem("token");
    window.location.href = "login.html";
    return;
  }
  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const result = await response.json();
  console.log("Réponse du serveur :", result);
  return result;
}

async function PUTResource(resourceFile, id) {
  const response = await fetch(`/api/resources/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(resourceFile),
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
async function DELETEResource() {
  const response = await fetch(`/api/resources/${curPlay_id}`, {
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
  window.location.reload();
  return result;
}

saveBtnHtml.addEventListener("click", () => {
  //pas de fichier ? créer un nouveau
  if (!dbResource) {
    dbResource = prepareNewSaveFile(true);
    POSTResource(dbResource);
    delBtnHtml.disabled = false;
  } else {
    //sinon écraser l'existant
    overwriteFile(dbResource);
    PUTResource(dbResource, curPlay_id);
  }
  common.turnOffSaveBtn();
});

saveJSONHtml.addEventListener("click", () => {
  resourceFile = prepareNewSaveFile(true);
  downloadJSONFile(resourceFile);
});

togLoad.addEventListener("click", () => {
  alertDel = saveJSONHtml.disabled ? false : true;
  if (!loadOpened) {
    if (alertDel) {
      const modalHeader = `Charger un fichier ressource ?`;
      let modalMain = "";
      modalMain = `<p>Il semblerait que vous ayez déjà commencé à créer du contenu. Si vous chargez un fichier ressource, ces données seront définitivement perdues (sauf si vous avez fait une sauvegarde <span class="material-symbols-rounded">save</span>, auquel cas la prochaine les écrasera). Confirmer ?</p>`;
      common.addModal(modalHeader, modalMain, openLoadMenu);
    } else {
      openLoadMenu();
    }
  } else {
    loadOpened = false;
    loadHtml.style.display = "none";
  }
  function openLoadMenu() {
    loadOpened = loadOpened ? false : true;
    loadOpened
      ? (loadHtml.style.display = "block")
      : (loadHtml.style.display = "none");
  }
});

loadJSONHtml.addEventListener("change", () => {
  let file = loadJSONHtml.files[0];
  const blob = new Blob([file], { type: "application/json" });
  if (file.name.match(/\.(txt|json)$/)) {
    const reader = new FileReader();

    reader.addEventListener("load", (e) => {
      dbResource = JSON.parse(reader.result);
      exportDataToScripts();
    });
    reader.readAsText(blob);
    loadHtml.style.display = "none";
    loadOpened = false;
    alertDel = false;
    common.turnOnSaveBtn();
    loadJSONFieldHtml.innerHTML = "Chargement réussi !";
    setTimeout(() => {
      loadJSONFieldHtml.innerHTML = "";
    }, 4000);
  } else {
    loadJSONFieldHtml.innerHTML =
      "Échec du chargement, vérifiez que votre fichier au format JSON et qu'il a été généré par cette application";
    setTimeout(() => {
      loadJSONFieldHtml.innerHTML = "";
    }, 4000);
  }
});

delBtnHtml.addEventListener("click", () => {
  const modalHeader = `Supprimer toutes les ressources de cette pièce ?`;
  let modalMain = "";
  modalMain = `<p>Les données supprimées seront définitivement perdues. Confirmer ?</p>`;
  common.addModal(modalHeader, modalMain, DELETEResource);
  // reload the current page
});

window.addEventListener("load", (event) => {});
