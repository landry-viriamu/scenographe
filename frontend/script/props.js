import * as common from "../script/common.js";
import * as character from "../script/character.js";
import * as main from "./main_res.js";
import * as save from "../script/save.js";

const propPrefix = "prp";
const weightConfig = {
  minSize: 1,
  maxSize: 4,
  maxWeight: 325,
  minWeight: 100,
};

const propSlotsHtml = document.getElementById("propSlots");
const addNewPropBtnHtml = document.getElementById("addNewPropBtn");
const propEditionFormHtml = document.getElementById("propEditionForm");
const newPropHeaderHtml = document.getElementById("newPropHeader");
const newPropNameHtml = document.getElementById("newPropName");
const propSizeHtml = document.getElementById("propSize");
const log = document.getElementById("logSize");
const propPreviewHtml = document.getElementById("propPreview");
const propRadioHtml = document.getElementById("propRadio");
const propConfirmBtnHtml = document.getElementById("propConfirmBtn");
const propCancelBtnHtml = document.getElementById("propCancelBtn");
const iconSearchInputHtml = document.getElementById("iconSearchInput");
const iconSearchSubmitHtml = document.getElementById("iconSearchSubmit");
const propIconHtml = document.getElementById("propIcon");

console.log(propIconHtml.children[1].children[0].dataset.keywords);

//SEARCH

function generateKeyWordsArray() {
  const keywordsArray = [];
  for (const element of propIconHtml.children) {
    const keywords = element.children[0].dataset.keywords;
    keywordsArray.push(keywords);
  }
  return keywordsArray;
}

function findMatchingIndexes(searchText, list) {
  if (!searchText) return [];
  // Échappe les caractères spéciaux pour l'expression régulière
  const cleaned = searchText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(cleaned, "i"); // 'i' pour insensible à la casse
  return list
    .map((valeur, index) => [valeur, index])
    .filter((item) => regex.test(item))
    .map(([, index]) => index);
}

function searchIcons(searchText) {
  const list = generateKeyWordsArray(propIconHtml.children);
  const matchingIndexes = findMatchingIndexes(searchText, list);
  function hideRadio(radio) {
    radio.style.display = "none";
  }
  function showRadio(radio) {
    radio.style.display = "inline-block";
  }
  let index = 0;
  for (const element of propIconHtml.children) {
    hideRadio(element); // fct impliquant l'élément DOM sélectionné dans la boucle
    matchingIndexes.forEach((i) => {
      if (index === i) {
        showRadio(element);
      }
    });
    index++;
  }
}

iconSearchSubmitHtml.addEventListener("click", () => {
  let value = iconSearchInputHtml.value;
  if (value) {
    searchIcons(value);
  }
});
iconSearchInputHtml.addEventListener("keyup", () => {
  let value = iconSearchInputHtml.value;
  if (value) {
    searchIcons(value);
  } else {
    for (const element of propIconHtml.children) {
      element.style.display = "inline-block";
    }
  }
});

//VARIABLES
export let propsArray = [];

export function loadPropsFromLocal() {
  if (save.dbResource) {
    propsArray = save.dbResource.props;
    console.log("props are loaded");
  }
}

const defaultName = "Nouvel accessoire";
const defaultSize = "2.5";
const defaultIcon = "nearby";
let currentPropName = "";
class propProperties {
  constructor(size, icon) {
    this.size = size;
    this.icon = icon;
  }
}
let currentSize;
let currentIcon;

//int
let editingIndex = null;

//COMM FCT

export function initPropMenu() {
  updatePropSlots(propsArray, true, propSlotsHtml, "editor");
  propSlotsHtml.style.display = "grid";
  propEditionFormHtml.style.display = "none";
  resetPropMenu();
}
export function resetPropMenu(boolIsModifying) {
  if (boolIsModifying) {
    //VARIABLES ARE ALREADY SET UP

    //FORMS
    //name
    newPropHeaderHtml.innerText = currentPropName;
    newPropNameHtml.value = currentPropName;
    //size
    propSizeHtml.value = `${currentSize}rem`;
    log.innerText = `${currentSize}rem`;
    //icon
    const radio = propRadioHtml.querySelector(
      `input[type="radio"][value="${currentIcon}"]`,
    );
    if (radio) {
      radio.checked = true;
    }
    //preview
    propPreviewHtml.innerText = currentIcon;
    propPreviewHtml.style.fontSize = `${currentSize}rem`;
    propPreviewHtml.style.setProperty("--icon-font-size", `${currentSize}rem`);
  } else {
    currentSize = defaultSize;
    currentIcon = defaultIcon;
    //FORMS
    //name
    newPropHeaderHtml.innerText = defaultName;
    newPropNameHtml.value = "";
    //size
    propSizeHtml.value = defaultSize + "rem";
    log.innerText = defaultSize + "rem";
    //icon
    const radio = propRadioHtml.querySelector(
      `input[type="radio"][value="${defaultIcon}"]`,
    );
    if (radio) {
      radio.checked = true;
    }
    //preview
    propPreviewHtml.innerText = defaultIcon;
    propPreviewHtml.style.fontSize = defaultSize + "rem";
    propPreviewHtml.style.setProperty("--icon-font-size", defaultSize + "rem");
  }

  //confirm
  propConfirmBtnHtml.disabled = true;
}
function openEditionMenu() {
  propSlotsHtml.style.display = "none";
  propEditionFormHtml.style.display = "block";
}
function propDataHandler(i, boolDeleting) {
  console.log(`log de i est ${i}`);
  if (boolDeleting === true) {
    //DELETING
    console.log("deleting...");
    // propsArray.splice(i, 1);
    propsArray[i].deleteFlag = true;
    common.eraseData(propsArray[i]);
  } else {
    //ADDING
    let originalIndex = 0;
    originalIndex = propsArray.length > 0 ? propsArray.length : originalIndex;
    const properties = new propProperties(currentSize, currentIcon);
    const elementData = common.objectCreator(
      propPrefix,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      originalIndex,
      currentPropName,
      properties,
      false,
    );
    if (i !== null) {
      console.log(`passé dans i`);
      elementData.objectContent = i;
      propsArray.splice(i, 1, elementData);
      editingIndex = null;
    } else {
      console.log(`ajouté sans i`);
      propsArray.push(elementData);
    }
  }
}
function addNewIcon(content, size, target, id) {
  common.addHtmlElement(
    target,
    "div",
    "id",
    `${id}-icon`,
    content,
    "class",
    "props propsEditorMenu",
  );
  const icon = document.getElementById(`${id}-icon`);
  icon.style.setProperty("--icon-font-size", `${size}rem`);
  icon.style.fontSize = `${size}rem`;

  icon.style.fontWeight = adaptFontWeight(weightConfig);
}

//AJOUTER EDIT ET DELETE
function editBtnFunction(internalIndex) {
  editingIndex = internalIndex;
  currentPropName = propsArray[internalIndex].objectName;
  currentSize = propsArray[internalIndex].objectProperties.size;
  currentIcon = propsArray[internalIndex].objectProperties.icon;
  resetPropMenu(true);
  openEditionMenu();
}
function deleteBtnFunction(internalIndex) {
  //MODAL CANCEL
  editingIndex = internalIndex;
  function modalPropsConfirmDeletion() {
    propDataHandler(internalIndex, true);
    updatePropSlots(propsArray, true, propSlotsHtml, "editor");
    resetPropMenu(false);
    common.turnOnSaveBtn();
  }
  const modalHeader = `Supprimer ${propsArray[internalIndex].objectName} ?`;
  const modalMain = `<p>Toutes les occurrences de cet objet dans les plans et les interactions avec les comédien·nes disparaitront. La suppression sera définitive lorsque vous <span class="material-symbols-rounded">save</span> <strong>enregistrerez</strong>.</p>`;
  common.addModal(modalHeader, modalMain, modalPropsConfirmDeletion);
}

//AJOUTER
function addNewProp() {
  propDataHandler(editingIndex);
  console.log(propsArray);
  updatePropSlots(propsArray, true, propSlotsHtml, "editor");
}
function updatePropSlots(propsArray, boolInEditor, target, targetSuffix) {
  if (boolInEditor) {
    //clear all except + btn
    while (target.children[1]) {
      target.removeChild(target.lastChild);
    }
  } else {
    //clear all
    target.innerHtml = "";
  }
  //if there is at least 1 obj in array
  if (propsArray.length > 0) {
    target.setAttribute("class", "grid gridFilled");
    for (let index = 0; index < propsArray.length; index++) {
      const element = propsArray[index];
      if (!element.deleteFlag) {
        let id = `${propPrefix}${index}-${targetSuffix}`;
        let ids;
        let main;
        if (boolInEditor) {
          ids = common.createArticle(target, id, true, true);
          const article = document.getElementById(ids.article);
          const header = document.getElementById(ids.header);
          main = document.getElementById(ids.main);
          const footer = document.getElementById(ids.footer);
          common.addHtmlElement(
            footer,
            "fieldset",
            "id",
            id + "-fieldset",
            null,
            "role",
            "group",
          );
          const fieldset = document.getElementById(id + "-fieldset");
          header.innerHTML = `<mark>${element.objectName}</mark>`;
          const editBtnOptions = {
            target: fieldset,
            id: id,
            suffix: common.editSuffix,
            content: "edit",
            index: index,
          };
          const editBtnId = common.addIconButton(editBtnOptions);
          const editBtnHtml = document.getElementById(editBtnId);
          const deleteBtnOptions = {
            target: fieldset,
            id: id,
            suffix: common.deleteSuffix,
            content: "delete",
          };
          const deleteBtnId = common.addIconButton(deleteBtnOptions);
          const deleteBtnHtml = document.getElementById(deleteBtnId);
          editBtnHtml.addEventListener("click", (e) => {
            const internalIndex = index;
            editBtnFunction(internalIndex);
          });
          deleteBtnHtml.addEventListener("click", (e) => {
            const internalIndex = index;
            deleteBtnFunction(internalIndex);
          });
        } else {
          ids = common.createArticle(target, id, false, true);
          const article = document.getElementById(ids.article);
          const main = document.getElementById(ids.main);
          const footer = document.getElementById(ids.footer);
        }
        const iconName = element.objectProperties.icon;
        const size = element.objectProperties.size;
        addNewIcon(iconName, size, main, id);
      }
    }
  } else {
    target.setAttribute("class", "grid");
  }
}
function confirmFunction() {
  addNewProp();
  initPropMenu();
  resetPropMenu();
  common.turnOnSaveBtn();
}

//BOUTON +
addNewPropBtnHtml.addEventListener("click", () => {
  openEditionMenu(false);
});

//BOUTON CONFIRMER
propConfirmBtnHtml.addEventListener("click", () => {
  confirmFunction();
});

//BOUTON ANNULER
propCancelBtnHtml.addEventListener("click", () => {
  initPropMenu();
  resetPropMenu();
});

//RANGE
propSizeHtml.addEventListener("change", (e) => {
  const size = e.target.value;
  propPreviewHtml.style.fontSize = `${size}rem`;
  // clampFontWeightLinearly(propPreviewHtml, size);
  // Le CSS recalcule automatiquement le font-weight à la volée !
  propPreviewHtml.style.setProperty("--icon-font-size", `${size}rem`);
  currentSize = size;
  switch (size) {
    case "1":
      log.innerText = "minuscule";
      break;
    case "1.5":
      log.innerText = "petite";
      break;
    case "2":
      log.innerText = "moyenne, transportable à deux mains";
      break;
    case "2.5":
      log.innerText = "aussi grande ou large qu'une personne";
      break;
    case "3":
      log.innerText = "un peu plus grande ou large qu'une personne";
      break;
    case "3.5":
      log.innerText = "grande";
      break;
    case "4":
      log.innerText = "très grande";
      break;
    default:
      log.innerText = `${size} rem`;
      break;
  }
  if (editingIndex !== null) {
    propConfirmBtnHtml.disabled = false;
  }
});

//RADIO
propRadioHtml.addEventListener("change", (event) => {
  const data = new FormData(propRadioHtml);
  console.log(data);
  let output = "";
  for (const entry of data) {
    output = `${output}${entry[1]}`;
  }
  propPreviewHtml.innerText = output;
  event.preventDefault();
  currentIcon = output;
  console.log(`editing index is ${editingIndex}`);
  if (editingIndex !== null) {
    propConfirmBtnHtml.disabled = false;
  }
});

//TEXT
newPropNameHtml.addEventListener("input", (e) => {
  let text = e.target.value;
  const boolIsAName = common.checkIfValidName(text);
  currentPropName = boolIsAName ? common.trimText(text) : "";
  propConfirmBtnHtml.disabled = false;
  if (text === "") {
    newPropHeaderHtml.textContent = defaultName;
    propConfirmBtnHtml.disabled = true;
  }
});

function adaptFontWeight(options) {
  const { minSize, maxSize, maxWeight, minWeight } = options;

  // 1. Récupérer la taille de police actuelle de l'élément (en pixels)
  const size = parseFloat(currentSize);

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
