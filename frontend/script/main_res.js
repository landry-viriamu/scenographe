import * as common from "./common.js";
import * as character from "./character.js";
import * as costumes from "./costumes.js";
import * as props from "./props.js";
import * as save from "./save.js";

//MENU LOGIC

//Menus
const mainMenu = document.getElementById("mainMenu");
const actorMenu = document.getElementById("actorMenu");
const propMenu = document.getElementById("propMenu");
const costumesMenu = document.getElementById("costumesMenu");
const actorCreationMenu = document.getElementById("actorCreatorMenu");
const characterListMenu = document.getElementById("characterListMenu");

let boolActorCreatorListenersActive = false;
let boolCharacterCreatorListenersActive = false;

//editor Menu Default State
let editorStateMenu = [
  true /*0 main menu*/,
  false /*1 actorMenu*/,
  false /*2 propMenu*/,
  false /*3 costumesMenu*/,
  false /*4 actorCreationMenu*/,
  // false /*5 actorEditorMenu, DEPRECATED*/,
  false /*6 characterListMenu*/,
];

//buttons
const mainMenuBtn = document.getElementById("mainMenuButton");

const actorMenuBtn = document.getElementById("actorMenuButton");
const actorMenuBtnReturn = document.getElementById("actorMenuButton-return");

const propMenuBtn = document.getElementById("propMenuButton");
const exitPropMenuBtn = document.getElementById("exitPropMenuButton");

export const costumesMenuBtn = document.getElementById("costumesMenuButton");
export const exitCostumesMenuBtn = document.getElementById(
  "exitCostumesMenuButton",
);

const actorCreationMenuBtn = document.getElementById("actorCreatorMenuButton");
const characterListBtn = document.getElementById("characterListMenuButton");
const exitCharacterMenuBtn = document.getElementById("exitCharacterMenuBtn");

function launchThemeButton() {
  const thmBtn = document.querySelector(".toggleTheme");
  const thmIco = document.querySelector(".icon-theme-toggle");
  common.themeSwitch(thmBtn, thmIco);
}

function updateMenuDisplay() {
  let boolToCSSDisplay = (bool, index) => {
    let displayStyle = bool[index] ? "block" : "none";
    return displayStyle;
  };
  mainMenu.style.display = boolToCSSDisplay(editorStateMenu, 0);
  actorMenu.style.display = boolToCSSDisplay(editorStateMenu, 1);
  propMenu.style.display = boolToCSSDisplay(editorStateMenu, 2);
  costumesMenu.style.display = boolToCSSDisplay(editorStateMenu, 3);
  actorCreationMenu.style.display = boolToCSSDisplay(editorStateMenu, 4);
  characterListMenu.style.display = boolToCSSDisplay(editorStateMenu, 6);
  // costumes.toggleCostumeMainMenuBtn();
}

updateMenuDisplay();
console.log(actorMenuBtn);

//CHARACTER MENU

actorMenuBtn.addEventListener("click", () => {
  editorStateMenu[0] = false;
  editorStateMenu[1] = true;
  updateMenuDisplay();
});

mainMenuBtn.addEventListener("click", () => {
  editorStateMenu[1] = false;
  editorStateMenu[0] = true;
  updateMenuDisplay();
});

//menu Personnages > Menu création personnages
actorCreationMenuBtn.addEventListener("click", () => {
  editorStateMenu[1] = false;
  editorStateMenu[4] = true;
  updateMenuDisplay();
  character.updateActorTable();
  character.createPreviewIcon();
  if (!boolActorCreatorListenersActive) {
    character.fireCreatorListeners();
    boolActorCreatorListenersActive = true;
  }
});
//Menu création personnages > Menu Personnages
actorMenuBtnReturn.addEventListener("click", () => {
  editorStateMenu[1] = true;
  editorStateMenu[4] = false;
  updateMenuDisplay(); /*met à jour le menu */
  character.resetCreatorMenu(
    false,
  ); /*retire les écouteurs et reset le formulaire */
});

propMenuBtn.addEventListener("click", () => {
  editorStateMenu[0] = false;
  editorStateMenu[2] = true;
  updateMenuDisplay();
  props.initPropMenu();
});

exitPropMenuBtn.addEventListener("click", () => {
  editorStateMenu[0] = true;
  editorStateMenu[2] = false;
  updateMenuDisplay();
});

costumesMenuBtn.addEventListener("click", () => {
  editorStateMenu[0] = false;
  editorStateMenu[3] = true;
  updateMenuDisplay();
  costumes.updateCostumeSlots();
});

exitCostumesMenuBtn.addEventListener("click", () => {
  editorStateMenu[0] = true;
  editorStateMenu[3] = false;
  updateMenuDisplay();
  costumes.resetCostumesModeForms();
});

characterListBtn.addEventListener("click", () => {
  editorStateMenu[1] = false;
  editorStateMenu[6] = true;
  updateMenuDisplay();
  if (!boolCharacterCreatorListenersActive) {
    character.addNewEmptyCharacterForm();
    boolCharacterCreatorListenersActive = true;
  }
  character.updateCharacterList();
});
exitCharacterMenuBtn.addEventListener("click", () => {
  editorStateMenu[1] = true;
  editorStateMenu[6] = false;
  updateMenuDisplay();
});

onload = () => {
  costumes.resetCostumesModeForms();
  character.resetCreatorMenu();
  launchThemeButton();
};
