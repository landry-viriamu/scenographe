export const editSuffix = "edit-btn";
export const deleteSuffix = "delete-btn";
export const googleMaterial = "material-symbols-rounded";
const saveJSONHtml = document.getElementById("saveJSON");
export const delBtnHtml = document.getElementById("delBtn");
export const saveBtnHtml = document.getElementById("saveBtn");
export const loadBtnHtml = document.getElementById("loadBtn");

const picoOutline = "outline";
export function saveInLocal() {
  saveConstructor();
  localStorage.setItem("container", JSON.stringify(container));
}

function pushObjectBlock(name, value, destination) {
  let newValue = new ObjectBlock(name, value);
  destination.push(newValue);
}

let allScenesData; //contains all available data

function saveConstructor(characterArray, actorArray, objectsArray) {
  let sceneDataBlock = []; //contains data for one scene
  pushObjectBlock("characterArray", characterArray, sceneDataBlock);
  pushObjectBlock("actorArray", actorArray, sceneDataBlock);
  pushObjectBlock("objectsArray", objectsArray, sceneDataBlock);
  // ICI RAJOUTER DE NOUVELLES VALEURS

  // LA PARTIE SUIVANTE SEMBLE PLUTÔT DESTINÉE À UN META BLOC
}

export function clearLocal() {}

export function objectCreator(
  objectTypePrefix,
  actorName,
  actorNameAbrevation,
  characterName,
  color,
  costumeIndex,
  parentId,
  xRemOrigin,
  yRemOrigin,
  xRemDestination,
  yRemDestination,
  bezierBend,
  rotationAngle,
  relatedElementId,
  relationType,
  relationComment,
  objectComment,
  objectContent,
  objectName,
  objectProperties,
  deleteFlag,
) {
  function objectBlock() {
    ((this.objectTypePrefix = objectTypePrefix),
      (this.actorName = actorName),
      (this.actorNameAbrevation = actorNameAbrevation),
      (this.characterName = characterName),
      (this.color = color),
      (this.costumeIndex = costumeIndex),
      (this.parentId = parentId),
      (this.xRemOrigin = xRemOrigin),
      (this.yRemOrigin = yRemOrigin),
      (this.xRemDestination = xRemDestination),
      (this.yRemDestination = yRemDestination),
      (this.bezierBend = bezierBend),
      (this.rotationAngle = rotationAngle),
      (this.relatedElementId = relatedElementId),
      (this.relationType = relationType),
      (this.relationComment = relationComment),
      (this.objectComment = objectComment),
      (this.objectContent = objectContent),
      (this.objectName = objectName),
      (this.objectProperties = objectProperties),
      (this.deleteFlag = false));
  }

  let newObjectInstance = new objectBlock(
    objectTypePrefix,
    actorName,
    actorNameAbrevation,
    characterName,
    color,
    costumeIndex,
    parentId,
    xRemOrigin,
    yRemOrigin,
    xRemDestination,
    yRemDestination,
    bezierBend,
    rotationAngle,
    relatedElementId,
    relationType,
    relationComment,
    objectComment,
    objectContent,
    objectName,
    objectProperties,
    deleteFlag,
  );

  // [0] = objectTypePrefix
  // [1] = realName (only for chr-)
  // [2] = abreviation (only for chr-)
  // [3] =

  return newObjectInstance;
}

export function themeSwitch(button, icon) {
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

export function eraseData(data) {
  if (data.deleteFlag === true) {
    data.objectTypePrefix = undefined;
    data.actorName = undefined;
    data.actorNameAbrevation = undefined;
    data.characterName = undefined;
    data.color = undefined;
    data.costumeIndex = undefined;
    data.parentId = undefined;
    data.xRemOrigin = undefined;
    data.yRemOrigin = undefined;
    data.xRemDestination = undefined;
    data.yRemDestination = undefined;
    data.bezierBend = undefined;
    data.rotationAngle = undefined;
    data.relatedElementId = undefined;
    data.relationType = undefined;
    data.relationComment = undefined;
    data.objectComment = undefined;
    data.objectContent = undefined;
    data.objectName = undefined;
    data.objectProperties = undefined;
  }
}

//ADD HTML ELEMENT
export function addHtmlElement(
  target,
  type,
  attributeType,
  attribContent,
  content,
  secondAttType,
  secondAttContent,
  thirdAttType,
  thirdAttContent,
  fourthAttType,
  fourthAttContent,
) {
  const fragment = document.createDocumentFragment();
  const element = document.createElement(type);
  if (attributeType != null) {
    element.setAttribute(attributeType, attribContent);
  }
  if (content) {
    element.innerHTML = content;
  }
  if (secondAttType != null) {
    element.setAttribute(secondAttType, secondAttContent);
  }
  if (thirdAttType != null) {
    element.setAttribute(thirdAttType, thirdAttContent);
  }
  if (fourthAttType != null) {
    element.setAttribute(fourthAttType, fourthAttContent);
  }
  fragment.appendChild(element);
  target.appendChild(fragment);
}

export function addTableRowHtml(
  target,
  colNumber,
  id,
  categoryIndex,
  elementIndex,
  boolEditable,
) {
  let ids = [];
  const rowid = `row-${id}`;
  ids.push(rowid);
  addHtmlElement(target, "tr", "id", rowid);
  const rowHtml = document.getElementById(rowid);
  for (let index = 0; index < colNumber; index++) {
    let tdid = `td-${index}-${id}`;
    addHtmlElement(rowHtml, "td", "id", tdid);
    ids.push(tdid);
  }
  if (boolEditable) {
    let editTd = document.getElementById(ids[colNumber - 1]);
    let delTd = document.getElementById(ids[colNumber]);
    addHtmlElement(
      editTd,
      "button",
      "id",
      `editBtn-${id}`,
      "edit",
      "class",
      googleMaterial + " secondary " + picoOutline,
      "data-category-index",
      categoryIndex,
      "data-element-index",
      elementIndex,
    );
    ids.push(`editBtn-${id}`);
    addHtmlElement(
      delTd,
      "button",
      "id",
      `delBtn-${id}`,
      "delete",
      "class",
      googleMaterial + " secondary " + picoOutline,
      "data-category-index",
      categoryIndex,
      "data-element-index",
      elementIndex,
    );
    ids.push(`delBtn-${id}`);
  }
  return ids;
}

//MODAL, PB : REDONDANCE QUAND REMOVE(), REMOVE NE SUPPRIME PAS LE CONTENU

export function addModal(titleText, mainText, confirmFunction) {
  const dialogHtml = document.getElementById("dialog");
  const headerHtml = document.getElementById("dialogHeader");
  const mainHtml = document.getElementById("dialogMain");
  const footerHtml = document.getElementById("dialogFooter");

  //vide le contenu du modal
  headerHtml.innerHTML = "";
  mainHtml.innerHTML = "";
  footerHtml.innerHTML = "";

  //place les boutons et listeners correspondant au type de modal (info ou confirmation)
  if (!confirmFunction) {
    addHtmlElement(
      headerHtml,
      "button",
      "aria-label",
      "Close",
      null,
      "rel",
      "prev",
    );
  } else {
    addHtmlElement(
      footerHtml,
      "button",
      "id",
      "modalCancel",
      "undo",
      "class",
      googleMaterial + " contrast " + picoOutline,
      "title",
      "Annuler",
      "aria-label",
      "Annuler",
    );
    let modalCancelHtml = document.getElementById("modalCancel");
    modalCancelHtml.addEventListener("click", () => {
      dialogHtml.close();
    });
    addHtmlElement(
      footerHtml,
      "button",
      "id",
      "modalConfirm",
      "check",
      "class",
      `${googleMaterial} ${picoOutline}`,
      "title",
      "Confirmer",
      "aria-label",
      "Confirmer",
    );
    let modalConfirmHtml = document.getElementById("modalConfirm");
    modalConfirmHtml.addEventListener("click", () => {
      confirmFunction();
      dialogHtml.close();
    });
  }

  //gestion du contenu écrit
  headerHtml.innerHTML = titleText ? titleText : "";
  mainHtml.innerHTML = mainText ? mainText : "";

  //afficher modal
  dialogHtml.showModal();
}

export function checkIfValidName(input) {
  let wordCharacterRegex = /\w+/;
  let boolIsAName = wordCharacterRegex.test(input);
  return boolIsAName;
}

export function capitalizeFirstLetter(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function trimText(input) {
  let textTrimStart = input.trimStart();
  let textTrimBoth = textTrimStart.trimEnd();
  return textTrimBoth;
}

export function createArticle(target, id, boolHeader, boolFooter) {
  class ids {
    constructor(article, header, main, footer) {
      this.article = article;
      this.header = header;
      this.main = main;
      this.footer = footer;
    }
  }
  const artId = `${id}-article`;
  let headId;
  const mainId = `${id}-main`;
  let footId;
  addHtmlElement(target, "article", "id", artId);
  let article = document.getElementById(artId);
  if (boolHeader) {
    headId = `${id}-header`;
    addHtmlElement(article, "header", "id", headId);
  }
  addHtmlElement(article, "main", "id", mainId);
  if (boolFooter) {
    footId = `${id}-footer`;
    addHtmlElement(article, "footer", "id", footId);
  }
  return new ids(artId, headId, mainId, footId);
}

export function addIconButton(options) {
  const { target, id, suffix, content } = options;
  addHtmlElement(
    target,
    "button",
    "id",
    `${id}-${suffix}`,
    content,
    "class",
    `${googleMaterial} ${picoOutline}`,
  );
  return `${id}-${suffix}`;
}

export function fetchNewDate() {
  return new Date();
}

export function convertDate(date) {
  const dateObj = new Date(date);
  const annee = dateObj.getFullYear();
  const mois = String(dateObj.getMonth() + 1).padStart(2, "0"); // Les mois commencent à 0
  const jour = String(dateObj.getDate()).padStart(2, "0");

  return `${annee}-${mois}-${jour}`;
}

export function convertDateInFr(date, boolShort) {
  date = new Date(date);
  if (boolShort) {
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });
  }
  return date.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function compareDates(datesArray) {
  if (!datesArray || datesArray.length === 0) return null;
  const timestamps = datesArray.map((date) => new Date(date).getTime());
  const maxTimestamp = Math.max(...timestamps);
  return new Date(maxTimestamp);
}

export function getId(length) {
  let chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let res = "";
  for (let i = 0; i < length; i++) {
    res += chars[Math.floor(Math.random() * chars.length)];
  }
  return res;
}

export function turnOnSaveBtn() {
  saveBtnHtml.disabled = false;
}

export function turnOffSaveBtn() {
  saveBtnHtml.disabled = true;
}

function loopHtmlCollection(htmlCollection, fct) {
  for (const element of htmlCollection) {
    fct; // fct impliquant l'élément DOM sélectionné dans la boucle
  }
}

// function getBrowserName() {
//   const userAgent = navigator.userAgent;

//   if (userAgent.includes("Firefox/")) {
//     return "Mozilla Firefox";
//   } else if (userAgent.includes("Edg/")) {
//     return "Microsoft Edge";
//   } else if (userAgent.includes("Chrome/") && !userAgent.includes("Edg/")) {
//     return "Google Chrome";
//   } else if (userAgent.includes("Safari/") && !userAgent.includes("Chrome/")) {
//     return "Apple Safari";
//   } else {
//     return "Navigateur inconnu";
//   }
// }

// console.log(getBrowserName());
