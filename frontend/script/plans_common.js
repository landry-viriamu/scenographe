import * as main from "./main_plans.js";

let actorArray;
let characterArray;
let costumesArray;
let propsArray;

export function launchCommon() {
  actorArray = main.actorArray;
  characterArray = main.characterArray;
  costumesArray = main.costumesArray;
  propsArray = main.propsArray;
}

const actorTypePrefix = "act";
const characterTypePrefix = "chr";
const costumeTypePrefix = "cst";
const propTypePrefix = "prp";
const editSuffix = "edit-btn";
const deleteSuffix = "delete-btn";
const googleMaterial = "material-symbols-rounded";
const picoOutline = "outline";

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
      (this.objectName = objectName));
    this.objectProperties = objectProperties;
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
  );

  // [0] = objectTypePrefix
  // [1] = realName (only for chr-)
  // [2] = abreviation (only for chr-)
  // [3] =

  return newObjectInstance;
}

export function prefab_lookupTable(i, boolCap) {
  switch (i) {
    case "stool-0":
      return boolCap ? capitalizeFirstLetter("tabouret 1") : "tabouret 1";

      break;
    case "stool-1":
      return boolCap ? capitalizeFirstLetter("tabouret 2") : "tabouret 2";

      break;
    case "stool-2":
      return boolCap ? capitalizeFirstLetter("tabouret 3") : "tabouret 3";

      break;
    case "stool-3":
      return boolCap ? capitalizeFirstLetter("tabouret 4") : "tabouret 4";

      break;
    case "stool-4":
      return boolCap ? capitalizeFirstLetter("tabouret 5") : "tabouret 5";

      break;
    case "stool-5":
      return boolCap ? capitalizeFirstLetter("tabouret 6") : "tabouret 6";

      break;
    case "chair-0":
      return boolCap ? capitalizeFirstLetter("chaise 1") : "chaise 1";

      break;
    case "chair-1":
      return boolCap ? capitalizeFirstLetter("chaise 2") : "chaise 2";

      break;
    case "chair-2":
      return boolCap ? capitalizeFirstLetter("chaise 3") : "chaise 3";

      break;
    case "chair-3":
      return boolCap ? capitalizeFirstLetter("chaise 4") : "chaise 4";

      break;
    case "chair-4":
      return boolCap ? capitalizeFirstLetter("chaise 5") : "chaise 5";

      break;
    case "chair-5":
      return boolCap ? capitalizeFirstLetter("chaise 6") : "chaise 6";

      break;
    case "table":
      return boolCap ? capitalizeFirstLetter("table") : "table";

      break;
    case "couch":
      return boolCap ? capitalizeFirstLetter("banc") : "banc";

      break;

    default:
      break;
  }
}

export function prefab_origIndex(i) {
  switch (i) {
    case "stool-0":
      return boolCap ? capitalizeFirstLetter("tabouret 1") : "tabouret 1";

      break;
    case "stool-1":
      return boolCap ? capitalizeFirstLetter("tabouret 2") : "tabouret 2";

      break;
    case "stool-2":
      return boolCap ? capitalizeFirstLetter("tabouret 3") : "tabouret 3";

      break;
    case "stool-3":
      return boolCap ? capitalizeFirstLetter("tabouret 4") : "tabouret 4";

      break;
    case "stool-4":
      return boolCap ? capitalizeFirstLetter("tabouret 5") : "tabouret 5";

      break;
    case "stool-5":
      return boolCap ? capitalizeFirstLetter("tabouret 6") : "tabouret 6";

      break;
    case "chair-0":
      return boolCap ? capitalizeFirstLetter("chaise 1") : "chaise 1";

      break;
    case "chair-1":
      return boolCap ? capitalizeFirstLetter("chaise 2") : "chaise 2";

      break;
    case "chair-2":
      return boolCap ? capitalizeFirstLetter("chaise 3") : "chaise 3";

      break;
    case "chair-3":
      return boolCap ? capitalizeFirstLetter("chaise 4") : "chaise 4";

      break;
    case "chair-4":
      return boolCap ? capitalizeFirstLetter("chaise 5") : "chaise 5";

      break;
    case "chair-5":
      return boolCap ? capitalizeFirstLetter("chaise 6") : "chaise 6";

      break;
    case "table":
      return boolCap ? capitalizeFirstLetter("table") : "table";

      break;
    case "couch":
      return boolCap ? capitalizeFirstLetter("banc") : "banc";

      break;

    default:
      break;
  }
}

export function addPrefab(i, target) {
  let attributes = {
    attType: [],
    attValue: [],
  };
  let object;
  let icon;
  switch (i) {
    case 0:
      //couch
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: ["seat couch", `pfb${i}-plan`, i, "pfb", "Banc", "Banc"],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["couchIcon", `couchIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "weekend", object);
      break;
    case 1:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: ["table", `pfb${i}-plan`, i, "pfb", "Table", "Table"],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["tableIcon", `tableIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "table_bar", object);
      //table
      break;
    case 2:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat stool",
          `pfb${i}-plan`,
          i,
          "pfb",
          "tabouret 1",
          "tabouret 1",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["stoolIcon", `stoolIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "deployed_code", object);
      //stool-0
      break;
    case 3:
      //stool-1
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat stool",
          `pfb${i}-plan`,
          i,
          "pfb",
          "tabouret 2",
          "tabouret 2",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["stoolIcon", `stoolIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "deployed_code", object);
      break;
    case 4:
      //stool-2
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat stool",
          `pfb${i}-plan`,
          i,
          "pfb",
          "tabouret 3",
          "tabouret 3",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["stoolIcon", `stoolIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "deployed_code", object);
      break;
    case 5:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat stool",
          `pfb${i}-plan`,
          i,
          "pfb",
          "tabouret 4",
          "tabouret 4",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["stoolIcon", `stoolIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "deployed_code", object);
      break;
    case 6:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat stool",
          `pfb${i}-plan`,
          i,
          "pfb",
          "tabouret 5",
          "tabouret 5",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["stoolIcon", `stoolIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "deployed_code", object);
      break;
    case 7:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat stool",
          `pfb${i}-plan`,
          i,
          "pfb",
          "tabouret 6",
          "tabouret 6",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["stoolIcon", `stoolIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "deployed_code", object);
      break;
    case 8:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat chair",
          `pfb${i}-plan`,
          i,
          "pfb",
          "chaise 1",
          "chaise 1",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["chairIcon", `chairIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "event_seat", object);
      break;
    case 9:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat chair",
          `pfb${i}-plan`,
          i,
          "pfb",
          "chaise 2",
          "chaise 2",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["chairIcon", `chairIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "event_seat", object);
      break;
    case 10:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat chair",
          `pfb${i}-plan`,
          i,
          "pfb",
          "chaise 3",
          "chaise 3",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["chairIcon", `chairIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "event_seat", object);
      break;
    case 11:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat chair",
          `pfb${i}-plan`,
          i,
          "pfb",
          "chaise 4",
          "chaise 4",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["chairIcon", `chairIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "event_seat", object);
      break;
    case 12:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat chair",
          `pfb${i}-plan`,
          i,
          "pfb",
          "chaise 5",
          "chaise 5",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["chairIcon", `chairIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "event_seat", object);
      break;
    case 13:
      attributes = {
        attType: [
          "class",
          "id",
          "data-index",
          "data-type",
          "title",
          "aria-label",
        ],
        attValue: [
          "seat chair",
          `pfb${i}-plan`,
          i,
          "pfb",
          "chaise 6",
          "chaise 6",
        ],
      };
      object = createHtmlElement("div", attributes, null, target);
      attributes = {
        attType: ["class", "id"],
        attValue: ["chairIcon", `chairIco-${i}`],
      };
      icon = createHtmlElement("span", attributes, "event_seat", object);
      break;

    default:
      break;
  }
  return object;
}

export function addProp(i, target) {
  let propsArray = main.propsArray;
  if (!propsArray[i].deleteFlag) {
    let content = propsArray[i].objectProperties.icon;
    let size = propsArray[i].objectProperties.size;
    const weightConfig = {
      minSize: 1,
      maxSize: 4,
      maxWeight: 325,
      minWeight: 100,
    };
    let attributes = {
      attType: ["class", "id", "data-index", "data-type"],
      attValue: ["props", `prp${i}-plan`, i, "prp"],
    };
    const icon = createHtmlElement("div", attributes, content, target);
    icon.style.setProperty("--icon-font-size", `${size}rem`);
    icon.style.fontSize = `${size}rem`;
    icon.style.fontWeight = adaptFontWeight(weightConfig, size);

    function adaptFontWeight(options, size) {
      const { minSize, maxSize, maxWeight, minWeight } = options;

      // 2. Clamper la taille entre minSize et maxSize pour éviter les valeurs aberrantes
      const clampedSize = Math.max(minSize, Math.min(maxSize, size));

      // 3. Calculer le ratio de progression (0 à 1) entre minSize et maxSize
      const sizeRange = maxSize - minSize;
      const progress = (clampedSize - minSize) / sizeRange;

      // 4. Calculer le poids linéaire inversé (quand progress augmente, le poids diminue)
      const weightRange = maxWeight - minWeight;
      const targetWeight = maxWeight - progress * weightRange;

      // 5. Donner le font-weight arrondi à l'élément
      return Math.round(targetWeight);
    }
    return icon;
  }
}

export function actors_lookupTable(i, boolCap) {
  switch (i) {
    case "all":
      return boolCap ? capitalizeFirstLetter("tout le monde") : "tout le monde";
      break;
    case "public":
      return boolCap ? capitalizeFirstLetter("public") : "public";
      break;
    case "actors":
      return boolCap ? capitalizeFirstLetter("comédien·nes") : "comédien·nes";
      break;

    default:
      break;
  }
}

export function saveInLocal() {
  saveConstructor();
  localStorage.setItem("container", JSON.stringify(container));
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

export function minimizeFirstLetter(texte) {
  if (!texte) return "";
  return texte.charAt(0).toLowerCase() + texte.slice(1);
}

export function pluralForm(number) {
  return number > 1 ? "s" : "";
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
  const annee = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, "0"); // Les mois commencent à 0
  const jour = String(date.getDate()).padStart(2, "0");

  return `${annee}-${mois}-${jour}`;
}

export function convertDateInFr(date, boolShort) {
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

export function addTableRowHtml(target, colNumber) {
  const tr = createHtmlElement("tr", null, null, target);
  for (let index = 0; index < colNumber; index++) {
    createHtmlElement("td", null, null, tr);
  }
  return tr;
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

export function createHtmlElement(type, attributes, innerHtml, target) {
  // console.log(innerHtml);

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
    // console.log(element);
    element.innerHTML = innerHtml;
  }

  if (target) {
    fragment.appendChild(element);
    target.appendChild(fragment);
  }
  return element;
}

//add actorIcon
export function addActorIcon(target, actorIndex, destinationSuffix) {
  const i = parseInt(actorIndex);
  const actorNameAbreviation = actorArray[i].actorNameAbrevation;
  const color = actorArray[i].color;
  let actorid = `${actorTypePrefix}${actorIndex}-${destinationSuffix}`;
  let internalId = actorArray[i].objectName;
  //create General append to wrapper
  const attributes = {
    attType: ["class", "id", "data-internalId", "data-type"],
    attValue: [`characterElement ${color}`, actorid, internalId, "act"],
  };
  const element = addHtmlElement_fragmentLess(target, "div", attributes);
  // console.log(element);

  attributes.attType = ["class"];
  attributes.attValue = ["characterCircle"];

  const circle = addHtmlElement_fragmentLess(element, "div", attributes);
  // console.log(circle);

  attributes.attType = ["class"];
  attributes.attValue = ["characterName"];

  addHtmlElement_fragmentLess(circle, "abbr", attributes, actorNameAbreviation);

  return element;
}

export function addHtmlElement_fragmentLess(
  target,
  type,
  attributes,
  innerHtml,
) {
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
    // console.log(element);
    element.innerHTML = innerHtml;
  }
  target.appendChild(element);
  return element;
}

export function translate_localisation(localisationId) {
  switch (localisationId) {
    case "estradeCoulisse":
      return "Estrade-banquette de la coulisse";
      break;
    case "estradeJardinLointain":
      return "Estrade-banquette en jardin lointain";
      break;
    case "estradeJardinBottom":
      return "Estrade-banquette en jardin";
      break;
    case "escaliersJardin":
      return "Escaliers en jardin";
      break;
    case "estradeJardinTop":
      return "Estrade-banquette en jardin";
      break;
    case "estradeJardinFace":
      return "Estrade-banquette en jardin face";
      break;
    case "ligneJardin":
      return "Ligne de séparation du jardin";
      break;
    case "ligneCentre":
      return "Ligne de séparation du centre";
      break;
    case "ligneCour":
      return "Ligne de séparation de la cour";
      break;
    case "renfoncementCour":
      return "Contre la saillie en cour";
      break;
    case "bancRetardataires":
      return "Banc des retardataires";
      break;
    case "porteLoge":
      return "Porte de la loge";
      break;
    case "bancPublicAvantCentre":
      return "Banc central du public, premier rang";
      break;
    case "bancPublicArriereCentre":
      return "Banc central du public, deuxième rang";
      break;
    case "gradinsCentre":
      return "Gradins centraux";
      break;
    case "regie":
      return "Régie";
      break;
    case "bancPublicAvantCour":
      return "Banc cour du public, premier rang";
      break;
    case "bancPublicArriereCour":
      return "Banc cour du public, deuxième rang";
      break;
    case "gradinsCour":
      return "Gradins cour";
      break;
    case "jardinLointain":
      return "Jardin lointain";
      break;
    case "centreLointain":
      return "Centre lointain";
      break;
    case "courLointain":
      return "Cour lointain";
      break;
    case "jardin":
      return "Jardin";
      break;
    case "centre":
      return "Centre";
      break;
    case "cour":
      return "Cour";
      break;
    case "jardinFace":
      return "Jardin face";
      break;
    case "centreFace":
      return "Centre face";
      break;
    case "courFace":
      return "Cour face";
      break;
    case "loge":
      return "Loge";
      break;
    case "entree":
      return "Entrée public";
      break;
    case "public":
      return "Public";
      break;
    case "coulisse":
      return "Coulisse";
      break;

    default:
      "Inconnu·e";
      break;
  }
}

export function intToRoman(num) {
  const lookup = [
    { value: 1000, symbol: "M" },
    { value: 900, symbol: "CM" },
    { value: 500, symbol: "D" },
    { value: 400, symbol: "CD" },
    { value: 100, symbol: "C" },
    { value: 90, symbol: "XC" },
    { value: 50, symbol: "L" },
    { value: 40, symbol: "XL" },
    { value: 10, symbol: "X" },
    { value: 9, symbol: "IX" },
    { value: 5, symbol: "V" },
    { value: 4, symbol: "IV" },
    { value: 1, symbol: "I" },
  ];

  let result = "";

  for (const { value, symbol } of lookup) {
    while (num >= value) {
      result += symbol;
      num -= value;
    }
  }

  return result;
}

export function createTable(headTitlesArray, contentsArray, target) {
  let attributes = {
    attType: ["class"],
    attValue: ["scenesTable"],
  };
  const table = createHtmlElement("table", attributes, null, target);
  const thead = createHtmlElement("thead", null, null, table);
  const tr = createHtmlElement("tr", null, null, thead);
  for (let ith = 0; ith < headTitlesArray.length; ith++) {
    const thCont = headTitlesArray[ith];
    attributes = {
      attType: ["scope"],
      attValue: ["col"],
    };
    const th = createHtmlElement("th", attributes, thCont, tr);
  }

  if (contentsArray.length > 0) {
    //body
    const tbody = createHtmlElement("tbody", null, null, table);
    for (let index = 0; index < contentsArray.length; index++) {
      const element = contentsArray[index];
      //créer nouvelle ligne
      const btr = createHtmlElement("tr", null, null, tbody);
      //déterminer quoi y mettre
      for (let subi = 0; subi < element.length; subi++) {
        const subelement = element[subi];
        //col 1
        if (subi === 0) {
          attributes = {
            attType: ["scope"],
            attValue: ["row"],
          };
          const th = createHtmlElement("th", attributes, null, btr);
          th.appendChild(subelement);
        } else {
          //autres colonnes
          //si élément html
          if (subelement instanceof Element) {
            const td = createHtmlElement("td", null, null, btr);
            td.appendChild(subelement);
            console.log(subelement);

            console.log("noeud dom");
          } else {
            console.log(subelement);

            //si innerHtml
            const td = createHtmlElement("td", null, subelement, btr);
            console.log("innerHtml");
          }
        }
      }
    }
  } else {
    return null;
  }
}

export function addModal(titleText, mainText, func) {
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
    func();
    dialogHtml.close();
  });

  //gestion du contenu écrit
  headerHtml.innerHTML = titleText ? titleText : "";
  mainHtml.innerHTML = mainText ? mainText : "";
  //afficher modal
  dialogHtml.showModal();
}

//save
export function saveInLocalStorage(file, name) {
  localStorage.setItem(name, JSON.stringify(file));
}

export function estEnFin(arr, element) {
  if (!Array.isArray(arr) || arr.length === 0) return false;
  return arr[arr.length - 1] === element;
}

export function sortActorArray(actorArray) {
  actorArray.sort((a, b) => a.actorName.localeCompare(b.actorName));
}
