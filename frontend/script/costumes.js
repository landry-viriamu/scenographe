import * as common from "../script/common.js";
import * as character from "../script/character.js";
import * as main from "./main_res.js";
import * as save from "../script/save.js";

const costumeTypePrefix = "cst";
let boolInCostumeEdit = false;

const editorPrefix = "editor";

export let costumesArray = [];

export function loadCostumesFromLocal() {
  if (save.dbResource) {
    costumesArray = save.dbResource.costumes;
    console.log("costumes array is loaded");
  }
}

let newCostumeElements;

const lookupTable = [
  "Tête",
  "Épaules",
  "Torse",
  "Dos",
  "Bras",
  "Mains",
  "Taille",
  "Jambes",
  "Pieds",
  "Autre",
  "Non définie",
];

//HTML
const addNewCostumeHtml = document.getElementById("addNewCostume");
const newCostumeFormHtml = document.getElementById("newCostumeForm");
const newCostumeHeaderHtml = document.getElementById("newCostumeHeader");
const newCostumeNameHtml = document.getElementById("newCostumeName");
export const newCostumeChracterDropdownHtml = document.getElementById(
  "newCostumeChracterDropdown",
);
const newCostumeConfirmBtnHtml = document.getElementById(
  "newCostumeConfirmBtn",
);
const newCostumeCancelBtnHtml = document.getElementById("newCostumeCancelBtn");
const newCostumeElementTextInputHtml = document.getElementById(
  "newCostumeElementTextInputHtml",
);
const newCostumeBodyPartDropdownHtml = document.getElementById(
  "newCostumeBodyPartDropdown",
);
const newCostumeElementAddHtml = document.getElementById(
  "newCostumeElementAdd",
);
const newCostumeTableHtml = document.getElementById("newCostumeTable");
const newCostumeTableBodyHtml = document.getElementById("newCostumeTableBody");
const costumesSlotsHtml = document.getElementById("costumesSlots");
const costumesSetsHtml = document.getElementById("costumesSets");

let newCostumeName;
let newCharacterIndex;
let newBodyPart;
let newElementName;
let editedBodyPart;
let editedName;
let indexOfEditedCostume = null;

export function resetCostumesModeForms() {
  newCostumeFormHtml.style.display = "none";
  costumesSlotsHtml.style.display = "grid";
  updateCostumeSlots();
  adjustGridcolTemplate();
  newCostumeNameHtml.value = "";
  newCostumeHeaderHtml.innerHTML = "Nouvelle tenue";
  newCostumeChracterDropdownHtml.value = "";
  newCostumeElementTextInputHtml.value = "";
  newCostumeBodyPartDropdownHtml.value = "";
  newCostumeName = "";
  newCharacterIndex = "";
  newBodyPart = "";
  newElementName = "";
  newCostumeElements = null;
  indexOfEditedCostume = null;
}

function adjustGridcolTemplate() {
  if (costumesSlotsHtml.childElementCount > 1) {
    costumesSlotsHtml.setAttribute("class", "gridFilled grid");
  } else {
    costumesSlotsHtml.setAttribute("class", "grid");
  }
}

function costumeCreator(i) {
  let newCostume = common.objectCreator(
    costumeTypePrefix,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    newCharacterIndex,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    newCostumeElements,
    newCostumeName,
    undefined,
    false,
  );
  console.log("je log i");
  console.log(i);
  if (i !== null) {
    console.log("i existe");
    //remplacement
    costumesArray.splice(i, 1, newCostume);
  } else {
    costumesArray.push(newCostume);
  }
}

function initCreator() {
  newCostumeFormHtml.style.display = "block";
  newCostumeTableHtml.style.display = "none";
  costumesSlotsHtml.style.display = "none";
  newCostumeConfirmBtnHtml.disabled = true;
  newCostumeElementAddHtml.disabled = true;
}

//LISTENERS !
addNewCostumeHtml.addEventListener("click", () => {
  initCreator();
});

function confirmCostumeCreation(i) {
  costumeCreator(i);
  resetCostumesModeForms();
  common.turnOnSaveBtn();
}

newCostumeNameHtml.addEventListener("keyup", (e) => {
  let name = e.target.value;
  if (name) {
    let boolIsAName = common.checkIfValidName(name);
    newCostumeConfirmBtnHtml.disabled = boolIsAName ? false : true;
    newCostumeName = boolIsAName ? common.trimText(name) : "";
    newCostumeHeaderHtml.innerHTML = boolIsAName
      ? common.trimText(name)
      : "Nouvelle tenue";
    // console.log(newCostumeName);
    if (e.key === "Enter") {
      console.log("Save Character");
      confirmCostumeCreation(indexOfEditedCostume);
    }
  } else {
    newCostumeHeaderHtml.innerHTML = "Nouvelle tenue";
  }
});

newCostumeConfirmBtnHtml.addEventListener("click", () => {
  confirmCostumeCreation(indexOfEditedCostume);
  console.log(costumesArray);
});

newCostumeCancelBtnHtml.addEventListener("click", () => {
  resetCostumesModeForms();
});

newCostumeChracterDropdownHtml.addEventListener("change", (e) => {
  newCharacterIndex = e.target.value;
  console.log(`newCharacterIndex : ${newCharacterIndex}`);
  if (indexOfEditedCostume !== null) {
    newCostumeConfirmBtnHtml.disabled = false;
  }
});

newCostumeElementTextInputHtml.addEventListener("input", (e) => {
  let name = e.target.value;
  if (name) {
    let boolIsAName = common.checkIfValidName(name);
    newCostumeElementAddHtml.disabled = boolIsAName ? false : true;
    newElementName = boolIsAName ? common.trimText(name) : "";
    if (!newCostumeElementAddHtml.disabled) {
      if (e.key === "Enter") {
        addNewCostumeElement();
        console.log("ADD ELEMENT");
      }
    }
  } else {
    newCostumeElementAddHtml.disabled = true;
  }
});

newCostumeBodyPartDropdownHtml.addEventListener("change", (e) => {
  newBodyPart = e.target.value;
  console.log(`newBodyPart : ${newBodyPart}`);
  if (indexOfEditedCostume !== null) {
    newCostumeConfirmBtnHtml.disabled = false;
  }
});

function addNewCostumeElement() {
  if (!newCostumeElements) {
    //formatage
    newCostumeElements = [[], [], [], [], [], [], [], [], [], [], []];
  }
  let intNewBodyPart = parseInt(newBodyPart);
  switch (intNewBodyPart) {
    case 0:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 1:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 2:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 3:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 4:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 5:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 6:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 7:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 8:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    case 9:
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
    default:
      intNewBodyPart = 10;
      newCostumeElements[intNewBodyPart].push(newElementName);
      break;
  }
  console.log(newCostumeElements);
  newCostumeTableHtml.style.display = "table";
  newCostumeElementTextInputHtml.value = "";
  newCostumeBodyPartDropdownHtml.value = "";
  newCostumeElementAddHtml.disabled = true;
  newBodyPart = "";
  newElementName = "";
  const i = "FF";
  updateCostumeElementTable(
    newCostumeTableBodyHtml,
    newCostumeElements,
    "newElt",
    true,
    i,
  );
  if (indexOfEditedCostume !== null) {
    newCostumeConfirmBtnHtml.disabled = false;
  }
}

newCostumeElementAddHtml.addEventListener("click", (e) => {
  addNewCostumeElement();
});

//GESTION DU EDIT ET DELETE

const elementFormsHtml = document.querySelectorAll(".elementForm");

function toggleDisabledTableBtns(array, tableid, exceptionCat, exceptionIndex) {
  let matchingCat = false;
  // array.forEach((category) => {
  for (let index = 0; index < array.length; index++) {
    const category = array[index];
    //FONCTION QUI DISABLE BTNS
    let catI = array.indexOf(category);
    matchingCat = exceptionCat === catI ? true : false;
    category.forEach((element) => {
      let elI = category.indexOf(element);
      if (matchingCat && elI === exceptionIndex) {
        //skip & turn cat flag off
        return;
      } else {
        console.log("disabling buttons...");

        let editHtml = document.getElementById(
          `editBtn-${tableid}-${catI}-${elI}`,
        );
        console.log(editHtml);

        let delHtml = document.getElementById(
          `delBtn-${tableid}-${catI}-${elI}`,
        );
        console.log(delHtml);

        editHtml.disabled = boolInCostumeEdit ? false : true;
        delHtml.disabled = boolInCostumeEdit ? false : true;
        matchingCat = false;
      }
    });
  }
  // });
}

function handleCostumeTableEditAndDeleteBtns(
  editBtnId,
  deleteBtnId,
  boolInCostumeEdit,
  tableid,
  array,
  target,
) {
  let editBtn = document.getElementById(editBtnId);
  let deleteBtn = document.getElementById(deleteBtnId);

  function toggleAddCostumeElementFormDisplay() {
    elementFormsHtml.forEach((form) => {
      form.style.display = boolInCostumeEdit ? "none" : "inline-flex";
    });
  }

  function changeIcons(isEditBtn) {
    const editTh = document.querySelector(".editTh");
    const deleteTh = document.querySelector(".delTh");
    if (isEditBtn) {
      editBtn.innerHTML = boolInCostumeEdit ? "check" : "edit";
      editTh.innerHTML = boolInCostumeEdit ? "Valider" : "Modifier";
      deleteBtn.innerHTML = boolInCostumeEdit ? "undo" : "delete";
      deleteTh.innerHTML = boolInCostumeEdit ? "Annuler" : "Supprimer";
    } else {
      editBtn.innerHTML = boolInCostumeEdit ? "edit" : "check";
      editTh.innerHTML = boolInCostumeEdit ? "Modifier" : "Valider";
      deleteBtn.innerHTML = boolInCostumeEdit ? "delete" : "undo";
      deleteTh.innerHTML = boolInCostumeEdit ? "Supprimer" : "Annuler";
    }
  }

  editBtn.addEventListener("click", (e) => {
    let categoryIndex = parseInt(e.target.dataset.categoryIndex);
    let elementIndex = parseInt(e.target.dataset.elementIndex);
    boolInCostumeEdit = boolInCostumeEdit ? false : true;

    let nameTdId = idComposer("td-0", tableid, categoryIndex, elementIndex);
    console.log(nameTdId);
    let nameTd = document.getElementById(nameTdId);
    let dropdownTdId = idComposer("td-1", tableid, categoryIndex, elementIndex);
    let dropdownTd = document.getElementById(dropdownTdId);

    function confirmEditionFunction(categoryIndex, elementIndex) {
      if (indexOfEditedCostume !== null) {
        newCostumeConfirmBtnHtml.disabled = false;
      }
      let newCatIndex = parseInt(editedBodyPart);
      console.log(editedBodyPart);
      if (newCatIndex && newCatIndex !== categoryIndex) {
        //push dans une nouvelle catégorie
        array[categoryIndex].splice(elementIndex, 1);
        array[newCatIndex].push(editedName);
        common.turnOnSaveBtn();
      } else {
        //remplace l'entrée existante
        array[categoryIndex].splice(elementIndex, 1, editedName);
        common.turnOnSaveBtn();
      }
      console.log(array);
    }

    if (boolInCostumeEdit) {
      // le clic enclenche le mode edit
      changeIcons(true);
      toggleDisabledTableBtns(array, tableid, categoryIndex, elementIndex);
      toggleAddCostumeElementFormDisplay();
      editBtn.disabled = true;
      console.log("edition commencée");
      let prevName = nameTd.innerHTML;
      //references prevName
      editedName = prevName;
      console.log(`editedName is ${editedName}`);

      nameTd.innerHTML = "";
      dropdownTd.innerHTML = "";

      //NAME

      function addNameInput() {
        common.addHtmlElement(
          nameTd,
          "input",
          "type",
          "text",
          "",
          "id",
          `costNameEdit-${nameTdId}`,
          "value",
          prevName,
        );
        return document.getElementById(`costNameEdit-${nameTdId}`);
      }
      let nameInputHtml = addNameInput();
      nameInputHtml.addEventListener("input", (e) => {
        let name = e.target.value;
        if (name) {
          let boolIsAName = character.checkIfValidName(name);
          editBtn.disabled = boolIsAName ? false : true;
          editedName = boolIsAName ? common.trimText(name) : "";
          // console.log(newCostumeName);
          if (e.key === "Enter") {
            console.log("ADD ELEMENT");
            confirmEditionFunction(categoryIndex, elementIndex);
          }
        } else {
          editBtn.disabled = true;
        }
      });

      //DROPDOWN
      function addBodyPartsDropdown() {
        common.addHtmlElement(
          dropdownTd,
          "select",
          "type",
          "text",
          "",
          "id",
          `bodyPartEditSelect-${dropdownTdId}`,
        );
        let select = document.getElementById(
          `bodyPartEditSelect-${dropdownTdId}`,
        );
        //options
        lookupTable.forEach((element) => {
          let i = lookupTable.indexOf(element);
          if (i === parseInt(categoryIndex)) {
            common.addHtmlElement(
              select,
              "option",
              "value",
              i,
              element,
              "selected",
            );
            editedBodyPart = lookupTable[i];
            console.log(`edited Body Part is ${editedBodyPart}`);
          } else {
            common.addHtmlElement(select, "option", "value", i, element);
          }
        });
        return select;
      }
      let dropdownHtml = addBodyPartsDropdown();
      dropdownHtml.addEventListener("change", (e) => {
        editedBodyPart = e.target.value;
        console.log(editedBodyPart);
      });
    } else {
      // changeIcons(true);
      // toggleDisabledTableBtns(array, tableid, categoryIndex, elementIndex);
      console.log("edition terminée");
      toggleAddCostumeElementFormDisplay();
      confirmEditionFunction(categoryIndex, elementIndex);
      const i = "FF";
      updateCostumeElementTable(target, array, tableid, true, i);
    }
  });

  deleteBtn.addEventListener("click", (e) => {
    let categoryIndex = parseInt(e.target.dataset.categoryIndex);
    let elementIndex = parseInt(e.target.dataset.elementIndex);

    if (boolInCostumeEdit) {
      boolInCostumeEdit = false;
      // changeIcons(false);
      // toggleDisabledTableBtns(array, tableid, categoryIndex, elementIndex);
      toggleAddCostumeElementFormDisplay();
      newBodyPart = "";
      newElementName = "";
      console.log("edition annulée");
      updateCostumeElementTable(target, array, tableid, true);
    } else {
      console.log("suppBtt");
      function deleteElementFunction() {
        array[categoryIndex].splice(elementIndex, 1);
        updateCostumeElementTable(target, array, tableid, true);
        common.turnOnSaveBtn();
      }
      deleteElementFunction();
    }
  });
}

function idComposer(prefix, tableid, catindex, elemindex) {
  let id;
  let base = `${prefix}-${tableid}`;
  let suffix = `-${catindex}-${elemindex}`;
  id = base + suffix;
  return id;
}

function updateCostumeElementTable(
  target,
  costumeElements,
  tableid,
  boolEditable,
  i,
) {
  if (costumeElements) {
    target.innerHTML = "";
    console.log("cleared");
    let colNumber = boolEditable ? 4 : 2;
    for (let index = 0; index < costumeElements.length; index++) {
      const category = costumeElements[index];

      if (category.length > 0) {
        let catindex = index;
        let bodyPartName = lookupTable[catindex];
        for (let elIndex = 0; elIndex < category.length; elIndex++) {
          const element = category[elIndex];
          let suffix = `${i}-${catindex}-${elIndex}`;
          //prefix = sert à distinguer les mêmes éléments de plusieurs tableaux
          //suffix = sert à distinguer les éléments d'un même tableau

          let prefixLessId = `${tableid}-${suffix}`;
          let rowIds = common.addTableRowHtml(
            target,
            colNumber,
            prefixLessId,
            catindex,
            elIndex,
            boolEditable,
          );
          console.log(rowIds);
          let nameTd = document.getElementById(rowIds[1]);
          nameTd.innerHTML = element;
          let bodyPartTd = document.getElementById(rowIds[2]);
          bodyPartTd.innerHTML = bodyPartName;

          if (boolEditable) {
            handleCostumeTableEditAndDeleteBtns(
              rowIds[5],
              rowIds[6],
              boolInCostumeEdit,
              "newElt",
              costumeElements,
              newCostumeTableBodyHtml,
            );
          }
        }
      }
    }
  }
}

//gère l'activation du bouton d'accès au menu Mise
export function toggleCostumeMainMenuBtn() {
  main.costumesMenuBtn.disabled =
    character.characterArray.length > 0 ? false : true;
}

export function generateCostumeTable(
  costumeArray,
  i,
  target,
  targetId,
  boolDisplayOnly,
) {
  parseInt(i);
  let costumeObject = costumeArray[i];
  let name = costumeObject.objectName;
  let characterNIndex = costumeObject.parentId;
  let charName;
  if (character.characterArray.length > 0 && characterNIndex) {
    charName =
      character.characterArray[parseInt(characterNIndex)].characterName;
  }
  let content = costumeObject.objectContent;
  let prefix = costumeObject.objectTypePrefix;

  common.addHtmlElement(target, "article", "id", `${prefix}${i}${targetId}`);
  const article = document.getElementById(`${prefix}${i}${targetId}`);
  common.addHtmlElement(
    article,
    "details",
    "name",
    `${prefix}${i}${targetId}Details`,
    null,
    "id",
    `${prefix}${i}${targetId}Details`,
    "open",
  );
  const details = document.getElementById(`${prefix}${i}${targetId}Details`);
  common.addHtmlElement(
    details,
    "summary",
    "id",
    `${prefix}${i}${targetId}Summary`,
    `<span class="material-symbols-rounded">
dry_cleaning
</span> ${name}`,
    "role",
    "button",
    "class",
    "outline",
  );
  const header = document.getElementById(`${prefix}${i}${targetId}Summary`);

  if (charName) {
    header.innerHTML += ` → ${charName}`;
  }

  if (content) {
    common.addHtmlElement(details, "hr");
    common.addHtmlElement(
      details,
      "table",
      "id",
      `${prefix}${i}${targetId}Table`,
      "",
      "class",
      "striped",
    );
    const table = document.getElementById(`${prefix}${i}${targetId}Table`);
    common.addHtmlElement(
      table,
      "thead",
      "id",
      `${prefix}${i}${targetId}thead`,
    );
    const thead = document.getElementById(`${prefix}${i}${targetId}thead`);
    common.addHtmlElement(thead, "tr", "id", `${prefix}${i}${targetId}theadTr`);
    const theadTr = document.getElementById(`${prefix}${i}${targetId}theadTr`);
    common.addHtmlElement(
      theadTr,
      "th",
      null,
      null,
      `<span class="material-symbols-rounded" title="Élément" aria-label="Élément">apparel</span>`,
    );
    common.addHtmlElement(
      theadTr,
      "th",
      null,
      null,
      `<span class="material-symbols-rounded" title="Partie du corps" aria-label="Partie du corps">accessibility</span>`,
    );
    common.addHtmlElement(
      table,
      "tbody",
      "id",
      `${prefix}${i}${targetId}tbody`,
    );
    const tbody = document.getElementById(`${prefix}${i}${targetId}tbody`);
    updateCostumeElementTable(tbody, content, targetId, false, i);
  }
  if (!boolDisplayOnly) {
    common.addHtmlElement(
      article,
      "footer",
      "id",
      `${prefix}${i}${targetId}Footer`,
    );
    const footer = document.getElementById(`${prefix}${i}${targetId}Footer`);
    common.addHtmlElement(
      footer,
      "div",
      "id",
      `${prefix}${i}${targetId}BtnGroup`,
      null,
      "class",
      "material-symbols-rounded",
      "role",
      "group",
    );
    const btnGroup = document.getElementById(
      `${prefix}${i}${targetId}BtnGroup`,
    );
    common.addHtmlElement(
      btnGroup,
      "button",
      "id",
      `${prefix}${i}${targetId}EditButton`,
      "edit",
      "class",
      "outline secondary",
      "title",
      "Modifier tenue",
      "data-index",
      i,
    );
    const editButton = document.getElementById(
      `${prefix}${i}${targetId}EditButton`,
    );
    common.addHtmlElement(
      btnGroup,
      "button",
      "id",
      `${prefix}${i}${targetId}DeleteButton`,
      "delete",
      "class",
      "outline secondary",
      "title",
      "Supprimer tenue",
      "data-index",
      i,
    );
    const deleteButton = document.getElementById(
      `${prefix}${i}${targetId}DeleteButton`,
    );
    editButton.addEventListener("click", (e) => {
      function editCostume(array) {
        initCreator();
        console.log(array);
        const i = parseInt(e.target.dataset.index);
        console.log(i);
        console.log(array[i]);

        newCostumeName = array[i].objectName;
        newCharacterIndex = array[i].parentId;
        indexOfEditedCostume = i;
        console.log(indexOfEditedCostume);

        let content = array[i].objectContent;
        newCostumeElements = content;
        console.log(newCostumeElements);

        newCostumeNameHtml.value = newCostumeName;
        newCostumeHeaderHtml.innerHTML = newCostumeName;

        if (newCharacterIndex) {
          newCostumeChracterDropdownHtml.value = newCharacterIndex;
          newCostumeChracterDropdownHtml.setAttribute("selected", "true");
        }

        if (content) {
          const tableid = "newElt";
          newCostumeTableHtml.style.display = "table";
          updateCostumeElementTable(
            newCostumeTableBodyHtml,
            content,
            tableid,
            true,
            i,
          );

          //ADD SPLICE
        }
      }
      editCostume(costumeArray);

      console.log("EDIT BUTTON FONCTIONNEL");
    });
    deleteButton.addEventListener("click", () => {
      function modalDeleteCostume() {
        // costumeArray.splice(i, 1);
        costumeArray[i].deleteFlag = true;
        common.eraseData(costumeArray[i]);
        //supprime l'entrée du tableau
        updateCostumeSlots();
        adjustGridcolTemplate();
        common.turnOnSaveBtn();
        console.log("DEL BUTTON FONCTIONNEL");
      }
      const modalHeader = `Supprimer ${name} ?`;
      let modalMain = "";
      if (charName) {
        modalMain += `<p>Cette tenue est actuellement associée par défaut à <strong>${charName}</strong>.</p>`;
      }
      modalMain += `<p>La suppression sera effective lorsque vous <span class="material-symbols-rounded">save</span> <strong>enregistrerez</strong>.</p>`;
      common.addModal(modalHeader, modalMain, modalDeleteCostume);
    });
  }
}

// Retire la référence au personnage par défaut quand personnage en question a été supprimé
function updChrDel() {
  for (let i = 0; i < character.characterArray.length; i++) {
    const element = character.characterArray[i];
    if (element.deleteFlag === true) {
      for (let index = 0; index < costumesArray.length; index++) {
        const cost = costumesArray[index];
        if (cost.deleteFlag === false) {
          if (i === parseInt(cost.parentId)) {
            cost.parentId = undefined;
          }
        }
      }
    }
  }
}

export function updateCostumeSlots() {
  //clear table
  while (costumesSlotsHtml.children[1]) {
    costumesSlotsHtml.removeChild(costumesSlotsHtml.lastChild);
  }
  updChrDel();
  if (costumesArray.length > 0) {
    for (let index = 0; index < costumesArray.length; index++) {
      const cost = costumesArray[index];
      if (cost.deleteFlag === false) {
        generateCostumeTable(
          costumesArray,
          index,
          costumesSlotsHtml,
          editorPrefix,
          false,
        );
      }
    }
  }
}
