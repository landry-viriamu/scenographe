import * as commmon from "../script/common.js";
import * as costumes from "../script/costumes.js";
import * as save from "../script/save.js";

export function loadCharactersActorsFromLocal() {
  if (save.dbResource) {
    characterArray = save.dbResource.characters;
    actorArray = save.dbResource.actors;
    updateCharacterDropdown(inputCharacterName, "chrMenu");
    updateCharacterDropdown(costumeDropdown, "costumeMenu");
    console.log("charact et actor arrays loaded");
  }
}

//PB DE CHARGEMENT DONNÉES AU CHARGMENT PAGE

export let actorArray = [];
export let characterArray = [];

let isString = (value) => typeof value === "string";

let previewIconHtml;
let abrevationCreatorHtml;
let newCharacterFormHtml;
let newCharacterSubmitBtn;
let newCharacterIndex; /* index du character en cours */

let boolInEditCharacterMode = false;
let boolInEditActorMode = false;

//variable servant au changement de couleur
let previousColor;

//actor edition mode
let boolIsExitActorEditionBtn = false;
let newActorNameEditedInput;
let newActorNameEdited;

//character edition mode
let boolIsExitBtn;
let newCharacterTextInput;
let newNameEditedInput;
let newNameEdited;
let prevNameTd;
let prevEditBtn;
let prevDeleteBtn;

//used to access css variables
const style = window.getComputedStyle(document.body);

//préfixes pour formation des id des acteurs et des personnages
const actorTypePrefix = "act";
const characterTypePrefix = "chr";

let actorName;
let actorNameAbreviation; /* fed from ActorNameInput */
let characterName; /* fed from characterNameInput (text) */
let actorColor; /* cssVar name fed frome colorInput (dropdown) */
let actorIndex = actorArray.length; /* index from characterArray */

//inputSelectors

//importé de costumes
const costumeDropdown = costumes.newCostumeChracterDropdownHtml;

//nom de l'acteur
const inputActorNameInput = document.getElementById("input-actorName");

//tout le formulaire de création acteur sans l'article qui l'enveloppe
const actorMenuGrid = document.getElementById("actorMenuGrid");

//tableau des personnages
const characterListTableHtml = document.getElementById("characterListTable");

//couleur de l'icone
const inputColor = document.getElementById("input-iconColor");

const actorTableHtml = document.getElementById("actorTable");

const actorTableBodyHtml = document.getElementById("actorTableBody");

//personne joué par défaut
const inputCharacterName = document.getElementById(
  "input-defautCharacterDropdown",
);

//bouton pour sauvegarder les informations
const actorCreationSubmitBtn = document.getElementById(
  "actorCreationSubmitButton",
);

//noms des couleurs pour les icônes acteur
const colorRef = [
  ["red", "Rouge"],
  ["rose", "Rose"],
  ["fuschia", "Fuschia"],
  ["violet", "Violet"],
  ["indigo", "Indigo"],
  ["blue", "Bleu"],
  ["azure", "Azure"],
  ["cyan", "Cyan"],
  ["jade", "Jade"],
  ["green", "Vert"],
  ["lime", "Lime"],
  ["yellow", "Jaune"],
  ["amber", "Ambre"],
  ["orange", "Orange"],
  ["sand", "Sable"],
  ["grey", "Gris"],
  ["zinc", "Zinc"],
  ["slate", "Ardoise"],
];

function addColorDropdown(target, targetSuffix) {
  //add select
  commmon.addHtmlElement(
    target,
    "select",
    "id",
    "input-iconColor_" + targetSuffix,
    null,
    "name",
    "actorEditor_input-IconColor",
    "aria-label",
    "Sélectionnez la couleur du ou de la comédienne",
    "required",
  );

  let selectHtml = document.getElementById("input-iconColor_" + targetSuffix);

  colorRef.forEach((element) => {
    commmon.addHtmlElement(
      selectHtml,
      "option",
      "id",
      element[0] + targetSuffix,
      element[1],
      "value",
      element[0],
    );
    if (
      element[0] === "violet" ||
      element[0] === "cyan" ||
      element[0] === "lime" ||
      element[0] === "orange"
    ) {
      commmon.addHtmlElement(selectHtml, "hr");
    }
  });
  //add options
}

//trouve l'index d'un élément d'un tableau
const indexFromEntry = (entry, array) => {
  let index = array.indexOf(entry);
  return index;
};

//DATA CONSTRUCTION

//generates a new actor object & sends it to actor array
export function actorCreator() {
  let uniqueId = commmon.getId(10);
  //NOUVEAU CODE POUR FACILITER REF
  let originalIndex = 0;
  originalIndex = actorArray.length > 0 ? actorArray.length : originalIndex;
  //create a new object with Actor format
  let newActor = commmon.objectCreator(
    actorTypePrefix, // act-
    actorName,
    actorNameAbreviation,
    characterName,
    actorColor,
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
    undefined,
    undefined,
    originalIndex,
    uniqueId,
    undefined,
  );

  //add this data to the Actor array
  actorArray.push(newActor);
  // sortActorArray();
  //updates actorIndex so that it matches the next entry
  console.log(actorArray);
  //return the character array
}

/* Creates a character object and adds it to characterArray */
export function characterCreator() {
  //prend la taille actuelle du tableau pour déterminer l'index du nouveau personnage
  // newCharacterIndex = characterArray.length;
  let newCharacter = commmon.objectCreator(
    characterTypePrefix,
    null, //unused for characters
    null, //unused for characters
    characterName,
    null, //unused for characters
  );

  characterArray.push(newCharacter);
}

// Generates unique abreviation from name comparing it to other names
//retester, gloser et nettoyer logs, relier à la partie actorName du gros tableau
export function abreviationGenerator(ignoredIndex) {
  // actorName = actorName;
  //reset la liste des noms
  let otherNames = [];
  //fill with actor Names
  if (actorArray) {
    actorArray.forEach((element) => {
      if (element.deleteFlag === false) {
        //ajoute tout sauf l'élément ignoré (car en cours d'édition)
        if (actorArray.indexOf(element) !== ignoredIndex) {
          otherNames.push(element.actorName);
          console.log(otherNames);
        }
      }
    });
  }
  const regexAllLetters = /\p{L}/gu;
  let conflictingNames = [];
  //UN BUG A ÉTÉ SIGNALÉ À LA PROCHAINE LIGNE
  let newActorLetters = actorName.match(regexAllLetters);
  let firstLetter = newActorLetters[0];
  console.log(firstLetter);
  let secondLetter = "";
  let indexes = [];

  //y a t il d'autres noms dans la base ?
  if (otherNames.length > 0) {
    //Il existe d'autres nom, donc possibilité de conflit
    otherNames.forEach((element) => {
      const regexFirstLetter = /^./u;
      let elementFirstLetter = element.match(regexFirstLetter);
      console.log(elementFirstLetter);
      if (newActorLetters[0] == elementFirstLetter) {
        console.log("test successful");
        conflictingNames.push(element);
      }
      console.log(conflictingNames);
    });

    conflictingNames.forEach((element) => {
      let elementLetters = element.match(regexAllLetters);
      // console.log(elementLetters);
      for (let index = 1; index < elementLetters.length; index++) {
        const element = elementLetters[index];
        // console.log(element);
        // console.log(newActorLetters[index]);
        if (element !== newActorLetters[index]) {
          console.log("différence repérée");
          console.log(index);
          indexes.push(index);
          console.log(indexes);
          break;
        }
      }
    });
    //en cas de conflit, trouve la seconde lettre la plus appropriée
    let maxIndex = Math.max(...indexes);
    secondLetter = newActorLetters[maxIndex];
    console.log("second letter is " + secondLetter);
  }

  let abreviation;
  //assemblage
  if (secondLetter) {
    //si seconde lettre
    abreviation = firstLetter + secondLetter;
  } else {
    //lettre unique
    abreviation = firstLetter;
  }
  console.log(abreviation);

  return abreviation;
}

// PREVIEW ICON

//updates icon abreviation for all preview icons
export function updatePreviewIcons_abreviation() {
  abrevationCreatorHtml = document.getElementById("preview-abreviation");
  //abreviation
  abrevationCreatorHtml.innerHTML = actorNameAbreviation;
}

export function updatePreviewIcons_color() {
  //color
  if (!previousColor) {
    previewIconHtml.classList.add(actorColor);
  } else {
    previewIconHtml.classList.replace(previousColor, actorColor);
  }
  previousColor = actorColor;
  //CONTINUER SUR LES AUTRES
}

//updates color select dropdown taking substracting affected ones
export function updateColorSelect() {
  // To do this, must have a save system first !
}

export function fireCreatorListeners() {
  characterName = "";
  let checkIfValid = () => {
    if (actorName && actorColor != null) {
      actorCreationSubmitBtn.disabled = false;
    } else {
      actorCreationSubmitBtn.disabled = true;
    }
  };
  console.log(actorIndex);

  inputActorNameInput.addEventListener("change", (e) => {
    if (!e.target.value) {
      inputActorNameInput.setAttribute("aria-invalid", "true");
    } else {
      inputActorNameInput.setAttribute("aria-invalid", "false");
      actorName = e.target.value;
      actorNameAbreviation = abreviationGenerator();
      updatePreviewIcons_abreviation();
      checkIfValid();
    }
    console.log(actorName);
    // Generates new abreviation from name and log it in variable
  });

  inputCharacterName.addEventListener("change", (e) => {
    let i = e.target.value;
    characterName = i;
    console.log(characterName);
  });

  inputColor.addEventListener("change", (e) => {
    actorColor = e.target.value;
    updatePreviewIcons_color();
    console.log(actorColor);
    inputColor.setAttribute("aria-invalid", "false");
    checkIfValid();
  });

  actorCreationSubmitBtn.addEventListener("click", () => {
    console.log("les infos suivantes ont été sauvegardées :");
    console.log(actorName);
    console.log(actorNameAbreviation);
    console.log(characterName);
    console.log(actorColor);
    actorCreator();
    //clears All fields & variables
    resetCreatorMenu();
    //recreates a new empty preview icon
    createPreviewIcon();
    updateActorTable();
    commmon.turnOnSaveBtn();
    //fire listeners
  });
}

//reset le formulaire et retire les écouteurs quand le menu de création est inutilisé
export function resetCreatorMenu() {
  console.log("resetCreator !!");

  inputActorNameInput.value = "";
  inputActorNameInput.placeholder = "Nom comédien·ne";
  inputActorNameInput.removeAttribute("aria-invalid");
  inputCharacterName.value = "";
  inputCharacterName.placeholder = "Nom personnage";

  //reset les champs si renseignés
  inputColor.value = style.getPropertyValue("--nameColor" + actorIndex);
  inputColor.option = "Couleur icône";
  inputColor.removeAttribute("aria-invalid");

  //disabled sur le bouton s'il était activé
  actorCreationSubmitBtn.disabled = true;

  //reset les variables utilisées
  characterName = null;
  actorName = null;
  actorNameAbreviation = null;
  actorColor = null;
  previousColor = null;

  //supprime l'icone preview
  if (previewIconHtml) {
    previewIconHtml.remove();
  }
}

let fetchCharacterName = (actorIndexString) => {
  //Récupère l'index stockée
  let i = actorIndexString;
  //si il y a i
  if (i) {
    //check si string
    let boolIsString = isString(i);
    //transforme en int
    if (boolIsString) {
      parseInt(i);
    }
    console.log(i);
    //va chercher l'entrée correspdte dans characterArray
    let name = characterArray[i].characterName;
    return name;
  }
};

//DROPDOWN PERSONNAGE METTRE L'OPTION PAR DEFAUT ET INDEF ET DONC RETIRER DU HTML

//METTRE A JOUR ICONES PREVIEW DANS CATALOGUE

export function generateActorIcon(actor, destinationSuffix, parentHtml) {
  let actorid = actorTypePrefix + actorArray.indexOf(actor);
  let abreviation = actor.actorNameAbrevation;
  let color = actor.color;

  //create General append to wrapper
  commmon.addHtmlElement(
    parentHtml,
    "div",
    "class",
    "characterElement " + color,
    "",
    "id",
    actorid + destinationSuffix,
  );

  let general = document.getElementById(actorid + destinationSuffix);
  console.log("previewIconHtml");
  console.log(previewIconHtml);

  //append circle to general element
  commmon.addHtmlElement(
    general,
    "div",
    "class",
    "characterCircle ",
    "",
    "id",
    actorid + "-circle-" + destinationSuffix,
  );

  //reference circle
  let circleIconHtml = document.getElementById(
    actorid + "-circle-" + destinationSuffix,
  );

  //create abreviation and append to circle
  commmon.addHtmlElement(
    circleIconHtml,
    "abbr",
    "class",
    "characterName",
    abreviation,
    "id",
    actorid + "-abreviation-" + destinationSuffix,
  );
}

function addCharacterDropdown(target, suffix) {
  commmon.addHtmlElement(
    target,
    "select",
    "id",
    "character-dropdown-" + suffix,
    null,
    "title",
    "Choisissez un personnage par défaut pour ce comédien ou cette comédienne",
    "aria-label",
    "Choisissez un personnage par défaut pour ce comédien ou cette comédienne",
  );

  let select = document.getElementById("character-dropdown-" + suffix);

  commmon.addHtmlElement(
    select,
    "option",
    "disabled",
    "true",
    "Personnage",
    "value",
    "",
    "selected",
  );
  commmon.addHtmlElement(select, "option", "value", "", "Indéfini");
  updateCharacterDropdown(select, suffix);
}

export function updateActorTable() {
  //clear everything & start all over again
  characterName = null;
  actorTableBodyHtml.innerHTML = "";

  if (actorArray.length === 0) {
    actorTableHtml.style.display = "none";
  } else {
    actorArray.forEach((actor) => {
      if (actor.deleteFlag === false) {
        let tableActorName = actor.actorName;
        let tableCharacterName;
        if (actor.characterName) {
          tableCharacterName = fetchCharacterName(actor.characterName);
        }
        let tableColor = actor.color;
        //translation
        switch (tableColor) {
          case "blue":
            tableColor = "bleu";
            break;
          case "pink":
            tableColor = "rose";
            break;
          case "yellow":
            tableColor = "jaune";
            break;
          case "sand":
            tableColor = "sable";
            break;
          case "grey":
            tableColor = "gris";
            break;
          case "green":
            tableColor = "vert";
            break;
          case "red":
            tableColor = "rouge";
            break;
          case "amber":
            tableColor = "ambre";
            break;
          case "slate":
            tableColor = "ardoise";
            break;

          default:
            break;
        }
        let tableId = actor.objectTypePrefix + actorArray.indexOf(actor);
        console.log(actorArray);

        let row = document.getElementById("row-" + tableId);
        //check if the corresponding row already exists
        if (!row) {
          //if not, then create new row and fill it
          commmon.addHtmlElement(
            actorTableBodyHtml,
            "tr",
            "id",
            "row-" + tableId,
          );
          //ref
          row = document.getElementById("row-" + tableId);

          //td0 Icon
          commmon.addHtmlElement(row, "td", "id", "actorIconTd-" + tableId);

          let iconTd = document.getElementById("actorIconTd-" + tableId);

          commmon.addHtmlElement(
            iconTd,
            "div",
            "class",
            "characterIconWrapper",
            null,
            "id",
            tableId + "iconWrapper",
          );

          let wrapper = document.getElementById(tableId + "iconWrapper");

          generateActorIcon(actor, "actorCreatorTableIcon", wrapper);

          //td1 Name
          commmon.addHtmlElement(
            row,
            "td",
            "id",
            "actorName-" + tableId,
            tableActorName,
          );

          let tableActorNameTd = document.getElementById(
            "actorName-" + tableId,
          );

          //td2 Character
          commmon.addHtmlElement(
            row,
            "td",
            "id",
            "actorDefaultCharacter-" + tableId,
            tableCharacterName,
          );

          let tableCharacterNameHtml = document.getElementById(
            "actorDefaultCharacter-" + tableId,
          );

          //td3 Color
          commmon.addHtmlElement(
            row,
            "td",
            "id",
            "actorColor-" + tableId,
            tableColor,
            "class",
            actor.color,
          );

          let tableActorColorTd = document.getElementById(
            "actorColor-" + tableId,
          );

          //td4 Edit Button

          //add edit button td
          commmon.addHtmlElement(row, "td", "id", tableId + "-editActorBtnTd");
          //reference le edit button td
          const editCol = document.getElementById(tableId + "-editActorBtnTd");
          commmon.addHtmlElement(
            editCol,
            "button",
            "id",
            tableId + "-editActorBtn",
            "person_edit",
            "class",
            "material-symbols-rounded outline secondary",
            "value",
            actorArray.indexOf(actor),
            "title",
            "Éditer",
          );

          let editActorBtn = document.getElementById(tableId + "-editActorBtn");

          //td5
          //add delete button td
          commmon.addHtmlElement(
            row,
            "td",
            "id",
            tableId + "-deleteActorBtnTd",
          );
          //reference delete btn td
          const deleteCol = document.getElementById(
            tableId + "-deleteActorBtnTd",
          );
          //ajouter & affilier delete button
          commmon.addHtmlElement(
            deleteCol,
            "button",
            "id",
            tableId + "-deleteActorBtn",
            "person_remove",
            "class",
            "material-symbols-rounded outline secondary",
            "value",
            actorArray.indexOf(actor),
            "title",
            "Supprimer",
          );
          let deleteActorBtn = document.getElementById(
            tableId + "-deleteActorBtn",
          );

          let editTextInput;
          let editCharacterInput;
          let editColorInput;

          //Listener pour Edit Actor Button
          editActorBtn.addEventListener("click", (e) => {
            //toggle
            let i = e.target.value;
            let iInt = parseInt(i);
            boolInEditActorMode = boolInEditActorMode ? false : true;

            //Saves in actorArray
            function saveEditedInActorArray() {
              if (editTextInput) {
                //name
                actorName = editTextInput;
                let editAbrev = abreviationGenerator(iInt);
                console.log(editTextInput);
                actorArray[iInt].actorNameAbrevation = editAbrev;
                actorArray[iInt].actorName = editTextInput;
                console.log(actorArray[iInt]);
              }
              //character
              console.log(editCharacterInput);
              if (editCharacterInput) {
                actorArray[iInt].characterName = editCharacterInput;
              }
              //color
              console.log(editColorInput);
              if (editColorInput) {
                actorArray[iInt].color = editColorInput;
              }
            }
            if (boolInEditActorMode) {
              //disable le bouton valider, pour ne donner que la possibilité d'annuler si le input n'est pas touché
              editActorBtn.disabled = true;
              // replace edit button & delete button
              //disable buttons for other names
              for (let index = 0; index < actorArray.length; index++) {
                const actor = actorArray[index];
                if (actor.deleteFlag === false) {
                  let otherEditBtns = document.getElementById(
                    actorTypePrefix + index + "-editActorBtn",
                  );

                  let otherDeleteBtns = document.getElementById(
                    actorTypePrefix + index + "-deleteActorBtn",
                  );
                  if (index !== iInt) {
                    otherEditBtns.disabled = true;
                    otherDeleteBtns.disabled = true;
                  }
                }
              }
              //hide le form pour ajouter des acteurs
              actorMenuGrid.style.display = "none";

              //référence l'ancien nom pour le préremplir dans le formulaire
              let prevName = tableActorName;
              // vide le td
              tableActorNameTd.innerHTML = "";
              // change les icones edit et del en confirm et cancel
              editActorBtn.innerHTML = "person_check";
              editActorBtn.setAttribute("title", "Confirmer modification");

              deleteActorBtn.innerHTML = "undo";
              deleteActorBtn.setAttribute("title", "Annuler modification");

              // ajoute un text input dans le td vidé
              // copie previous Name dans le text input value
              commmon.addHtmlElement(
                tableActorNameTd,
                "input",
                "type",
                "text",
                "",
                "name",
                "editActorNameTextInput",
                "id",
                "editActorNameTextInput",
                "value",
                prevName,
              );

              newActorNameEditedInput = document.getElementById(
                "editActorNameTextInput",
              );

              //ajoute input text pour le nom
              newActorNameEditedInput.addEventListener("keyup", (e) => {
                let newName = e.target.value;
                let editBoolIsAName = checkIfValidName(newName);
                //valid
                if (newName && editBoolIsAName) {
                  editActorBtn.disabled = false;
                  editTextInput = newName;
                  if (e.key === "Enter") {
                    console.log("enter !");
                    saveEditedInActorArray();
                    //recharge tout le tableau mis à jour
                    updateActorTable();
                    commmon.turnOnSaveBtn();
                  }
                } else {
                  //invalid
                  editActorBtn.disabled = true;
                }
              });

              //clear td
              tableCharacterNameHtml.innerHTML = "";
              //ajoute le dropdown character
              addCharacterDropdown(tableCharacterNameHtml, "actorEdit");
              let characterDropdown = document.getElementById(
                "character-dropdown-actorEdit",
              );
              let prevCharacterIndex = actorArray[iInt].characterName;
              if (prevCharacterIndex) {
                let preselectedChrName = document.getElementById(
                  "option-chr" + prevCharacterIndex + "actorEdit",
                );
                preselectedChrName.setAttribute("selected", "true");
              }

              //J'AI FAIT LES PRESELECTIONS EN MODE EDIT

              characterDropdown.addEventListener("change", (e) => {
                editCharacterInput = e.target.value;
                editActorBtn.disabled = false;
                console.log(editCharacterInput);
              });

              //ajoute le dropdown pour les couleurs
              tableActorColorTd.innerHTML = "";
              addColorDropdown(tableActorColorTd, "editMode");
              //sélectionne la couleur précédemment choisie, JUSTE VISUEL
              let colorDropdown = document.getElementById(
                "input-iconColor_editMode",
              );
              let prevColor = actorArray[iInt].color;
              let preselectedColor = document.getElementById(
                prevColor + "editMode",
              );
              preselectedColor.setAttribute("selected", "true");
              //listener du colorDropdown
              colorDropdown.addEventListener("change", (e) => {
                editColorInput = e.target.value;
                editActorBtn.disabled = false;
                console.log(editColorInput);
              });
            } else {
              //clic = quitte éditeur et confirme
              saveEditedInActorArray();
              //recharge tout le tableau mis à jour
              updateActorTable();
              actorMenuGrid.style.display = "grid";
              commmon.turnOnSaveBtn();
            }
          });

          deleteActorBtn.addEventListener("click", (e) => {
            let i = e.target.value;
            let iInt = parseInt(i);

            if (boolInEditActorMode) {
              //le bouton est en mode CANCEL
              //il suffit de recharger le tableau pour revenir au point de départ
              boolInEditActorMode = false;
              updateActorTable();
              actorMenuGrid.style.display = "grid";
            } else {
              console.log("in editActorMode ?" + boolInEditActorMode);
              //le bouton est en mode SUPPR
              // actorArray.splice(iInt, 1);
              actorArray[iInt].deleteFlag = true;
              commmon.eraseData(actorArray[iInt]);
              // sortActorArray();
              updateActorTable();
              commmon.turnOnSaveBtn();
            }
          });
        }
      }
    });
    actorTableHtml.style.display = "table";
  }
}
//VIDER LE TABLEAU SI INIT
//CONTINUER LE TABLEAU DES ACTEURS

export function createPreviewIcon() {
  let actorid = actorTypePrefix + actorIndex;

  //reference wrapper (parent of General)
  let previewIconSlotHtml = document.getElementById("previewIconSlot");
  console.log("previewIconSlotHtml");
  console.log(previewIconSlotHtml);

  //create General append to wrapper
  commmon.addHtmlElement(
    previewIconSlotHtml,
    "div",
    "class",
    "characterElement",
    "",
    "id",
    actorid + "-preview",
  );

  //update General
  previewIconHtml = document.getElementById(actorid + "-preview");
  console.log("previewIconHtml");
  console.log(previewIconHtml);

  //append circle to general element
  commmon.addHtmlElement(
    previewIconHtml,
    "div",
    "class",
    "characterCircle",
    "",
    "id",
    actorid + "-preview-circle",
  );

  //reference circle
  let circleIconHtml = document.getElementById(actorid + "-preview-circle");

  console.log("circleIconHtml");
  console.log(circleIconHtml);

  //create abreviation and append to circle
  commmon.addHtmlElement(
    circleIconHtml,
    "abbr",
    "class",
    "characterName",
    actorNameAbreviation,
    "id",
    "preview-abreviation",
  );

  abrevationCreatorHtml = document.getElementById("preview-abreviation");
  console.log("abrevationCreatorHtml");
  console.log(abrevationCreatorHtml);
}

export function checkIfValidName(input) {
  let wordCharacterRegex = /\w+/;
  let boolIsAName = wordCharacterRegex.test(input);
  return boolIsAName;
}

function updateCharacterDropdown(target, targetSuffix) {
  while (target.children[2]) {
    target.removeChild(target.lastChild);
  }
  if (characterArray.length > 0) {
    characterArray.forEach((element) => {
      if (element.deleteFlag === false) {
        let name = element.characterName;
        let i = characterArray.indexOf(element);
        commmon.addHtmlElement(
          target,
          "option",
          "id",
          "option-chr" + i + targetSuffix,
          name,
          "value",
          i,
        );
      }
    });
  }
}

function emptyCharacterDropdown() {
  if (characterArray.length > 0) {
    while (inputCharacterName.children[2]) {
      inputCharacterName.removeChild(inputCharacterName.lastChild);
    }
  }
}

// NEW CHARACTER SECTION
//Ajouter une ligne édition au tableau des personnage
export function addNewEmptyCharacterForm() {
  //le référencer en variable ext pour utilisation future
  newCharacterFormHtml = document.getElementById("newCharacterForm");
  newCharacterTextInput = document.getElementById("characterNameTextInput");

  //référencer le bouton valider pour utilisation future
  newCharacterSubmitBtn = document.getElementById("newCharacterSubmitBtn");
  newCharacterSubmitBtn.disabled = true;

  //add listener for any textchange
  newCharacterTextInput.addEventListener("keyup", (newText) => {
    let input = newText.target.value;
    let boolIsAName = checkIfValidName(input);

    if (input && boolIsAName) {
      newCharacterSubmitBtn.disabled = false;
      characterName = input;
      if (newText.key === "Enter") {
        newCharacterTextInput.value = "";
        characterCreator();
        updateCharacterList();
        emptyCharacterDropdown();
        updateCharacterDropdown(inputCharacterName, "chrMenu");
        updateCharacterDropdown(costumeDropdown, "costumeMenu");
        commmon.turnOnSaveBtn();
        newCharacterSubmitBtn.disabled = true;
      }
    } else {
      newCharacterSubmitBtn.disabled = true;
    }
  });
  newCharacterSubmitBtn.addEventListener("click", () => {
    console.log("clic fait !");
    console.log(newCharacterTextInput);
    newCharacterTextInput.value = "";
    characterCreator();
    updateCharacterList();
    emptyCharacterDropdown();
    updateCharacterDropdown(inputCharacterName, "chrMenu");
    updateCharacterDropdown(costumeDropdown, "costumeMenu");
    console.log(characterArray);
    newCharacterSubmitBtn.disabled = true;
    commmon.turnOnSaveBtn();
  });
}

export function exitCharacterMenuUpdater() {
  if (boolIsExitBtn) {
    return true;
  } else {
    return false;
  }
}

//resets characterChart
export function resetCharacterCreator() {
  while (characterListTableHtml.firstChild) {
    characterListTableHtml.removeChild(characterListTableHtml.lastChild);
  }
}

//returns character id from exact name (from dropdown) or index
export const generateCharacterId = (input) => {
  if (typeof input === "string" || input instanceof String) {
    //input is a characterName
    input = indexFromEntry(input, characterList);
    //input is now an index number
  }
  //input is an index number
  return characterTypePrefix + input;
};

// Ajouter la nouvelle entrée personnage créée dans le tableau des personnages
export function updateCharacterList() {
  //WIPE ACTOR CREATOR DROPDOWN

  characterArray.forEach((character) => {
    //UPDATE ACTOR CREATOR
    if (character.deleteFlag === false) {
      //string qui servira à l'id Html des blocs
      let i = characterArray.indexOf(character);
      let characterId = generateCharacterId(i);
      let pendingCharacterName = character.characterName;

      //draw row only if it does not already exist

      if (!document.getElementById(characterId + "-row")) {
        commmon.addHtmlElement(
          characterListTableHtml,
          "tr",
          "id",
          characterId + "-row",
        );
        //reference row
        const row = document.getElementById(characterId + "-row");

        //add name td
        commmon.addHtmlElement(
          row,
          "td",
          "id",
          characterId + "-name",
          pendingCharacterName,
        );

        //add edit button td
        commmon.addHtmlElement(row, "td", "id", characterId + "-editBtnTd");
        //reference le edit button td
        const editCol = document.getElementById(characterId + "-editBtnTd");

        //add delete button td
        commmon.addHtmlElement(row, "td", "id", characterId + "-deleteBtnTd");
        //reference delete btn td
        const deleteCol = document.getElementById(characterId + "-deleteBtnTd");

        //add & append edit button
        commmon.addHtmlElement(
          editCol,
          "button",
          "id",
          characterId + "-editBtn",
          "edit",
          "class",
          "material-symbols-rounded outline secondary",
          "value",
          characterArray.indexOf(character),
          "title",
          "Éditer",
        );

        let editCharacterBtn = document.getElementById(
          characterId + "-editBtn",
        );

        // VOILA ce qui se passe pour chaque bouton éditer
        editCharacterBtn.addEventListener("click", (e) => {
          //toggles edit mode
          boolInEditCharacterMode = boolInEditCharacterMode ? false : true;
          let i = e.target.value;
          let iInt = parseInt(i);
          let editCharacterId = characterTypePrefix + i;
          prevNameTd = document.getElementById(editCharacterId + "-name");
          console.log(prevNameTd);

          //BTN HTML VAR
          prevEditBtn = document.getElementById(editCharacterId + "-editBtn");
          prevDeleteBtn = document.getElementById(
            editCharacterId + "-deleteBtn",
          );

          //if editing

          if (boolInEditCharacterMode) {
            //disable le bouton valider, pour ne donner que la possibilité d'annuler si le input n'est pas touché
            prevEditBtn.disabled = true;
            // replace edit button & delete button
            //disable buttons for other names
            for (let index = 0; index < characterArray.length; index++) {
              const chara = characterArray[index];
              if (chara.deleteFlag === false) {
                let otherEditBtns = document.getElementById(
                  characterTypePrefix + index + "-editBtn",
                );

                let otherDeleteBtns = document.getElementById(
                  characterTypePrefix + index + "-deleteBtn",
                );
                if (index !== iInt) {
                  otherEditBtns.disabled = true;
                  otherDeleteBtns.disabled = true;
                }
              }
            }
            //hide le form pour ajouter des personnages
            newCharacterFormHtml.style.display = "none";

            //référence l'ancien nom pour le préremplir dans le formulaire
            let prevName = prevNameTd.innerHTML;
            // vide le td
            prevNameTd.innerHTML = "";
            // change les icones edit et del en confirm et cancel
            prevEditBtn.innerHTML = "check";
            prevEditBtn.setAttribute("title", "Confirmer modification");

            prevDeleteBtn.innerHTML = "undo";
            prevDeleteBtn.setAttribute("title", "Annuler modification");

            // ajoute un text input dans le td vidé
            // copie previous Name dans le text input value
            commmon.addHtmlElement(
              prevNameTd,
              "input",
              "type",
              "text",
              "",
              "name",
              "editCharacterNameTextInput",
              "id",
              "editCharacterNameTextInput",
              "value",
              prevName,
            );

            newNameEditedInput = document.getElementById(
              "editCharacterNameTextInput",
            );
            newNameEditedInput.addEventListener("keyup", (e) => {
              let editInput = e.target.value;
              let editBoolIsAName = checkIfValidName(editInput);
              if (editInput && editBoolIsAName) {
                prevEditBtn.disabled = false;
                newNameEdited = editInput;
                if (e.key === "Enter") {
                  boolInEditCharacterMode = false;
                  //CE QUI SE PASSE QUAND L'utilisateur clique sur confirmer modif
                  //stop listener inputText
                  newNameEditedInput.removeEventListener("keyup", (e) => {});
                  //retirer l'input
                  newNameEditedInput.remove();
                  //Remplacer la valeur dans Character array
                  characterArray[iInt].characterName = newNameEdited;
                  //afficher le nouveau nom dans le tableau
                  prevNameTd.innerHTML = newNameEdited;
                  emptyCharacterDropdown();
                  updateCharacterDropdown(inputCharacterName, "chrMenu");
                  updateCharacterDropdown(costumeDropdown, "costumeMenu");
                  commmon.turnOnSaveBtn();

                  //retirer disable
                  for (let index = 0; index < characterArray.length; index++) {
                    const chara = characterArray[index];
                    if (chara.deleteFlag === false) {
                      let editbutton = document.getElementById(
                        characterTypePrefix + index + "-editBtn",
                      );

                      let deleteBtn = document.getElementById(
                        characterTypePrefix + index + "-deleteBtn",
                      );
                      if (index !== iInt) {
                        editbutton.disabled = false;
                        deleteBtn.disabled = false;
                      }
                    }
                  }
                  //rétablir apparence icones
                  prevEditBtn.innerHTML = "edit";
                  prevDeleteBtn.innerHTML = "delete";
                  newCharacterFormHtml.style.display = "table-row";
                }
              } else {
                prevEditBtn.disabled = true;
              }
            });
          } else {
            //CE QUI SE PASSE QUAND L'utilisateur clique sur confirmer modif
            //stop listener inputText
            newNameEditedInput.removeEventListener("keyup", (e) => {});
            //retirer l'input
            newNameEditedInput.remove();
            //Remplacer la valeur dans Character array
            characterArray[iInt].characterName = newNameEdited;
            //afficher le nouveau nom dans le tableau
            prevNameTd.innerHTML = newNameEdited;
            emptyCharacterDropdown();
            updateCharacterDropdown(inputCharacterName, "chrMenu");
            updateCharacterDropdown(costumeDropdown, "costumeMenu");
            commmon.turnOnSaveBtn();

            //retirer disable
            for (let index = 0; index < characterArray.length; index++) {
              const chara = characterArray[index];
              if (chara.deleteFlag === false) {
                let editbutton = document.getElementById(
                  characterTypePrefix + index + "-editBtn",
                );

                let deleteBtn = document.getElementById(
                  characterTypePrefix + index + "-deleteBtn",
                );
                if (index !== iInt) {
                  editbutton.disabled = false;
                  deleteBtn.disabled = false;
                }
              }
            }
            //rétablir apparence icones
            prevEditBtn.innerHTML = "edit";
            prevDeleteBtn.innerHTML = "delete";
            newCharacterFormHtml.style.display = "table-row";
          }
        });

        //ajouter & affilier delete button
        commmon.addHtmlElement(
          deleteCol,
          "button",
          "id",
          characterId + "-deleteBtn",
          "delete",
          "class",
          "material-symbols-rounded outline secondary",
          "value",
          characterArray.indexOf(character),
          "title",
          "Supprimer",
        );
        let deleteCharacterBtn = document.getElementById(
          characterId + "-deleteBtn",
        );

        //ce qui se passe quand on clic sur supprimer
        deleteCharacterBtn.addEventListener("click", (e) => {
          let i = e.target.value;
          let iInt = parseInt(i);

          if (boolInEditCharacterMode) {
            //en mode cancel button
            //CE QUI SE PASSE QUAND L'utilisateur clique sur annuler modif
            //stop listener inputText
            newNameEditedInput.removeEventListener("keyup", (e) => {});
            //retirer l'input
            newNameEditedInput.remove();
            //remettre le nom déjà saisi dans le tableau
            prevNameTd.innerHTML = characterArray[iInt].characterName;

            //retirer disable des autres éléments
            for (let index = 0; index < characterArray.length; index++) {
              const chara = characterArray[index];
              if (chara.deleteFlag === false) {
                let editbutton = document.getElementById(
                  characterTypePrefix + index + "-editBtn",
                );

                let deleteBtn = document.getElementById(
                  characterTypePrefix + index + "-deleteBtn",
                );
                if (index !== iInt) {
                  editbutton.disabled = false;
                  deleteBtn.disabled = false;
                }
              }
            }
            //rétablir apparence icones
            prevEditBtn.innerHTML = "edit";
            prevEditBtn.setAttribute("title", "Éditer");
            prevDeleteBtn.innerHTML = "delete";
            prevDeleteBtn.setAttribute("title", "Supprimer");
            newCharacterFormHtml.style.display = "table-row";
            boolInEditCharacterMode = false;
            prevEditBtn.disabled = false;
          } else {
            //en mode delete button
            console.log(boolInEditCharacterMode);
            characterArray[iInt].deleteFlag = true;
            for (let index = 0; index < actorArray.length; index++) {
              const element = actorArray[index];
              if (element.deleteFlag === false) {
                const chN = parseInt(element.characterName);
                if (chN === iInt) {
                  element.characterName = undefined;
                }
              }
            }
            commmon.eraseData(characterArray[iInt]);

            let id = generateCharacterId(iInt);
            console.log(id);
            //supprime toutes les entrées du tableau sauf la ligne de création
            while (characterListTableHtml.children[1]) {
              characterListTableHtml.removeChild(
                characterListTableHtml.lastChild,
              );
            }
            //met à jour le dropdown du caract creator
            emptyCharacterDropdown();
            updateCharacterDropdown(inputCharacterName, "chrMenu");
            updateCharacterDropdown(costumeDropdown, "costumeMenu");
            //réécrit le tableau pour que les id et value soient à jour
            updateCharacterList();
            commmon.turnOnSaveBtn();
          }
        });
      }
    }
  });
}

//ONLOAD FUNCTIONS

// onload = () => {
//   resetCreatorMenu();
//   console.log("onload Chara");
// };
