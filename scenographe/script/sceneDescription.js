import * as common from "./plans_common.js";
import * as main from "./main_plans.js";
import * as dialog from "./dialogs.js";
import * as properties from "./plans_properties.js";

export let curPlay_id;
export let currentPartType;
export let index_currentScene;
export let index_currentAct;
export let index_currentPart;
let index_currentTransition; //encore inutilisé
let current_scenePartData; //inutilisé
export let playId_array = [];

export let playData;

let boolEditing = false;
let curPlayName;
let curAuths;
let editionName;
let transNam;
let count = 1;
let boolN;
let actNumToDel = 0;
export let cur_playInt;
export let cur_actInt;
export let cur_sceneInt;
export let cur_subSceneInt;
export let cur_sceneTransitionInt;
export let cur_sceneSubTransitionInt;
export let cur_textUrl;

let playids;

export let username;
export let userid;
export let role;
let allUsers = [];
let whitelist = [];
const token = localStorage.getItem("token");
const userEl = document.getElementById("username");
const discoEl = document.getElementById("disco");
const logEl = document.getElementById("loga");
const userMenu = document.getElementById("userMenu");
const userUl = document.getElementById("user-ul");

const statusEl = document.getElementById("users-status");
const listEl = document.getElementById("users-list");
const searchInput = document.getElementById("user-search");
const whitelistEl = document.getElementById("whitelist");
const wlBtn = document.getElementById("limit-audience");
const infWL = document.getElementById("inf-WL");
const infNoWL = document.getElementById("inf-noWL");
const usersDetails = document.getElementById("users-details");
const WLTable = document.getElementById("wl-table");
const savePrompt = document.getElementById("savePrompt");
const saveWlBtn = document.getElementById("save-wl");
const confidentialityEl = document.getElementById("confidentiality");
let boolWL = false;
let prevSaveBoolWL = false;

const futureWLText = `<h5>Paramètre programmé : Accès restreint</h5>
            <p>
              Après enregistrement <span class="material-symbols-rounded primary outline">save</span>, la consultation de cette mise en scène sera limitée
              aux personnes dans la liste « Autorisé·es ».
            </p>`;
const WLText = `<h5>Paramètre actuel : Accès restreint</h5>
            <p>
              La consultation de cette mise en scène est limitée
              aux personnes dans la liste « Autorisé·es ».
            </p>`;
const futurenoWLText = `<h5>Paramètre programmé : Accès libre</h5>
            <p>
              Après enregistrement <span class="material-symbols-rounded primary outline">save</span>, la mise en scène sera consultable par n'importe quelle personne
              visitant le site.
            </p>`;
const noWLText = `<h5>Paramètre actuel : Accès libre</h5>
            <p>
              La mise en scène est consultable par n'importe quelle personne
              visitant le site.
            </p>`;

async function GETplayids(id) {
  try {
    const response = await fetch(`/api/playids/${id}`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const doc = await response.json();

    if (doc === null) {
      playids = null;
      return;
    }
    playids = doc;
  } catch (error) {
    console.error("Impossible de récupérer le document :", error);
  }
}

function activateSaveWlBtn() {
  saveWlBtn.disabled = false;
}

function deactivateSaveWlBtn() {
  savePrompt.style.display = "none";
  saveWlBtn.disabled = true;
}

function whitelistFilter() {
  const userExists = whitelist.some((u) => u._id === userid);
  if (!userExists) {
    if (role === "admin") {
      return;
    }
    if (role === "editor") {
      window.location.replace("./editor-select.html");
    } else {
      window.location.replace("./index.html");
    }
  }
  console.log("whitelisted, access granted");
}

function loadWL() {
  const index = playId_array.findIndex((objet) => objet.id === curPlay_id);
  if (playId_array[index]) {
    if (playId_array[index].whitelist) {
      boolWL = true;
      prevSaveBoolWL = true;
      wlBtn.checked = true;
      whitelist = playId_array[index].whitelist;
      whitelist.forEach((user) => {
        const username = user.username;
        const id = user._id;
        addUserToWLTable(username, id, true);
        const boxTocheck = document.querySelector(
          `[data-id="${CSS.escape(id)}"]`,
        );
        if (boxTocheck) {
          boxTocheck.checked = true;
        }
      });
      if (boolWL) {
        infWL.style.display = "block";
        infWL.innerHTML = WLText;
        whitelistEl.style.display = "grid";
        infWL.style.display = "block";
        infNoWL.style.display = "none";
      } else {
        infNoWL.style.display = "block";
        infNoWL.innerHTML = noWLText;
      }
    }
  } else {
    console.log("Nouveau fichier, pas encore de whitelist");
  }
}

function saveWL() {
  const index = playId_array.findIndex((objet) => objet.id === curPlay_id);
  if (index !== -1) {
    if (boolWL) {
      playId_array[index].whitelist = whitelist;
      playIdsData.playIds = playId_array; // si bool wl est actif ajoute ou mets à jour wl
    } else {
      if (playId_array[index].whitelist) {
        delete playId_array[index].whitelist; // sinon retire-la
      }
    }
    playids = {
      _id: "playids",
      ids: playId_array,
    };
    PUTplayids(playids);
    deactivateSaveWlBtn();
    if (boolWL) {
      infWL.innerHTML = WLText;
    } else {
      infNoWL.innerHTML = noWLText;
    }
  }
}

// Ignore les majuscules et les accents pour une recherche souple
function normalizeText(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// Affiche uniquement les utilisateurs passés en paramètre
function renderUsers(usersToRender) {
  listEl.innerHTML = "";

  if (usersToRender.length === 0) {
    statusEl.textContent = "Aucune correspondance.";
    return;
  }

  statusEl.textContent = `${usersToRender.length} trouvé·es.`;

  usersToRender.forEach((user) => {
    //ajouter boutons
    const li = document.createElement("li");
    const label = document.createElement("label");
    let attributes = {
      attType: ["type", "name", "value", "data-id"],
      attValue: ["checkbox", "username", user.username, user._id],
    };
    const input = common.createHtmlElement("input", attributes, null, label);
    common.createHtmlElement("span", null, user.username, label);
    //cocher les personnes déjà ajoutées
    if (whitelist.length > 0) {
      const toCheck = whitelist.some((u) => u._id === user._id);
      if (toCheck) {
        input.checked = true;
      }
    }
    li.appendChild(label);
    listEl.appendChild(li);
  });
}

function addUserToWLTable(Nusername, Nid) {
  let attributes = {
    attType: ["scope", "class"],
    attValue: ["row", "user-row"],
  };

  const tr = common.createHtmlElement("tr", null, null, WLTable);
  const th = common.createHtmlElement("th", attributes, null, tr);
  const name = common.createHtmlElement("span", null, Nusername, th);

  attributes = {
    attType: ["class", "data-id"],
    attValue: ["material-symbols-rounded primary outline", Nid],
  };

  if (Nid !== userid) {
    const del = common.createHtmlElement(
      "button",
      attributes,
      "person_remove",
      th,
    );
    del.addEventListener("click", (e) => {
      const id = e.target.dataset.id;
      removeUserFromWL(id);
      del.parentElement.remove();
      uncheckbox(id); //décoche dans la liste
    });
  }
}

function uncheckbox(id) {
  const boxToUncheck = document.querySelector(`[data-id="${CSS.escape(id)}"]`);
  if (boxToUncheck) {
    boxToUncheck.checked = false;
  }
}

function removeUserFromWL(id) {
  const i = whitelist.findIndex((element) => element._id === id);
  if (i !== -1) {
    whitelist.splice(i, 1);
    activateSaveWlBtn();
  }
}

async function fetchUsers() {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.replace("./login.html");
    return;
  }

  try {
    const response = await fetch("/api/users", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      statusEl.textContent = "Impossible de charger les utilisateurs.";
      return;
    }

    allUsers = await response.json();
    allUsers = allUsers.filter((user) => user._id !== userid);
    renderUsers(allUsers);
  } catch (error) {
    console.error("Erreur réseau :", error);
    statusEl.textContent = "Erreur réseau lors du chargement.";
  }
}

function initWL() {
  fetchUsers();
  // Filtre instantanément à chaque lettre tapée ou effacée
  searchInput.addEventListener("input", (event) => {
    const query = normalizeText(event.target.value.trim());

    if (!query) {
      renderUsers(allUsers);
      usersDetails.removeAttribute("open");
      return;
    }

    const filtered = allUsers.filter((user) =>
      normalizeText(user.username).includes(query),
    );

    renderUsers(filtered);
    usersDetails.setAttribute("open", "true");

    if (filtered.length === 0) {
      usersDetails.removeAttribute("open");
    }
  });
  wlBtn.addEventListener("change", () => {
    boolWL = wlBtn.checked === true ? true : false;
    if (boolWL) {
      whitelistEl.style.display = "grid";
      infWL.style.display = "block";
      infNoWL.style.display = "none";
      if (boolWL !== prevSaveBoolWL) {
        infWL.innerHTML = futureWLText;
      } else {
        infWL.innerHTML = WLText;
      }
      //ajouter utilisateur seulement si wl est defaut
      if (whitelist.length === 0) {
        let currentUser = {
          username: username,
          _id: userid,
        };
        whitelist.push(currentUser);
      }
      // else {
      //   //reset checkboxes
      //   const checkboxes = document.querySelectorAll('.dropdown input[name="username"]:checked');
      //   for (const box of checkboxes) {
      //     box.checked = false;
      //   }
      //   //check boxes
      //   whitelist.forEach((user) => {
      //     const username = user.username;
      //     const id = user._id;
      //     addUserToWLTable(username, id, true);
      //     const boxTocheck = document.querySelector(
      //       `[data-id="${CSS.escape(id)}"]`,
      //     );
      //     if (boxTocheck) {
      //       boxTocheck.checked = true;
      //     }
      //   });
      // }
    } else {
      whitelistEl.style.display = "none";
      infWL.style.display = "none";
      infNoWL.style.display = "block";
      if (boolWL !== prevSaveBoolWL) {
        infNoWL.innerHTML = futurenoWLText;
      } else {
        infWL.innerHTML = noWLText;
      }
      //desactiver le param ne détruit pas la wl en cours
    }
    if (boolWL !== prevSaveBoolWL) {
      activateSaveWlBtn();
    } else {
      deactivateSaveWlBtn();
    }
  });

  saveWlBtn.addEventListener("click", () => {
    saveWL();
  });

  usersDetails.addEventListener("change", () => {
    activateSaveWlBtn();
    savePrompt.style.display = "block";
    whitelist = Array.from(
      document.querySelectorAll('.dropdown input[name="username"]:checked'),
    ).map((input) => ({
      username: input.value,
      _id: input.dataset.id,
    }));
    let currentUser = {
      username: username,
      _id: userid,
    };
    whitelist.push(currentUser);
    WLTable.innerHTML = ""; //reset à chaque actualisation pour retirer les box unchecked
    usersDetails.open = false; // Referme le <details> après sélection
    //trier dans l'ordre alphabétique
    whitelist.sort((a, b) =>
      a.username.localeCompare(b.username, "fr", { sensitivity: "base" }),
    );
    whitelist.forEach((user) => {
      const username = user.username;
      const id = user._id;
      addUserToWLTable(username, id, true);
    });
  });
}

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
    attValue: ["./admin.html"],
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

    if (!doc) {
      console.log("NO USERNAME");
      return;
    }

    // 2. On vérifie que le rôle fait partie des rôles autorisés
    const allowedRoles = ["admin", "editor"];
    if (!allowedRoles.includes(doc.role)) {
      // window.location.replace("./index.html"); // Redirige vers l'accueil plutôt que de déconnecter
      return;
    }

    username = doc.username;
    role = doc.role;
    userid = doc.id;
  } catch (error) {
    console.error("Impossible de récupérer USERNAME :", error);
  }
}

const actsTable = document.getElementById("actsTable");
const scnSelectClassName = "scn-slct";
const mapPlayName = document.getElementById("mapPlayName");
const noResourceData_html = document.getElementById("noResourceData");
const planEditMain = document.getElementById("planEditMain");
const sceneSelection_dropdown = document.getElementById(
  "sceneSelection_dropdown",
);
class playIds {
  constructor(idArray) {
    this.playIds = idArray;
  }
}
const curPlayIdKey = "currentPlayId";
const playIdDataKey = "playIds";
export let playIdsData = new playIds(playId_array);

export class scenePartMetaData {
  constructor(lastEditionDate, lastAuthor) {
    this.lastEditionDate = lastEditionDate;
    this.lastAuthor = lastAuthor;
    this.textUrl = "";
  }
}
export class scenePartData {
  constructor(metaData) {
    this.metaData = metaData;
    this.actors = [];
    this.props = [];
    this.prefab = [];
  }
}
class playId {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}
export class scene {
  constructor() {
    this.sceneParts = [];
    this.sceneTransitions = [];
  }
}
export class scenesArray {
  constructor(scenes = []) {
    this.scenes = scenes;
  }
}
class play {
  constructor(playMetadata) {
    this.playMetadata = playMetadata;
    this.acts = [];
  }
}
//FORMULAIRE POUR RECUPERER CES DONNEES SUR LA PAGE, EFFACE AU RELOAD
let playFormInfo = {
  playName: "",
  authorsNames: [],
  editionName: "",
  translationName: "",
  actNum: 1,
  actDenominationType: false,
  cur_textUrl: "",
};
// const playSelectionScreen = document.getElementById("playSelectionScreen");
// const noPlayDataText = document.getElementById("noPlayDataText");
// const newPlayBtn = document.getElementById("newPlayBtn");
// const playDataSlot = document.getElementById("playDataSlot");

const playScreen = document.getElementById("playScreen");
const playForm = document.getElementById("playForm");
const playNameInput = document.getElementById("playNameInput");
const playAuthorInput = document.getElementById("playAuthorInput");
const playEditionInput = document.getElementById("playEditionInput");
const playTranslationInput = document.getElementById("playTranslationInput");
const playActsNumberInput = document.getElementById("playActsNumber");
const actDenominationTypeInput = document.getElementById("actDenominationType");
const textUrlInput = document.getElementById("textUrlInput");
const textInpts = [
  playNameInput,
  playAuthorInput,
  playEditionInput,
  playTranslationInput,
  playActsNumberInput,
  actDenominationTypeInput,
  textUrlInput,
];
const playForm_returnBtn = document.getElementById("playForm_returnBtn");
const playForm_openBtn = document.getElementById("playForm_openBtn");
const playFormConfirmBtn = document.getElementById("playFormConfirmBtn");
playFormConfirmBtn.disabled = true;
const playForm_btns = [playForm_openBtn, playForm_returnBtn];
let act_suppression_btns;

function launchThemeButton() {
  const thmBtn = document.querySelector(".toggleTheme");
  const thmIco = document.querySelector(".icon-theme-toggle");
  common.themeSwitch(thmBtn, thmIco);
}

function boolPart() {
  if (playData.playMetadata.actDenominationType) {
    return true;
  }
  return false;
}

function deleteAct() {
  playData.acts.splice(actNumToDel, 1);
  playData.playMetadata.actNum--;
  savePlayDataInLocal();
  updatePlayInfo();
  generateAllTables();
}

//Play menu
playForm_btns.forEach((element) => {
  element.addEventListener("click", (e) => {
    switch (e.target) {
      case playForm_openBtn:
        playForm.style.display = "block";
        playScreen.style.display = "none";
        editPlayInfo();
        break;
      case playForm_returnBtn:
        function playFormReturn() {
          if (!playData) {
          } else {
            playForm.style.display = "none";
            playScreen.style.display = "block";
          }
        }
        playFormReturn();

        break;

      default:
        break;
    }
  });
});

function checkPlaysData() {
  if (playData) {
    return true;
  } else {
    return false;
  }
}

async function loadPlayIds() {
  try {
    await GETplayids("playids");
    if (playids) {
      if (playids.ids.length > 0) {
        playId_array = playids.ids;
        playIdsData.playIds = playId_array;
      } else {
        console.log("NO PLAY ID DATA");
        startNewPlayCreation();
      }
    } else {
      console.log("NO PLAY ID DATA");
      startNewPlayCreation();
    }
  } catch (err) {
    console.error("Erreur :", err);
  }
}

function loadFromLocalStorage(key) {
  let data = localStorage.getItem(key);
  if (data) {
    data = JSON.parse(data);
    return data;
  } else {
    return null;
  }
}

async function GETplayData(id) {
  try {
    const response = await fetch(`/api/playdatas/${id}`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const doc = await response.json();

    if (doc === null) {
      return;
    }
    playData = doc;
    boolDBPlayData = true;
  } catch (error) {
    console.error("Impossible de récupérer le document :", error);
  }
}

async function loadPlayData() {
  let idData = loadFromLocalStorage(curPlayIdKey);

  if (idData.id !== "new") {
    curPlay_id = idData.id;
    // playData = loadFromLocalStorage(curPlay_id);
    await GETplayData(curPlay_id);
    updatePlayInfo();
    playScreen.style.display = "block";
  } else {
    console.log("started new play");
    startNewPlayCreation(); //BEGIN CREATE NEW PLAY
  }
}

function startNewPlayCreation() {
  // playSelectionScreen.style.display = "none";
  playForm.style.display = "block";
  noResourceData_html.style.display = "none";

  //reset data au cas où création de plusieurs pièces successivement
  playFormInfo.playName = "";
  playFormInfo.authorsNames = [];
  playFormInfo.editionName = "";
  playFormInfo.translationName = "";
  playFormInfo.actNum = 1;
  playFormInfo.actDenominationType = false;
  playFormInfo.url = "";
}

export function checkIfSuppressionRisk() {
  if (playData) {
    let prevCount = playData.playMetadata.actNum;
    let delta = count - prevCount;
    if (delta < 0) {
      const title = "<h2>Confirmer les modifications ?</h2>";
      const description =
        "<p>Il semblerait que vous ayez réduit le nombre de parties ou d'actes de cette pièce. Des données seront effacées si vous poursuivez.</p> <p>La suppression sera définitive et débutera par le dernier acte ou la dernière partie de la pièce pour atteindre le nombre que vous avez indiqué.</p> <p>Confirmer ?</p>";
      common.addModal(title, description, confirmPlayInfo);
    } else {
      confirmPlayInfo();
    }
  }
}

export function editPlayInfo() {
  boolEditing = true;
  playFormConfirmBtn.disabled = true;
  if (playData) {
    //répercuter les informations dans PlayFormInfo
    count = playData.playMetadata.actNum;
    curPlayName = playData.playMetadata.playName;
    curAuths = playData.playMetadata.authorsNames;
    editionName = playData.playMetadata.editionName;
    transNam = playData.playMetadata.translationName;
    boolN = playData.playMetadata.actDenominationType;
    cur_textUrl = playData.playMetadata.url;
    playNameInput.value = curPlayName;
    if (curAuths) {
      for (let index = 0; index < curAuths.length; index++) {
        const element = curAuths[index];
        if (index === 0) {
          playAuthorInput.value = element;
        } else {
          playAuthorInput.value += `, ${element}`;
        }
      }
    } else {
      playAuthorInput.value = "";
    }
    if (editionName) {
      playEditionInput.value = editionName;
    }
    if (transNam) {
      playTranslationInput.value = transNam;
    }
    if (count) {
      playActsNumberInput.value = count;
    }
    if (boolN) {
      actDenominationTypeInput.checked = boolN ? true : false;
    }
    if (cur_textUrl) {
      textUrlInput.value = cur_textUrl;
    }
  }
}
function confirmPlayInfo() {
  let prevCount;
  if (playData) {
    prevCount = playData.playMetadata.actNum;
  }
  let httpsUrl;
  if (cur_textUrl) {
    let cleanUrl = cur_textUrl.trim();
    httpsUrl = /^https?:\/\//i.test(cleanUrl)
      ? cleanUrl
      : `https://${cleanUrl}`;
  }
  playFormInfo = {
    playName: curPlayName,
    authorsNames: curAuths,
    editionName: editionName,
    translationName: transNam,
    actNum: count,
    actDenominationType: boolN,
    url: httpsUrl,
  };
  if (!playData) {
    addNewPlay(playFormInfo);
    noResourceData_html.style.display = "block";
  } else {
    boolEditing = false;
    //overwrite informations
    let delta = count - prevCount;
    if (delta > 0) {
      for (let index = 0; index < delta; index++) {
        const actAdded = new scenesArray();
        playData.acts.push(actAdded);
      }
    } else if (delta < 0) {
      let positiveDelta = Math.abs(delta);
      for (let index = 0; index < positiveDelta; index++) {
        playData.acts.pop();
      }
    }
    playData.playMetadata.actNum = playFormInfo.actNum;
    playData.playMetadata.playName = playFormInfo.playName;
    playData.playMetadata.authorsNames = playFormInfo.authorsNames;
    playData.playMetadata.editionName = playFormInfo.editionName;
    playData.playMetadata.translationName = playFormInfo.translationName;
    playData.playMetadata.actDenominationType =
      playFormInfo.actDenominationType;
    playData.playMetadata.url = playFormInfo.url;
  }
  savePlayDataInLocal();
  playForm.style.display = "none";
  playScreen.style.display = "block";
  updatePlayInfo();
  generateAllTables();
}

let characterArray;
let costumesArray;

textInpts.forEach((element) => {
  element.addEventListener("input", (e) => {
    switch (e.target) {
      case playNameInput:
        const isName = common.checkIfValidName(e.target.value);
        if (isName) {
          let result = e.target.value;
          curPlayName = common.capitalizeFirstLetter(common.trimText(result));
          playNameInput.setAttribute("aria-invalid", "false");
          playFormConfirmBtn.disabled = false;
        } else {
          playNameInput.setAttribute("aria-invalid", "true");
          playFormConfirmBtn.disabled = true;
        }
        break;
      case playAuthorInput:
        const playAuthorsList = document.getElementById("playAuthorsList");

        const isAuthName = common.checkIfValidName(e.target.value);
        if (isAuthName) {
          let result = e.target.value;
          curAuths = result
            .split(",")
            .map((element) => common.capitalizeFirstLetter(element.trim()));
          playFormConfirmBtn.disabled = false;
          playAuthorsList.innerText = curAuths.length;
        } else {
          playAuthorsList.innerText = "aucune";
          curAuths = undefined;
        }
        break;
      case playEditionInput:
        const isEdName = common.checkIfValidName(e.target.value);
        if (isEdName) {
          let result = e.target.value;
          result = common.capitalizeFirstLetter(common.trimText(result));
          editionName = result;
          playFormConfirmBtn.disabled = false;
        } else {
          editionName = undefined;
        }
        break;
      case playTranslationInput:
        const isTradName = common.checkIfValidName(e.target.value);
        if (isTradName) {
          let result = e.target.value;
          result = common.capitalizeFirstLetter(common.trimText(result));
          transNam = result;
          playFormConfirmBtn.disabled = false;
        } else {
          transNam = undefined;
        }
        break;
      case playActsNumberInput:
        count = e.target.value;
        playFormConfirmBtn.disabled = false;
        break;
      case actDenominationTypeInput:
        boolN = boolN ? false : true;
        const label = document.getElementById("playActsNumber_label");
        label.innerText = boolN ? "de parties" : "d'actes";
        playFormConfirmBtn.disabled = false;
        break;
      case textUrlInput:
        cur_textUrl = e.target.value;
        playFormConfirmBtn.disabled = false;
        break;

      default:
        break;
    }
  });
});

playFormConfirmBtn.addEventListener("click", () => {
  if (!playData) {
    confirmPlayInfo();
  } else {
    checkIfSuppressionRisk();
  }
});
//mettre à jour la fiche descriptive
export function updatePlayInfo() {
  //fetch
  const playNameSlot = document.querySelectorAll(".playNameSlot");
  const playDescriptionSlot = document.getElementById("playDescriptionSlot");
  const authorsSlot = document.getElementById("authorsSlot");
  const editorSlot = document.getElementById("editorSlot");
  const translationSlot = document.getElementById("translationSlot");
  const actNumSlot = document.getElementById("actNumSlot");

  const boolactPart = playData.playMetadata.actDenominationType;
  const partDenom = boolactPart ? "de parties" : "d'actes";
  const name = playData.playMetadata.playName;
  let authors = playData.playMetadata.authorsNames;
  if (authors === undefined) {
    authors = "";
  }
  const edition = playData.playMetadata.editionName;
  const transl = playData.playMetadata.translationName;
  const actN = playData.playMetadata.actNum;
  const url = playData.playMetadata.url;

  //fill
  //name
  if (name) {
    for (const element of playNameSlot) {
      element.innerHTML = `<cite>${name}</cite>`;
    }
  }
  if (authors.length > 0) {
    //authors
    for (let index = 0; index < authors.length; index++) {
      const element = authors[index];
      if (index === 0) {
        authorsSlot.innerHTML = element;
      } else {
        authorsSlot.innerHTML += `, ${element}`;
      }
    }
  }
  playDescriptionSlot.innerHTML = "";
  if (edition) {
    //editor
    playDescriptionSlot.innerHTML += `<li id="editorSlot"><strong>Édition</strong> : ${edition}</li>`;
  }
  if (transl) {
    //trans
    playDescriptionSlot.innerHTML += `<li id="translationSlot"><strong>Traduction</strong> : ${transl}</li>`;
  }
  //actNum
  playDescriptionSlot.innerHTML += `<li id="actNumSlot"><strong>Nombre ${partDenom}</strong> : ${actN}</li>`;
  //url
  if (url) {
    playDescriptionSlot.innerHTML += `<li id="urlSlot"><a href="${url}" target="_blank" rel="noopener noreferrer">Accès au texte <span class="material-symbols-rounded">open_in_new</span></a></li>`;
  }
}

//créer un nouvel objet Pièce
function addNewPlay(meta) {
  const {
    playName,
    authorsNames,
    editionName,
    translationName,
    actNum,
    actDenominationType,
    url,
  } = meta;
  playData = new play(meta);
  for (let index = 0; index < parseInt(actNum); index++) {
    playData.acts.push(new scenesArray());
  }
}

let boolDBPlayData = false;

function savePlayDataInLocal() {
  if (!curPlay_id) {
    curPlay_id = getId(10);
    //référencer le nouvel id et son nom
    const newid = new playId(curPlay_id, playData.playMetadata.playName);
    playId_array.push(newid);
    playIdsData.playIds = playId_array;
  } else {
    //mise à jour du nom si changement il y a eu
    const index = playId_array.findIndex((objet) => objet.id === curPlay_id);
    playId_array[index].name = playData.playMetadata.playName;
    playIdsData.playIds = playId_array;
  }
  //mise à jour de current Play Id (ajout du nom)

  let curPlay_idExport = new playId(curPlay_id, playData.playMetadata.playName);
  // localStorage.setItem(playIdDataKey, JSON.stringify(playIdsData));
  localStorage.setItem(curPlayIdKey, JSON.stringify(curPlay_idExport));
  // localStorage.setItem(curPlay_id, JSON.stringify(playData));

  if (!boolDBPlayData) {
    playData._id = curPlay_id;
    POSTPlaydata(playData);
  } else {
    PUTPlaydata(playData, curPlay_id);
  }

  async function POSTPlaydata(playdata) {
    try {
      const response = await fetch(`/api/playdatas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(playdata),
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
      boolDBPlayData = true;
      return result;
    } catch (err) {
      console.error(err);
    }
  }

  async function PUTPlaydata(playdata, id) {
    try {
      const response = await fetch(`/api/playdatas/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(playdata),
      });
      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        window.location.href = "login.html";
        return;
      }
      if (!response.ok) {
        //si pas de fichier, créer un nouveau fichier
        throw new Error(`Playdata Erreur HTTP : ${response.status}`);
      }

      const result = await response.json();
      console.log("Réponse du serveur :", result);
      return result;
    } catch (err) {
      console.error(err);
    }
  }

  if (!playids) {
    playids = {
      _id: "playids",
      ids: playId_array,
    };
    POSTplayids(playids);
  } else {
    playids = {
      _id: "playids",
      ids: playId_array,
    };
    PUTplayids(playids);
  }

  async function POSTplayids(playids) {
    //verifier que playids existe

    const response = await fetch(`/api/playids`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(playids),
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
    console.log("Playids Réponse du serveur :", result);
    return result;
  }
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
    window.location.href = "login.html";
    return;
  }
  if (!response.ok) {
    //si pas de fichier, créer un nouveau fichier
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const result = await response.json();
  console.log("Playids Réponse du serveur :", result);
  return result;
}

function addNewScene(actInt) {
  playData.acts[actInt].scenes.push(new scene());
}

function addNewScenePart(actInt, sceneInt) {
  const today = common.fetchNewDate();
  let authors = [];
  const currentAuthor = username;
  authors.push(username);
  let meta = new scenePartMetaData(today, currentAuthor);
  const newScenePart = new scenePartData(meta);
  playData.acts[actInt].scenes[sceneInt].sceneParts.push(newScenePart);
  //UPDATE CUR SCENE PART
  current_scenePartData = newScenePart;
}

//pour save in local DATA
export function getId(length) {
  let chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let res = "";
  for (let i = 0; i < length; i++) {
    res += chars[Math.floor(Math.random() * chars.length)];
  }
  return res;
}

function generateActTable(actData, i) {
  //resets all before adding

  let actNumber = i + 1;
  let actOrPart = "Partie";
  const wrapper = common.createHtmlElement("div", null, null, actsTable);

  if (!playData.playMetadata.actDenominationType) {
    actNumber = common.intToRoman(actNumber);
    actOrPart = "Acte";
  }
  const actTitle = common.createHtmlElement("h3", null, null, wrapper);
  let attributes = {
    attType: ["class", "data-actValue"],
    attValue: ["act_suppression material-symbols-rounded outline primary", i],
  };

  //BOUTON SUPPRIMER  A ENLEVER EN MODE LECTEUR
  const deleteActBtn = common.createHtmlElement(
    "button",
    attributes,
    "delete",
    actTitle,
  );
  actTitle.innerHTML += `${actOrPart} ${actNumber}`;
  //proceed to scenes
  const scenesArray = actData.scenes;

  const headTitlesArray = ["Scène", "Comédien·nes sur scène", ""];
  let output_scenesArray = [];
  //vérifie si le actDATA contient au moins une scène
  if (scenesArray.length > 0) {
    //pour chaque scène
    for (let scIndex = 0; scIndex < scenesArray.length; scIndex++) {
      let sceneArray = [];
      const scene = scenesArray[scIndex]; //VERIFIER SUR CLASS
      const sceneNumber = `<button title="Accès à la scène ${scIndex + 1}" class="outline primary ${scnSelectClassName}" data-actValue="${i}" data-scnValue="${scIndex}">${scIndex + 1}</button>`;
      attributes = {
        attType: [
          "class",
          "data-actvalue",
          "data-scnvalue",
          "title",
          "data-tooltip",
          "data-placement",
        ],
        attValue: [
          `outline primary ${scnSelectClassName}`,
          i,
          scIndex,
          `Accès à la scène ${scIndex + 1}`,
          `Accès à la scène ${scIndex + 1}`,
          "right",
        ],
      };
      const scBtn = common.createHtmlElement(
        "button",
        attributes,
        `${scIndex + 1}`,
      );
      scBtn.addEventListener("click", (e) => {
        confidentialityEl.style.display = "none";
        index_currentAct = parseInt(scBtn.dataset.actvalue);
        index_currentScene = parseInt(scBtn.dataset.scnvalue);
        index_currentPart = 0;
        currentPartType = "scn";
        startNewMap();
        properties.importPlayData();
        properties.loadMapPart(
          index_currentAct,
          index_currentScene,
          index_currentPart,
          currentPartType,
        );
      });
      sceneArray.push(scBtn);

      //récolte les données de la scène pour constituer la distri

      let names = [];
      let characters = [];
      let costumes = [];
      let colors = [];
      let playis = [];
      // const actorsData = scene.sceneParts[0].actors;
      let actorsDataAll = [];
      // parties normales
      if (scene.sceneParts.length > 0) {
        for (let index = 0; index < scene.sceneParts.length; index++) {
          const part = scene.sceneParts[index];
          for (let index = 0; index < part.actors.length; index++) {
            const actor = part.actors[index];
            const parent = actor.parentId;
            //filtrer les acteurs hors-scène (sur toute le scène)
            switch (parent) {
              case "loge":
              case "coulisse":
              case "estradeCoulisse":
                break;

              default:
                actor.playi = index;
                actorsDataAll.push(actor);
                break;
            }
          }
        }
      }

      let actorsData = actorsDataAll.reduce((acc, item) => {
        const existant = acc.find((el) => el.objectName === item.objectName);
        if (existant) {
        } else {
          acc.push({ ...item });
        }
        return acc.reverse ? acc : acc;
      }, []);

      //recolte les données de chaque acteur
      if (actorsData.length > 0) {
        //DISTRI
        for (let index = 0; index < actorsData.length; index++) {
          const actor = actorsData[index];
          const playi = actor.playi;
          const name = actor.actorName;
          const color = actor.color;
          const costumeIndex = actor.costumeIndex;
          const characterindex = actor.characterName;
          playis.push(playi);
          names.push(name);
          colors.push(color);
          costumes.push(costumeIndex);
          characters.push(characterindex);
        }

        //DETAILS HTML
        const details = common.createHtmlElement("details");
        let summaryContent = "";
        for (let index = 0; index < names.length; index++) {
          const element = names[index];
          if (index === 0) {
            summaryContent += `${element}`;
          } else {
            summaryContent += `, ${element}`;
          }
        }
        attributes = {
          attType: ["role", "class"],
          attValue: ["button", "outline contrast"],
        };
        const summary = common.createHtmlElement(
          "summary",
          attributes,
          summaryContent,
          details,
        );
        distibUl();
        function distibUl() {
          attributes = {
            attType: ["class"],
            attValue: ["dlModal"],
          };
          const ul = common.createHtmlElement("dl", attributes, null, details);

          for (let index = 0; index < names.length; index++) {
            const name = names[index];
            const wrapper = common.createHtmlElement("li", null, null, ul);
            const li = common.createHtmlElement("dt", null, null, wrapper);
            const cls = `act${index}Name`;
            let indexes = {
              act: i,
              sce: scIndex,
              pt: 0,
              typ: "scn",
            };
            const namelink = dialog.createNameLinkOutOfDialog(
              name,
              cls,
              colors[index],
              "act",
              playis[index],
              indexes,
            );
            li.appendChild(namelink);
            attributes = {
              attType: ["class"],
              attValue: ["material-symbols-rounded"],
            };
            if (characters[index] || costumes[index]) {
              const arr = common.createHtmlElement(
                "span",
                attributes,
                " trending_flat",
                li,
              );
            }
            if (characters[index] !== undefined) {
              const dd0 = common.createHtmlElement("dd", null, null, wrapper);
              const ico = common.createHtmlElement(
                "span",
                attributes,
                "theater_comedy ",
                dd0,
              );

              const charalink = dialog.createCharaLinkOutOfDialog(
                characters[index],
                indexes,
              );
              dd0.appendChild(charalink);
            }
            if (costumes[index] !== undefined) {
              const dd1 = common.createHtmlElement("dd", null, null, wrapper);
              const ico1 = common.createHtmlElement(
                "span",
                attributes,
                "apparel ",
                dd1,
              );
              const costume = dialog.createCostumeLinkOutOfDialog(
                costumes[index],
                indexes,
              );
              dd1.appendChild(costume);
            }
          }
        }
        sceneArray.push(details);
      } else {
        const details = common.createHtmlElement("details");
        attributes = {
          attType: ["role", "class"],
          attValue: ["button", "outline contrast"],
        };
        const summary = common.createHtmlElement(
          "summary",
          attributes,
          "Aucun·e comédien·ne dans cette scène",
          details,
        );
        sceneArray.push(details);
      }

      //DELETE HTML
      attributes = {
        attType: ["class", "data-scnvalue"],
        attValue: [
          "scn_suppression material-symbols-rounded outline secondary",
          scIndex,
        ],
      };
      const deleteScnBtn = common.createHtmlElement(
        "button",
        attributes,
        "delete",
      );
      deleteScnBtn.addEventListener("click", () => {
        function del() {
          scenesArray.splice(scIndex, 1);
          savePlayDataInLocal();
          generateAllTables();
        }
        let title = `<h2>Supprimer la scène ${scIndex + 1} ?`;
        let text = `<p>Toutes les sections et transitions contenues dans la scène ${scIndex + 1} seront définitivement supprimées.</p> Confirmer ?`;
        common.addModal(title, text, del);
      });
      sceneArray.push(deleteScnBtn);
      output_scenesArray.push(sceneArray);
    }
    if (output_scenesArray.length > 0) {
      common.createTable(headTitlesArray, output_scenesArray, wrapper);
    }

    //FAIRE LE BOUTON AJOUTER SCENE, PARTIRA EN MODE LECTEUR
  } else {
    console.log("pas de données pour cet acte");
  }
  attributes = {
    attType: ["class", "type", "value", "data-actValue", "title"],
    attValue: [
      "outline contrast",
      "button",
      "Ajouter une nouvelle scène",
      i,
      `Ajouter une nouvelle scène à ${actOrPart} ${actNumber}`,
    ],
  };
  const addBtn = common.createHtmlElement("input", attributes, null, wrapper);
  addBtn.addEventListener("click", () => {
    //ICI QUE LE MENU PERMET DE CREER UNE NOUVELLE SCENE
    addNewScene(i);
    confidentialityEl.style.display = "none";
    let iScene = playData.acts[i].scenes.length - 1;
    addNewScenePart(i, iScene);
    index_currentAct = i;
    index_currentScene = iScene;
    index_currentPart = 0;
    index_currentTransition = 0;
    currentPartType = "scn";
    startNewMap();
    properties.importPlayData();
  });
}

function startNewMap() {
  planEditMain.style.display = "grid";
  playScreen.style.display = "none";
  actsTable.style.display = "none";
}

export function generateAllTables() {
  actsTable.innerHTML = "";
  for (let index = 0; index < playData.acts.length; index++) {
    const element = playData.acts[index];
    generateActTable(element, index);
  }
  act_suppression_btns = document.querySelectorAll(".act_suppression");
  for (const element of act_suppression_btns) {
    if (element.dataset.actvalue === "0" && playData.acts.length === 1) {
      element.disabled = true;
    }
    element.addEventListener("click", (e) => {
      const boolIsPart = boolPart();
      const actNam = boolIsPart ? "l'acte" : "la partie";
      actNumToDel = parseInt(e.target.dataset.actvalue);
      let title = `<h2>Supprimer ${actNam} ${actNumToDel + 1} ?`;
      let text = `<p>Toutes les scènes contenues dans ${actNam} ${actNumToDel + 1} seront définitivement supprimées.</p> Confirmer ?`;
      common.addModal(title, text, deleteAct);
    });
  }
}

export function launchScene() {
  async function init() {
    launchThemeButton();
    try {
      await GETUsername();
      if (username !== undefined) {
        UserInterface();
        initWL();
      } else {
        redirect();
        return;
      }
      await loadPlayIds();

      if (playId_array.length > 0) {
        await loadPlayData();
        checkPlaysData();
        characterArray = main.characterArray;
        costumesArray = main.costumesArray;
        loadWL();
        whitelistFilter();
        if (playData) {
          if (main.actorArray) {
            function updatePlayData(playdata) {
              const actorArray = main.actorArray;
              const costumesArray = main.costumesArray;
              const characterArray = main.characterArray;
              const propsArray = main.propsArray;

              const acts = playdata.acts;

              //actorArray
              function updateActorData() {
                for (let ai = 0; ai < actorArray.length; ai++) {
                  const actor = actorArray[ai];

                  for (let index = 0; index < acts.length; index++) {
                    const act = acts[index];
                    for (let index = 0; index < act.scenes.length; index++) {
                      const scene = act.scenes[index];
                      function actUpd(actors) {
                        if (actor.deleteFlag === true) {
                          //supprime l'acteur des plans
                          const idel = actors.findIndex(
                            (element) => element.objectContent === ai,
                          );

                          if (idel !== -1) {
                            actors.splice(idel, 1);
                          }
                          //supprimer les refs à cet acteur dans les actions des acteurs placés
                          for (let index = 0; index < actors.length; index++) {
                            const plAc = actors[index];
                            if (plAc.relationType) {
                              for (
                                let index = 0;
                                index < plAc.relationType.length;
                                index++
                              ) {
                                if (plAc.relationType[index]) {
                                  const tar = plAc.relationType[index];
                                  const stai = ai.toString();
                                  if (tar === stai) {
                                    plAc.relationType[index] = "";
                                  }
                                }
                              }
                            }
                          }
                        } else {
                          //mise à jour
                          const spart = actors.find(
                            (element) => element.objectContent === ai,
                          );
                          if (spart) {
                            spart.actorName = actor.actorName;
                            spart.color = actor.color;
                            spart.actorNameAbrevation =
                              actor.actorNameAbrevation;
                          }
                        }
                      }
                      //scns
                      const sceneParts = scene.sceneParts;
                      for (let index = 0; index < sceneParts.length; index++) {
                        const actors = sceneParts[index].actors;
                        actUpd(actors);
                      }
                      //transi
                      const transitions = scene.sceneTransitions;
                      for (let index = 0; index < transitions.length; index++) {
                        const actors = transitions[index].actors;
                        actUpd(actors);
                      }
                    }
                  }
                }
              }
              updateActorData();

              function updateCharaData() {
                for (let ci = 0; ci < characterArray.length; ci++) {
                  const chara = characterArray[ci];

                  for (let index = 0; index < acts.length; index++) {
                    const act = acts[index];

                    for (let index = 0; index < act.scenes.length; index++) {
                      const scene = act.scenes[index];
                      function chrUpd(actors) {
                        // supprime la référence au personnage des acteurs déjà placés
                        if (chara.deleteFlag === true) {
                          for (let i = 0; i < actors.length; i++) {
                            const a = actors[i];
                            a.characterName =
                              parseInt(a.characterName) === ci
                                ? undefined
                                : a.characterName;
                          }
                        }
                      }
                      const sceneParts = scene.sceneParts;
                      for (let index = 0; index < sceneParts.length; index++) {
                        const actors = sceneParts[index].actors;
                        chrUpd(actors);
                      }
                      const transitions = scene.sceneTransitions;
                      for (let index = 0; index < transitions.length; index++) {
                        const actors = transitions[index].actors;
                        chrUpd(actors);
                      }
                    }
                  }
                }
              }
              updateCharaData();

              function updateCostData() {
                for (let ci = 0; ci < costumesArray.length; ci++) {
                  const cost = costumesArray[ci];
                  for (let index = 0; index < acts.length; index++) {
                    const act = acts[index];
                    for (let index = 0; index < act.scenes.length; index++) {
                      const scene = act.scenes[index];
                      function cstUpd(actors) {
                        //sup ref au cost des acteurs placés
                        if (cost.deleteFlag === true) {
                          for (let i = 0; i < actors.length; i++) {
                            const a = actors[i];
                            a.costumeIndex =
                              parseInt(a.costumeIndex) === ci
                                ? undefined
                                : a.costumeIndex;
                          }
                        }
                      }
                      const sceneParts = scene.sceneParts;
                      for (let index = 0; index < sceneParts.length; index++) {
                        const actors = sceneParts[index].actors;
                        cstUpd(actors);
                      }
                      const transitions = scene.sceneTransitions;
                      for (let index = 0; index < transitions.length; index++) {
                        const actors = transitions[index].actors;
                        cstUpd(actors);
                      }
                    }
                  }
                }
              }
              updateCostData();

              function updatePropData() {
                for (let pi = 0; pi < propsArray.length; pi++) {
                  const prop = propsArray[pi];
                  for (let index = 0; index < acts.length; index++) {
                    const act = acts[index];
                    for (let index = 0; index < act.scenes.length; index++) {
                      const scene = act.scenes[index];

                      function prpUpd(actors) {
                        if (prop.deleteFlag === true) {
                          //supp refs au prop dans les actions des acteurs placés
                          for (let index = 0; index < actors.length; index++) {
                            const plAc = actors[index];
                            if (plAc.relatedElementId) {
                              for (
                                let index = 0;
                                index < plAc.relatedElementId.length;
                                index++
                              ) {
                                let tar = plAc.relatedElementId[index];
                                const stai = pi.toString();
                                if (tar === stai) {
                                  plAc.relatedElementId[index] = "";
                                }
                              }
                            }
                          }
                        }
                      }
                      function prpDel(props) {
                        //supprime les props placés
                        if (prop.deleteFlag === true) {
                          let iArr = [];
                          for (let index = 0; index < props.length; index++) {
                            const plPr = props[index];
                            if (plPr.objectContent === pi) {
                              iArr.push(index);
                            }
                          }

                          iArr.forEach((i) => {
                            props.splice(i, 1);
                          });
                        }
                      }

                      const sceneParts = scene.sceneParts;
                      for (let index = 0; index < sceneParts.length; index++) {
                        const actors = sceneParts[index].actors;
                        prpUpd(actors);
                        const props = sceneParts[index].props;

                        prpDel(props);
                      }
                      const transitions = scene.sceneTransitions;
                      for (let index = 0; index < transitions.length; index++) {
                        const actors = transitions[index].actors;
                        prpUpd(actors);
                        const props = transitions[index].props;

                        prpDel(props);
                      }
                    }
                  }
                }
              }
              updatePropData();
            }
            updatePlayData(playData);
            console.log("synchronisation data res-playi OK");
            generateAllTables();
          }
        }
      }
    } catch (err) {
      console.error("Erreur :", err);
    }
  }
  init();
}
