import * as com from "./view_common.js";

let boolInit = false; //vérifie si carte initialisée

let curPlay_id;
let currentPartType;
let index_currentScene;
let index_currentAct;
let index_currentPart;
let index_currentTransition;
let current_scenePartData;
let playId_array = [];
let playData;
let curPlayName;
let curAuths;
let editionName;
let transNam;
let count = 1;
let boolN;
let actNumToDel = 0;
let cur_playInt;
let cur_actInt;
let cur_sceneInt;
let cur_subSceneInt;
let cur_sceneTransitionInt;
let cur_sceneSubTransitionInt;
let characterArray;
let costumesArray;
let actorArray;
let propsArray;
let currentDropDownSelectors = [];
let burgerOpened = false;
let legendOpened = false;
let directionsOpened = false;
let pathshown = true;
let current_mapData_trs; //encore inutilisé
let current_mapData_scn; //inutilisé
let actorsPlaced;
let propsPlaced;
let prefabsPlaced;

let targetted_act;
let targetted_scene;
let targetted_section;
let targetted_type;

let selectedObjectType;
let currently_selectedObject;
let currently_selectedObject_type = "";
let currently_selectedObjet_index = 0;

let actOrPart;
let responsiveMultiplicator;
let remInPixels;

let wincb0;
let wincb1;
let wincb2;
let wincb3;
let wincb4;
let wincb5;
let wincb6;
let wincb7;
let wincb8;
let wincb9;
let wincb10;
let wincb11;
let wincb12;
let wincb13;
let wincb14;
let wincb15;
let pathicons = [];
let mo_cb0;

let actorBtnCollection;
let propsBtnCollection;
let actorsCatalogBtns;
let propsCatalogBtns;
let prefabCatalogBtns;

let newFileIndexes = {
  act: 0,
  sce: 0,
  pt: 0,
  typ: "scn",
  create: "",
};

let i_act;
let i_sce;
let i_pt;
let typ;
let previousPrefix;
let previousI;
let previousIndexes;
const history = {
  prefixes: [],
  indexes: [],
  ptIndexes: [],
};
let actorsData;

//selecteurs
const tuto = document.querySelector(".tutorial");
const playScreen = document.getElementById("playScreen");
const actsTable = document.getElementById("actsTable");
const scnSelectClassName = "scn-slct";
const plan = document.getElementById("plan");
const sceneSelection_dropdown = document.getElementById(
  "sceneSelection_dropdown",
);
const mapPlayName = document.getElementById("mapPlayName");
const lastEdited = document.getElementById("lastEdited");
const toolBar = document.querySelector(".planFooter");
const playScreenBtn = document.getElementById("playScreenBtn");
const prevScn = document.getElementById("prevScn");
const nextScn = document.getElementById("nextScn");
const planFooter = document.querySelector(".planFooter");
const burgerMenu = document.querySelector(".burgerMenu");
const burgerClose = document.querySelector(".closeBurger");
const burgerUl = document.querySelector(".burgerUl");
const legend = document.getElementById("legend");
const legendClose = document.getElementById("legend-close");
const legendOpen = document.querySelectorAll(".legend-open");
const directions = document.getElementById("directions");
const directionsClose = document.getElementById("directions-close");
const directionOpen = document.querySelectorAll(".directions-open");
const showPathBtn = document.querySelectorAll(".showPath");
const actions = document.getElementById("actions");
const mobileMenu = document.getElementById("mobileMenu");
// const playMenuBtn = document.querySelector(".playMenu");
const mediaQuery700 = window.matchMedia("(max-width: 700px)");
const mediaQuery910 = window.matchMedia("(min-width: 910px)");
const mediaQuery1200 = window.matchMedia("(min-width: 1200px)");
// const legendClose = document.getElementById("legend-close");
const stage = document.querySelector(".stage-viewer");
const lgAct = document.getElementById("lgd-act");
const lgprp = document.getElementById("lgd-prp");
const dialogSelectors = {
  headerHtml: document.getElementById("dialogHeader"),
  dialogHtml: document.getElementById("dialog"),
  mainHtml: document.getElementById("dialogMain"),
  footerHtml: document.getElementById("dialogFooter"),
};

//références
class playIds {
  constructor(idArray) {
    this.playIds = idArray;
  }
}
const sceneObjectPrefix = "scn";
const transitionObjectPrefix = "trs";
const curPlayIdKey = "currentPlayId";
const playIdDataKey = "playIds";
const googleMaterial = "material-symbols-rounded";
const link_class = "link";
let style = window.getComputedStyle(document.body);
let playIdsData = new playIds(playId_array);
const nameToIndex = [
  "couch",
  "table",
  "stool-0",
  "stool-1",
  "stool-2",
  "stool-3",
  "stool-4",
  "stool-5",
  "chair-0",
  "chair-1",
  "chair-2",
  "chair-3",
  "chair-4",
  "chair-5",
];
const prefabPseudoArray = [
  "banc",
  "table",
  "tabouret 1",
  "tabouret 2",
  "tabouret 3",
  "tabouret 4",
  "tabouret 5",
  "tabouret 6",
  "chaise 1",
  "chaise 2",
  "chaise 3",
  "chaise 4",
  "chaise 5",
  "chaise 6",
];

//VAR AJOUTER

const token = localStorage.getItem("token");
let userName;
const userEl = document.getElementById("username");
const discoEl = document.getElementById("disco");
const logEl = document.getElementById("loga");
const userMenu = document.getElementById("userMenu");

//AJOUTER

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

addEventListener("load", () => {
  launchThemeButton();
  async function init() {
    if (token) {
      await GETUsername();
      if (userName !== undefined) {
        UserInterface();
      }
    }
    await loadPlayIds();
    if (playId_array.length > 0) {
      await loadPlayData();
      await loadResData();
      console.log(actorArray);
      if (playData) {
        //pour le cas où des modifs des Ressources
        //n'ont pas été suivies d'édition de plans
        updatePlayData(playData);
        generateAllTables();
        listeners();
      }
    }
  }
  init();
});

function syncModalVar() {
  i_act = index_currentAct;
  i_sce = index_currentScene;
  i_sce = index_currentPart;
  typ = currentPartType;
}

function updatePlayData(playdata) {
  const acts = playdata.acts;
  console.log(acts);
  //actorArray
  function updateActorData() {
    for (let ai = 0; ai < actorArray.length; ai++) {
      const actor = actorArray[ai];
      console.log(ai);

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
              console.log(idel);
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
                spart.actorNameAbrevation = actor.actorNameAbrevation;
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
                  parseInt(a.costumeIndex) === ci ? undefined : a.costumeIndex;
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
                    let tar = parseInt(plAc.relatedElementId[index]);
                    if (tar === pi) {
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
              console.log(iArr);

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
            console.log("propsDEL");
            prpDel(props);
          }
          const transitions = scene.sceneTransitions;
          for (let index = 0; index < transitions.length; index++) {
            const actors = transitions[index].actors;
            prpUpd(actors);
            const props = transitions[index].props;
            console.log("propsDEL");

            prpDel(props);
          }
        }
      }
    }
  }
  updatePropData();
}

function launchThemeButton() {
  const thmBtn = document.querySelector(".toggleTheme");
  const thmIco = document.querySelector(".icon-theme-toggle");
  com.themeSwitch(thmBtn, thmIco);
}

async function loadPlayIds() {
  let playids;
  try {
    async function GETplayids(id) {
      try {
        const response = await fetch(`http://localhost:3000/api/playids/${id}`);

        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const doc = await response.json();
        console.log(doc);

        if (doc === null) {
          playids = null;
          return;
        }
        playids = doc;
      } catch (error) {
        console.error("Impossible de récupérer le document :", error);
      }
    }
    await GETplayids("playids");
    if (playids) {
      if (playids.ids.length > 0) {
        playId_array = playids.ids;
        playIdsData.playIds = playId_array;
        console.log(playIdsData);
        console.log(playId_array);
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

async function loadResData() {
  let data;
  async function init() {
    try {
      async function GETResource(id) {
        try {
          const response = await fetch(
            `http://localhost:3000/api/resources/${id}`,
          );

          if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
          }

          const doc = await response.json();
          console.log(doc);

          if (doc === null) {
            console.log("aucune donnée de ressources pour cette pièce");
            return;
          }

          data = doc;
        } catch (error) {
          console.error("Impossible de récupérer le document :", error);
        }
      }
      await GETResource(curPlay_id);
    } catch (err) {
      console.error("Erreur :", err);
    }
  }
  await init();
  actorArray = data.actors;
  characterArray = data.characters;
  costumesArray = data.costumes;
  propsArray = data.props;
}

async function loadPlayData() {
  let idData = com.loadFromLocalStorage(curPlayIdKey);
  console.log(idData);

  if (idData.id !== "new") {
    curPlay_id = idData.id;
    console.log(curPlay_id);
    try {
      await GETplayData(curPlay_id);
      updatePlayInfo();
      playScreen.style.display = "block";
    } catch (err) {
      console.error("Erreur :", err);
    }
    async function GETplayData(id) {
      try {
        const response = await fetch(
          `http://localhost:3000/api/playdatas/${id}`,
        );

        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const doc = await response.json();
        console.log(doc);

        if (doc === null) {
          return;
        }
        playData = doc;
      } catch (error) {
        console.error("Impossible de récupérer le document :", error);
      }
    }
  }
}

function listeners() {
  sceneSelection_dropdown.addEventListener("change", function () {
    console.log(sceneSelection_dropdown);
    const selectedOption = this.options[this.selectedIndex];
    const actN = parseInt(selectedOption.dataset.act);
    const sceneN = parseInt(selectedOption.dataset.scene);
    const partN = parseInt(selectedOption.dataset.part);
    const type = selectedOption.dataset.type;
    index_currentAct = actN;
    index_currentScene = sceneN;
    index_currentPart = partN;
    currentPartType = type;
    updateMenu();
    loadMapPart(
      index_currentAct,
      index_currentScene,
      index_currentPart,
      currentPartType,
    );
    if (currentPartType === "scn") {
      current_mapData_scn =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts;
    } else {
      current_mapData_trs =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions;
    }
  });
  nextScn.addEventListener("click", () => {
    nextMap();
    updateMenu();
    //LOAD MAP
    loadMapPart(
      index_currentAct,
      index_currentScene,
      index_currentPart,
      currentPartType,
    );
    if (currentPartType === "scn") {
      current_mapData_scn =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts;
    } else {
      current_mapData_trs =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions;
    }
  });
  prevScn.addEventListener("click", () => {
    prevMap();
    updateMenu();
    loadMapPart(
      index_currentAct,
      index_currentScene,
      index_currentPart,
      currentPartType,
    );
    if (currentPartType === "scn") {
      current_mapData_scn =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts;
    } else {
      current_mapData_trs =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions;
    }
  });
  playScreenBtn.addEventListener("click", () => {
    burgerOpened = burgerOpened ? false : true;

    if (burgerOpened) {
      burgerMenu.classList.add("burgerOpened");
      burgerMenu.classList.remove("burgerClosed");
    } else {
      burgerMenu.classList.remove("burgerOpened");
      burgerMenu.classList.add("burgerClosed");
    }
  });
  burgerClose.addEventListener("click", () => {
    burgerOpened = burgerOpened ? false : true;

    if (burgerOpened) {
      burgerMenu.classList.add("burgerOpened");
      burgerMenu.classList.remove("burgerClosed");
    } else {
      burgerMenu.classList.remove("burgerOpened");
      burgerMenu.classList.add("burgerClosed");
    }
  });
  for (const element of legendOpen) {
    element.addEventListener("click", () => {
      legendOpened = legendOpened ? false : true;
      if (legendOpened) {
        legend.classList.add("legend-mobile");
      } else {
        legend.classList.remove("legend-mobile");
      }
      if (burgerOpened) {
        burgerMenu.classList.remove("burgerOpened");
        burgerMenu.classList.add("burgerClosed");
        burgerOpened = false;
      }
    });
  }
  legendClose.addEventListener("click", () => {
    legendOpened = legendOpened ? false : true;
    if (!legendOpened) {
      legend.classList.remove("legend-mobile");
    }
  });
  directionsClose.addEventListener("click", () => {
    console.log("click");
    directionsOpened = directionsOpened ? false : true;
    if (!directionsOpened) {
      directions.classList.remove("directions-mobile");
    }
  });
  for (const element of directionOpen) {
    element.addEventListener("click", () => {
      directionsOpened = directionsOpened ? false : true;
      if (directionsOpened) {
        directions.classList.add("directions-mobile");
      } else {
        directions.classList.remove("directions-mobile");
      }
      if (burgerOpened) {
        burgerMenu.classList.remove("burgerOpened");
        burgerMenu.classList.add("burgerClosed");
        burgerOpened = false;
      }
    });
  }

  for (const element of showPathBtn) {
    element.addEventListener("click", () => {
      pathshown = pathshown ? false : true;
      if (!pathshown) {
        const paths = document.querySelectorAll(".pathSvg");
        for (const element of paths) {
          element.style.visibility = "hidden";
        }
        const grayicons = document.querySelectorAll(".pract");
        for (const element of grayicons) {
          element.style.visibility = "hidden";
        }
      } else {
        const paths = document.querySelectorAll(".pathSvg");
        for (const element of paths) {
          element.style.visibility = "visible";
        }
        const grayicons = document.querySelectorAll(".pract");
        for (const element of grayicons) {
          element.style.visibility = "visible";
        }
      }
    });
  }

  // playMenuBtn.addEventListener("click", () => {
  //   location.reload();
  // });

  function gererLegend(e) {
    for (const element of legendOpen) {
      element.disabled = e.matches;
    }
    if (e.matches === true) {
      legend.classList.remove("legend-mobile");
      legendClose.style.display = "none";
    } else {
      legendClose.style.display = "block";
      if (legendOpened === true) {
        legend.classList.add("legend-mobile");
      }
    }
  }

  function gererDirections(e) {
    for (const element of directionOpen) {
      element.disabled = e.matches;
    }
    if (e.matches) {
      directions.classList.remove("directions-mobile");
      directionsClose.style.display = "none";
      directions.classList.add("direcLg");
    } else {
      directions.classList.remove("direcLg");
      directionsClose.style.display = "block";
      if (directionsOpened === true) {
        directions.classList.add("directions-mobile");
      }
    }
  }
  gererLegend(mediaQuery910);
  gererDirections(mediaQuery1200);
  mediaQuery700.addEventListener("change", gererMenuMobile);
  mediaQuery910.addEventListener("change", gererLegend);
  mediaQuery1200.addEventListener("change", gererDirections);
}

function gererMenuMobile(e) {
  if (e.matches) {
    mobileMenu.style.display = "block";
  } else {
    mobileMenu.style.display = "none";
  }
}

function updatePlayInfo() {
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

function startNewMap() {
  plan.style.display = "grid";
  playScreen.style.display = "none";
  actsTable.style.display = "none";
}

function generateActTable(actData, i) {
  //resets all before adding

  let actNumber = i + 1;
  let actOrPart = "Partie";
  const wrapper = com.createHtmlElement("div", null, null, actsTable);

  if (!playData.playMetadata.actDenominationType) {
    actNumber = com.intToRoman(actNumber);
    actOrPart = "Acte";
  }
  const actTitle = com.createHtmlElement("h3", null, null, wrapper);
  let attributes = {
    attType: [],
    attValue: [],
  };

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
      console.log(scene);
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
      const scBtn = com.createHtmlElement(
        "button",
        attributes,
        `${scIndex + 1}`,
      );
      scBtn.addEventListener("click", (e) => {
        gererMenuMobile(mediaQuery700);
        tuto.style.display = "block";
        index_currentAct = parseInt(scBtn.dataset.actvalue);
        index_currentScene = parseInt(scBtn.dataset.scnvalue);
        index_currentPart = 0;
        currentPartType = "scn";
        startNewMap();
        importPlayData();
        loadMapPart(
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
      // transitions
      // if (scene.sceneTransitions.length > 0) {
      //   //parcours toutes les parties
      //   for (let index = 0; index < scene.sceneTransitions.length; index++) {
      //     const part = scene.sceneTransitions[index];
      //     for (let index = 0; index < part.actors.length; index++) {
      //       const actor = part.actors[index];
      //       actorsDataAll.push(actor);
      //       const parent = actor.parentId;
      //       //filtrer les acteurs hors-scène (sur toute le scène)
      //       switch (parent) {
      //         case "loge":
      //         case "coulisse":
      //         case "estradeCoulisse":
      //           break;

      //         default:
      //           actor.playi = index;
      //           actorsDataAll.push(actor);
      //           break;
      //       }
      //     }
      //   }
      // }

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

        const avecIndex = actorsData.map((item, index) => ({
          ...item,
          originalIndex: index,
        }));
        const cAD = com.sortActArrayAlph(avecIndex);

        console.log(cAD);

        //DETAILS HTML
        const details = com.createHtmlElement("details");
        let summaryContent = "";
        let nameArray = [];
        for (let index = 0; index < cAD.length; index++) {
          const element = cAD[index].actorName;
          nameArray.push(element);
        }
        nameArray = com.sortStringArrayAlphabet(nameArray);
        for (let index = 0; index < nameArray.length; index++) {
          const element = nameArray[index];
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
        const summary = com.createHtmlElement(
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
          const ul = com.createHtmlElement("dl", attributes, null, details);

          for (let index = 0; index < cAD.length; index++) {
            const element = cAD[index];
            const name = element.actorName;
            const color = element.color;
            const character = element.characterName;
            const costume = element.costumeIndex;
            const originalIndex = element.originalIndex;
            const playi = element.playi;
            const wrapper = com.createHtmlElement("li", null, null, ul);
            const li = com.createHtmlElement("dt", null, null, wrapper);
            const cls = `act${index}Name`;
            let indexes = {
              act: i,
              sce: scIndex,
              pt: 0,
              typ: "scn",
            };
            const namelink = createNameLinkOutOfDialog(
              name,
              cls,
              color,
              "act",
              playi,
              indexes,
            );
            li.appendChild(namelink);
            attributes = {
              attType: ["class"],
              attValue: ["material-symbols-rounded"],
            };
            if (character || costume) {
              const arr = com.createHtmlElement(
                "span",
                attributes,
                " trending_flat",
                li,
              );
            }
            if (character !== undefined) {
              const dd0 = com.createHtmlElement("dd", null, null, wrapper);
              const ico = com.createHtmlElement(
                "span",
                attributes,
                "theater_comedy ",
                dd0,
              );

              const charalink = createCharaLinkOutOfDialog(character, indexes);
              dd0.appendChild(charalink);
            }
            if (costume !== undefined) {
              const dd1 = com.createHtmlElement("dd", null, null, wrapper);
              const ico1 = com.createHtmlElement(
                "span",
                attributes,
                "apparel ",
                dd1,
              );
              const cost = createCostumeLinkOutOfDialog(costume, indexes);
              dd1.appendChild(cost);
            }
          }
        }
        sceneArray.push(details);
      } else {
        const details = com.createHtmlElement("details");
        attributes = {
          attType: ["role", "class"],
          attValue: ["button", "outline contrast"],
        };
        const summary = com.createHtmlElement(
          "summary",
          attributes,
          "Aucun·e comédien·ne dans cette scène",
          details,
        );
        sceneArray.push(details);
      }

      output_scenesArray.push(sceneArray);
    }
    if (output_scenesArray.length > 0) {
      com.createTable(headTitlesArray, output_scenesArray, wrapper);
    }
  } else {
    console.log("pas de données pour cet acte");
  }
}

function generateAllTables() {
  actsTable.innerHTML = "";
  console.log(playData);
  for (let index = 0; index < playData.acts.length; index++) {
    const element = playData.acts[index];
    generateActTable(element, index);
  }
}

function updateSceneSelectionDropdown() {
  let attributes = {
    attType: [],
    attValue: [],
  };
  sceneSelection_dropdown.innerHTML = "";
  let value = 0;
  let partName = "";
  let actOrPart = "Partie";
  if (!playData.playMetadata.actDenominationType) {
    actOrPart = "Acte";
  }
  //pour chaque acte
  for (let actIndex = 0; actIndex < playData.acts.length; actIndex++) {
    //créer optgroup Acte
    const act = playData.acts[actIndex];
    if (actIndex > 0) {
      com.createHtmlElement("hr", null, null, sceneSelection_dropdown);
    }
    let actNumber;
    if (playData.playMetadata.actDenominationType === false) {
      actNumber = com.intToRoman(actIndex + 1);
    } else {
      actNumber = actIndex + 1;
    }
    for (let sceneIndex = 0; sceneIndex < act.scenes.length; sceneIndex++) {
      const scene = act.scenes[sceneIndex];
      //créer optgroup scène dans chaque acte

      attributes = {
        attType: ["label"],
        attValue: [`${actOrPart} ${actNumber}, scène ${sceneIndex + 1}`],
      };
      const sceneOptgroup = com.createHtmlElement(
        "optgroup",
        attributes,
        null,
        sceneSelection_dropdown,
      );

      //pour chaque section
      for (let spartI = 0; spartI < scene.sceneParts.length; spartI++) {
        const section = scene.sceneParts[spartI];
        //ajouter une option
        partName = `section ${spartI + 1}`;
        //si l'option en cours correspond à la scène en cours, la présélectionner
        if (
          index_currentAct === actIndex &&
          index_currentScene === sceneIndex &&
          index_currentPart === spartI &&
          currentPartType === "scn"
        ) {
          attributes = {
            attType: [
              "selected",
              "data-act",
              "data-scene",
              "data-part",
              "data-type",
            ],
            attValue: ["true", actIndex, sceneIndex, spartI, "scn"],
          };
          partName = `${actOrPart} ${actNumber}, scène ${sceneIndex + 1} – section ${spartI + 1}`;
        } else {
          //dans tous les cas, ajouter les pointeurs vers cette section
          attributes = {
            attType: ["data-act", "data-scene", "data-part", "data-type"],
            attValue: [actIndex, sceneIndex, spartI, "scn"],
          };
        }
        const option = com.createHtmlElement(
          "option",
          attributes,
          partName,
          sceneOptgroup,
        );
      }
      // value++;
      //pour chaque transition
      for (let tpartI = 0; tpartI < scene.sceneTransitions.length; tpartI++) {
        const actNumber = com.intToRoman(actIndex + 1);
        const transition = scene.sceneTransitions[tpartI];
        partName = `Transition ${tpartI + 1}`;
        if (
          index_currentAct === actIndex &&
          index_currentScene === sceneIndex &&
          index_currentPart === tpartI &&
          currentPartType === "trs"
        ) {
          attributes = {
            attType: [
              "selected",
              "data-act",
              "data-scene",
              "data-part",
              "data-type",
            ],
            attValue: ["true", actIndex, sceneIndex, tpartI, "trs"],
          };
          partName = `${actOrPart} ${actNumber}, scène ${sceneIndex + 1} – transition ${tpartI + 1}`;
        } else {
          attributes = {
            attType: ["data-act", "data-scene", "data-part", "data-type"],
            attValue: [actIndex, sceneIndex, tpartI, "trs"],
          };
        }
        const option = com.createHtmlElement(
          "option",
          attributes,
          partName,
          sceneOptgroup,
        );
        value++;
      }
    }
  }
}

export function importPlayData() {
  toolBar.style.display = "block";
  //TARGETTED SET DEFAULT
  targetted_type = currentPartType;
  targetted_act = index_currentAct;
  targetted_scene = index_currentScene;
  targetted_section = index_currentPart;
}

function loadMapPart(aci, sci, spi, typ) {
  updateMenu();
  loadMap(aci, sci, spi, typ);
}

function handleUrl() {
  let meta;
  if (currentPartType === "scn") {
    meta =
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
        index_currentPart
      ].metaData;
  } else {
    meta =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions[index_currentPart].metaData;
  }
  let li = document.getElementById("urlLi");
  if (meta.textUrl !== "") {
    if (li === null) {
      let attributes = {
        attType: ["id"],
        attValue: ["urlLi"],
      };
      li = com.createHtmlElement("li", attributes, null, burgerUl);
    }
    li.innerHTML = `<a href="${meta.textUrl}" target="_blank" rel="noopener noreferrer">Accès au texte</a>`;
  } else {
    if (li !== null) {
      li.remove();
    }
  }
}

export function updateMenu() {
  handleUrl();
  updateSceneSelectionDropdown();
  checkSupBoundary();
  checkInfBoundary();
  mapPlayName.style.display = "block";

  //MAJ DES DONNNEES
  let date;
  let lastAuthor;
  if (currentPartType === "scn") {
    date =
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
        index_currentPart
      ].metaData.lastEditionDate;
    lastAuthor =
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
        index_currentPart
      ].metaData.lastAuthor;
  } else {
    date =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions[index_currentPart].metaData.lastEditionDate;
    lastAuthor =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions[index_currentPart].metaData.lastAuthor;
  }

  let boolIsDate = date instanceof Date;
  date = boolIsDate ? date : new Date(date);
  const readabledate = com.convertDateInFr(date, true);
  lastEdited.innerHTML = `<small>Dernière modification : <i>${readabledate}</i> par <i>${lastAuthor}</i></small>`;
}

function loadMap(aci, sci, spi, typ) {
  //actualiser les valeurs si elles sont données par autre chose que les index usuels
  index_currentAct = aci;
  index_currentScene = sci;
  index_currentPart = spi;
  currentPartType = typ;
  let indexes = {
    act: aci,
    sce: sci,
    pt: spi,
    typ: typ,
  };
  //charger les données de la partie demandée
  if (typ === "scn") {
    actorsPlaced = playData.acts[aci].scenes[sci].sceneParts[spi].actors;
    propsPlaced = playData.acts[aci].scenes[sci].sceneParts[spi].props;
    prefabsPlaced = playData.acts[aci].scenes[sci].sceneParts[spi].prefab;
  } else {
    actorsPlaced = playData.acts[aci].scenes[sci].sceneTransitions[spi].actors;
    propsPlaced = playData.acts[aci].scenes[sci].sceneTransitions[spi].props;
    prefabsPlaced = playData.acts[aci].scenes[sci].sceneTransitions[spi].prefab;
  }
  currently_selectedObject_type = "";
  //prefabs
  lgprp.innerHTML = "";
  if (prefabsPlaced.length > 0) {
    //pour chaque prefab enregistré
    for (let i = 0; i < prefabsPlaced.length; i++) {
      const pfb = prefabsPlaced[i];
      //récupérer données
      const left = pfb.xRemOrigin;
      const top = pfb.yRemOrigin;
      const angle = pfb.rotationAngle;
      const parent = document.querySelector(`.${pfb.parentId}`);
      const originalIndex = pfb.objectName;

      let placedPrefabElement;

      //passe en revue toutes les icones possibles

      for (let oi = 0; oi < com.prefabPseudoArray.length; oi++) {
        let id = `pfb${oi}-plan`;
        let icon = document.getElementById(id);
        //vérifie si elles sont déjà placées dans le DOM
        if (icon) {
          //assiocier si trouvée
          if (parseInt(icon.dataset.index) === originalIndex) {
            placedPrefabElement = icon;
            placedPrefabElement.remove();
          }
        }
      }
      //sinon
      //créer une nouvelle icône
      placedPrefabElement = cloneCreator(originalIndex, "pfb");
      //placer l'élément sur le plan

      parent.appendChild(placedPrefabElement);
      Object.assign(placedPrefabElement.style, {
        position: "absolute",
        zIndex: "97", // en priorité minimum
        transform: `translate(-50%, -50%) rotate(${angle}deg)`, // Centre le clone sur la pointe du curseur
        left: left,
        top: top,
        PointerEvents: "auto",
      });
      // gérer la rotation des éléments enfants du pfb
      let sub = placedPrefabElement.firstElementChild;
      const oppositeAngle = -angle;
      sub.style.transform = `rotate(${oppositeAngle}deg)`;
      //pour les pfb avec nombres
      let pfbIndex = parseInt(placedPrefabElement.dataset.index);
      if (pfbIndex >= 2 && pfbIndex <= 13) {
        placedPrefabElement.style.setProperty(
          `--s${pfbIndex}`,
          `${oppositeAngle}deg`,
        );
      }
      let type = "pfb";
      function objectFunSelect(e) {
        console.log("PFB INFO");
        startDialog("pfb", originalIndex, indexes);
      }
      placedPrefabElement.addEventListener("click", objectFunSelect);
    }
    function legPfb(prefabsPlaced) {
      const avecIndex = prefabsPlaced.map((item, index) => ({
        ...item,
        playi: index,
      }));
      const cAD = avecIndex;
      for (let index = 0; index < cAD.length; index++) {
        const element = cAD[index];
        const oi = element.objectName;
        // const name = com.capitalizeFirstLetter(prefabPseudoArray[oi]);
        const dt = com.createHtmlElement("dt", null, null, lgprp);
        const dd = com.createHtmlElement("dd", null, null, lgprp);
        const link = createPrefabLinkOutOfDialog(oi, indexes);
        dd.appendChild(link);
        const cont = com.createHtmlElement("div", null, null, dt);
        Object.assign(cont.style, {
          width: "40px",
          heigth: "40px",
          position: "relative",
          overflow: "hidden",
        });
        const pf = com.addPrefab(oi, cont);
        Object.assign(pf.style, {
          transformOrigin: "top left",
        });
        const observer = new ResizeObserver(() => {
          const ratioX = cont.clientWidth / pf.offsetWidth;
          const ratioY = cont.clientHeight / pf.offsetHeight;
          // On garde le plus petit ratio pour que tout rentre sans dépasser
          const scale = Math.min(ratioX, ratioY);
          pf.style.transform = `scale(${scale})`;
          console.log("resized");
        });
        observer.observe(cont);
        pf.addEventListener("click", () => {
          startDialog("pfb", oi, indexes);
        });
      }
    }
    legPfb(prefabsPlaced);
  }
  for (let i = 0; i < com.prefabPseudoArray.length; i++) {
    const pfbPlai = prefabsPlaced.find((element) => element.objectName === i);
    if (!pfbPlai) {
      let id = `pfb${i}-plan`;
      let icon = document.getElementById(id);
      if (icon) {
        icon.remove();
      }
    }
  }

  //props
  if (propsPlaced.length > 0) {
    //pour chaque prop dans les données de cette map
    for (let i = 0; i < propsPlaced.length; i++) {
      const prop = propsPlaced[i];
      //récupérer des données pour placer l'objet
      const left = prop.xRemOrigin;
      const top = prop.yRemOrigin;
      const angle = prop.rotationAngle;
      const parent = document.querySelector(`.${prop.parentId}`);
      const originalId = prop.objectContent;

      let placedPropIcon;

      for (let index = 0; index < propsArray.length; index++) {
        let id = `prp${index}-plan`;
        let icon = document.getElementById(id);
        if (icon) {
          icon.remove();
        }
      }

      placedPropIcon = cloneCreator(originalId, "prp");

      function legPrp(propsPlaced) {
        const avecIndex = propsPlaced.map((item, index) => ({
          ...item,
          playi: index,
        }));
        const cAD = com.sortActArrayAlph(avecIndex);
        for (let index = 0; index < cAD.length; index++) {
          const element = cAD[index];
          const oi = element.objectContent;
          const dt = com.createHtmlElement("dt", null, null, lgprp);
          const dd = com.createHtmlElement("dd", null, null, lgprp);
          const ico = com.addProp(oi, dt, propsArray);
          ico.style.fontSize = "1.9rem";
          ico.classList.add("prp-legend");
          ico.addEventListener("click", () => {
            startDialog("prp", oi, indexes);
          });
          const link = createPropLinkOutOfDialog(oi, indexes);
          dd.appendChild(link);
        }
      }
      legPrp(propsPlaced);

      parent.appendChild(placedPropIcon);
      Object.assign(placedPropIcon.style, {
        position: "absolute",
        zIndex: "98", // priorité entre pfb et act
        transform: `translate(-50%, -50%) rotate(${angle}deg)`, // Centre le clone sur la pointe du curseur
        left: left,
        top: top,
        PointerEvents: "auto",
      });
      let type = "prp";

      function objectFunSelect(e) {
        startDialog("prp", originalId, indexes);
      }
      placedPropIcon.addEventListener("click", objectFunSelect, true);
    }
  }
  for (let i = 0; i < propsArray.length; i++) {
    const propPlai = propsPlaced.find((element) => element.objectContent === i);
    if (!propPlai) {
      console.log(propPlai);
      console.log(i);

      let id = `prp${i}-plan`;
      let icon = document.getElementById(id);
      if (icon) {
        icon.remove();
        console.log("icon supprimée");
      }
    }
  }
  //Placement des actors
  lgAct.innerHTML = ""; //tout nettoyer
  if (actorsPlaced.length > 0) {
    //pour chaque icone dans les données de la map
    for (let i = 0; i < actorsPlaced.length; i++) {
      const actor = actorsPlaced[i];
      //récupérer des données pour placer l'objet
      const left = actor.xRemOrigin;
      const top = actor.yRemOrigin;
      const angle = actor.rotationAngle;
      const parent = document.querySelector(`.${actor.parentId}`);
      const internalid = actor.objectName;
      const originalId = actor.objectContent;
      //Obtenir l'icone acteur
      let placedActorIcon;
      //cherche correspondance parmi les icones possibles
      for (let index = 0; index < actorArray.length; index++) {
        const ac = actorArray[index];
        if (ac.deleteFlag === false) {
          let id = `act${index}-plan`;
          let icon = document.getElementById(id);

          //vérifie si elles sont déjà placées dans le DOM
          if (icon) {
            if (icon.dataset.internalid === internalid) {
              //si oui vérifier si elle correspond à la donnée de map
              //l'associer
              placedActorIcon = document.getElementById(id);
              placedActorIcon.remove();
            }
          }
        }
      }
      //si pas trouvé
      //sinon créer une icone exprès
      console.log("créer une icone car pas trouvé");

      placedActorIcon = com.addActorIcon(
        document.body,
        originalId,
        "plan",
        actorArray,
      );
      //placer event listener
      //Risque = si le parent est le même ???
      parent.appendChild(placedActorIcon);
      //mettre à jour les coordonnées de l'objet
      Object.assign(placedActorIcon.style, {
        position: "absolute",
        zIndex: "99", // S'assure que le clone passe au-dessus de tout
        transform: `translate(-50%, -50%) rotate(${angle}deg)`, // Centre le clone sur la pointe du curseur
        left: left,
        top: top,
        PointerEvents: "auto",
      });
      //met à jour l'élément enfant
      const invAngle = -angle;
      placedActorIcon.firstElementChild.firstElementChild.style.transform = `rotate(${invAngle}deg)`;
      let type = "act";

      function objectFunSelect(e) {
        startDialog("act", i, indexes);
      }
      placedActorIcon.addEventListener("click", objectFunSelect, true);
    }

    function legAct(actorsPlaced) {
      const avecIndex = actorsPlaced.map((item, index) => ({
        ...item,
        playi: index,
      }));
      const cAD = com.sortActArrayAlph(avecIndex);
      for (let index = 0; index < cAD.length; index++) {
        const element = cAD[index];
        const name = element.actorName;
        const color = element.color;
        const playi = element.playi;
        const oi = element.objectContent;
        const cls = `act${index}Name-legend`;
        const dSuf = "legend";

        const dt = com.createHtmlElement("dt", null, null, lgAct);
        const dd = com.createHtmlElement("dd", null, null, lgAct);
        const ico = com.addActorIcon(dt, oi, dSuf, actorArray);
        ico.classList.add("lgActIcon");
        dt.appendChild(ico);
        const link = createNameLinkOutOfDialog(
          name,
          cls,
          color,
          "act",
          playi,
          indexes,
        );
        ico.addEventListener("click", () => {
          startDialog("act", playi, indexes);
        });
        dd.appendChild(link);
      }
    }
    legAct(actorsPlaced);
  }
  //supprimer les acteurs non présents
  for (let i = 0; i < actorArray.length; i++) {
    const ac = actorArray[i];
    if (ac.deleteFlag === false) {
      //essaie de trouver l'entrée correspondante dans actorsplaced
      const actorPlai = actorsPlaced.find(
        (element) => element.objectContent === i,
      );
      //si pas de correspondance...
      if (!actorPlai) {
        //essaie de trouver l'icone sur la map
        let id = `act${i}-plan`;
        let icon = document.getElementById(id);
        if (icon) {
          //si trouvée, supprime-la
          icon.remove();
        }
      }
    }
  }

  function drawPath(actorsPlaced) {
    clearprevPath();
    function clearprevPath() {
      if (wincb0 !== undefined) {
        console.log(wincb0);
        wincb0();
      }
      if (wincb1 !== undefined) {
        wincb1();
      }
      if (wincb2 !== undefined) {
        wincb2();
      }
      if (wincb3 !== undefined) {
        wincb3();
      }
      if (wincb4 !== undefined) {
        wincb4();
      }
      if (wincb5 !== undefined) {
        wincb5();
      }
      if (wincb6 !== undefined) {
        wincb6();
      }
      if (wincb7 !== undefined) {
        wincb7();
      }
      if (wincb8 !== undefined) {
        wincb8();
      }
      if (wincb9 !== undefined) {
        wincb9();
      }
      if (wincb10 !== undefined) {
        wincb10();
      }
      if (wincb11 !== undefined) {
        wincb11();
      }
      if (wincb12 !== undefined) {
        wincb12();
      }
      if (wincb13 !== undefined) {
        wincb13();
      }
      if (wincb14 !== undefined) {
        wincb14();
      }
      if (wincb15 !== undefined) {
        wincb15();
      }
      const svgs = document.querySelectorAll(".pathSvg");
      for (const element of svgs) {
        element.remove();
      }

      if (pathicons.length > 0) {
        pathicons.forEach((element) => {
          element.remove();
        });
        pathicons = [];
      }
    }
    for (let index = 0; index < actorsPlaced.length; index++) {
      const actor = actorsPlaced[index];
      const oi = actor.objectContent;
      const left = actor.xRemOrigin;
      const top = actor.yRemOrigin;
      const angle = actor.rotationAngle;
      const parent = document.querySelector(`.${actor.parentId}`);
      const originalId = actor.objectContent;

      function prevMapIndexes(
        index_currentAct,
        index_currentScene,
        index_currentPart,
        currentPartType,
      ) {
        if (currentPartType === "scn") {
          if (index_currentPart === 0) {
            //nous sommes au min du tableau pt
            if (index_currentScene === 0) {
              // nous sommes au min du tableau sc
              if (index_currentAct === 0) {
                //nous sommes au min du tableau act
                let indexes = [];
                indexes.push(
                  index_currentAct,
                  index_currentScene,
                  index_currentPart,
                  currentPartType,
                );
                return indexes; //ENDPOINT
              } else {
                //peut continuer à descendre dans actes
                index_currentAct--;

                //check s'il y a des scènes dans l'acte précédent
                let scen = playData.acts[index_currentAct].scenes;
                //si oui,
                if (scen.length > 0) {
                  //prend la dernière scène de l'acte précédent
                  index_currentScene = scen.length - 1;
                  //vérifie si transition
                  let trans =
                    playData.acts[index_currentAct].scenes[index_currentScene]
                      .sceneTransitions;
                  if (trans.length > 0) {
                    //si oui, bascule en type transition
                    currentPartType = "trs";
                    //et donne l'index max;
                    index_currentPart = trans.length - 1;
                    let indexes = [];
                    indexes.push(
                      index_currentAct,
                      index_currentScene,
                      index_currentPart,
                      currentPartType,
                    );
                    console.log(indexes);
                    return indexes; //ENDPOINT
                  } else {
                    //sinon, trouve l'index max des scpts et affecte-la
                    let scpt =
                      playData.acts[index_currentAct].scenes[index_currentScene]
                        .sceneParts;
                    index_currentPart = scpt.length - 1;
                    let indexes = [];
                    indexes.push(
                      index_currentAct,
                      index_currentScene,
                      index_currentPart,
                      currentPartType,
                    );
                    console.log(indexes);
                    return indexes; //ENDPOINT
                  }
                } else if (index_currentAct > 0) {
                  //sinon vérifie que l'acte nouvellement affecté n'est pas le premier, et descend
                  index_currentAct--;
                } else {
                  //sinon stop
                  let indexes = [];
                  indexes.push(
                    index_currentAct,
                    index_currentScene,
                    index_currentPart,
                    currentPartType,
                  );
                  console.log(indexes);
                  return indexes; //ENDPOINT
                }
              }
            } else {
              //peut continuer à descendre dans scenes
              index_currentScene--;

              //vérifie s'il y a des transitions dans cette scene
              let trans =
                playData.acts[index_currentAct].scenes[index_currentScene]
                  .sceneTransitions;
              if (trans.length > 0) {
                //si oui, bascule en type transition
                currentPartType = "trs";
                //et donne l'index max;
                index_currentPart = trans.length - 1;
                let indexes = [];
                indexes.push(
                  index_currentAct,
                  index_currentScene,
                  index_currentPart,
                  currentPartType,
                );
                console.log(indexes);
                return indexes; //ENDPOINT
              } else {
                //sinon, trouve l'index max des scpts et affecte-la
                let scpt =
                  playData.acts[index_currentAct].scenes[index_currentScene]
                    .sceneParts;
                index_currentPart = scpt.length - 1;
                let indexes = [];
                indexes.push(
                  index_currentAct,
                  index_currentScene,
                  index_currentPart,
                  currentPartType,
                );
                console.log(indexes);
                return indexes; //ENDPOINT
              }
            }
          } else {
            //peut continuer à descendre dans parts
            index_currentPart--;
          }
        }
        if (currentPartType === "trs") {
          if (index_currentPart === 0) {
            //nous sommes au min du tableau transitions
            //il y a nécessairement une scn avant
            //donner type scn

            currentPartType = "scn";
            //affecter la valeur max de scn pt
            let scpt =
              playData.acts[index_currentAct].scenes[index_currentScene]
                .sceneParts;
            index_currentPart = scpt.length - 1;
          } else {
            //sinon descendre dans les transi
            index_currentPart--;
            checkBoundaries();
          }
        }
        let indexes = [];
        indexes.push(
          index_currentAct,
          index_currentScene,
          index_currentPart,
          currentPartType,
        );
        return indexes;
      }
      const prevIndexes = prevMapIndexes(
        index_currentAct,
        index_currentScene,
        index_currentPart,
        currentPartType,
      );
      //trouver prevActor data
      let prevActorsData;
      prevActorsData =
        prevIndexes[3] === "scn"
          ? playData.acts[prevIndexes[0]].scenes[prevIndexes[1]].sceneParts[
              prevIndexes[2]
            ].actors
          : playData.acts[prevIndexes[0]].scenes[prevIndexes[1]]
              .sceneTransitions[prevIndexes[2]].actors;
      const prevActor = prevActorsData.find(
        (element) => element.objectContent === oi,
      );

      //if trouvé, continuer

      if (prevActor !== undefined) {
        //copier l'icone actuelle avec une id distincte pour éviter mélange

        const actIcon = com.addActorIcon(document.body, oi, "path", actorArray);
        parent.appendChild(actIcon);
        Object.assign(actIcon.style, {
          position: "absolute",
          // display: "none",
          transform: `translate(-50%, -50%) rotate(${angle}deg)`, // Centre le clone sur la pointe du curseur
          left: left,
          top: top,
        });

        //copier l'icone précédente avec id distincte
        const prleft = prevActor.xRemOrigin;
        const prtop = prevActor.yRemOrigin;
        const prangle = prevActor.rotationAngle;
        const prparent = document.querySelector(`.${prevActor.parentId}`);
        const proi = prevActor.objectContent;

        const practIcon = com.addActorIcon(
          document.body,
          proi,
          "prpath",
          actorArray,
        );
        practIcon.classList.add("pract");
        prparent.appendChild(practIcon);
        Object.assign(practIcon.style, {
          position: "absolute",
          pointerEvents: "none",
          transform: `translate(-50%, -50%) rotate(${prangle}deg)`, // Centre le clone sur la pointe du curseur
          left: prleft,
          top: prtop,
        });

        const invAngle = -prangle;
        practIcon.firstElementChild.firstElementChild.style.transform = `rotate(${invAngle}deg)`;

        function createSvgPath(actor) {
          const color = actor.color;
          let el = [];
          const svgNS = "http://www.w3.org/2000/svg";
          const svg = document.createElementNS(svgNS, "svg");
          svg.classList.add("pathSvg", "calque-svg");
          svg.classList.add(color);

          const path = document.createElementNS(svgNS, "path");
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", "currentColor");
          path.setAttribute("stroke-width", "3");
          path.setAttribute("stroke-dasharray", "8 6");

          // const g2 = document.createElementNS(svgNS, "g");
          svg.appendChild(path);
          // svg.appendChild(g2);
          document.body.appendChild(svg);
          // el.push(path, g2);
          return path;
        }

        const path = createSvgPath(actor);

        function tracePath(el1, el2, path, type = "courbe") {
          // 1. Récupérer les coordonnées globales (relatives au viewport)
          const rect1 = el1.getBoundingClientRect();
          const rect2 = el2.getBoundingClientRect();

          // Calcul du centre de chaque élément
          const x1 = rect1.left + rect1.width / 2;
          const y1 = rect1.top + rect1.height / 2;
          const x2 = rect2.left + rect2.width / 2;
          const y2 = rect2.top + rect2.height / 2;

          // 2. Construire le chemin SVG (d)
          let d = "";
          if (type === "ligne") {
            // Ligne droite simple
            d = `M ${x1} ${y1} L ${x2} ${y2}`;
          } else {
            // Courbe de Bézier cubique (plus esthétique pour relier des blocs)
            const deltaX = Math.abs(x2 - x1) * 0.5;
            d = `M ${x1} ${y1} C ${x1 + deltaX} ${y1}, ${x2 - deltaX} ${y2}, ${x2} ${y2}`;
          }

          path.setAttribute("d", d);
        }

        tracePath(practIcon, actIcon, path, "courbe");

        function listenerF(e) {
          tracePath(practIcon, actIcon, path, "courbe");
        }

        //ajouter listeners pour chaque courbe
        window.addEventListener("resize", listenerF);
        window.addEventListener("scroll", listenerF, true);

        switch (index) {
          case 0:
            wincb0 = function cb0() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
              console.log("retiré");
            };
            break;
          case 1:
            wincb1 = function cb1() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
              console.log("retiré");
            };
            break;
          case 2:
            wincb2 = function cb2() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
              console.log("retiré");
            };
            break;
          case 3:
            wincb3 = function cb3() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
              console.log("retiré");
            };
            break;
          case 4:
            wincb4 = function cb4() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 5:
            wincb5 = function cb5() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 6:
            wincb6 = function cb6() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 7:
            wincb7 = function cb7() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 8:
            wincb8 = function cb8() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 9:
            wincb9 = function cb9() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 10:
            wincb10 = function cb10() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 11:
            wincb11 = function cb11() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 12:
            wincb12 = function cb12() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 13:
            wincb13 = function cb13() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 14:
            wincb14 = function cb14() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;
          case 15:
            wincb15 = function cb15() {
              window.removeEventListener("scroll", listenerF, true);
              window.removeEventListener("resize", listenerF);
            };
            break;

          default:
            break;
        }

        practIcon.style.opacity = "0.2";
        actIcon.style.visibility = "hidden";
        pathicons.push(practIcon, actIcon);
      }
    }
  }

  drawPath(actorsPlaced);

  //TESTER ET DEBUG

  actions.innerHTML = "";
  fillDirections();
}

function checkBoundaries() {
  checkInfBoundary();
  checkSupBoundary();
}
function checkSupBoundary() {
  // updateMenu();

  let maxAc = playData.acts.length;
  maxAc = maxAc > 0 ? maxAc - 1 : maxAc;

  while (playData.acts[maxAc].scenes.length === 0) {
    maxAc--;
  }

  let maxSc = playData.acts[index_currentAct].scenes.length;
  maxSc = maxSc > 0 ? maxSc - 1 : maxSc;

  let maxPt =
    currentPartType === "scn"
      ? playData.acts[index_currentAct].scenes[index_currentScene].sceneParts
          .length
      : playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions.length;

  maxPt = maxPt > 0 ? maxPt - 1 : maxPt;

  if (
    index_currentAct === maxAc &&
    index_currentScene === maxSc &&
    index_currentPart === maxPt &&
    currentPartType === "trs"
  ) {
    nextScn.disabled = true;
    return;
  }

  if (index_currentScene === maxSc && index_currentPart === maxPt) {
    if (currentPartType === "scn") {
      //vérifie qu'il y a des transitions
      let maxTs =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions.length;
      if (maxTs === 0 || maxTs === undefined) {
        //vérifie que les actes suivants contiennent quelque chose
        let isFilled = false;
        for (
          let index = index_currentAct + 1;
          index < playData.acts.length;
          index++
        ) {
          console.log(index_currentAct);
          const element = playData.acts[index];
          console.log(element);

          console.log(playData.acts.length);

          console.log(index);
          console.log(isFilled);
          console.log(element.length);
          if (element.scenes.length > 0) {
            isFilled = true;
          }
        }
        if (!isFilled) {
          //sinon désactive le btn
          nextScn.disabled = true;
        } else {
          nextScn.disabled = false;
        }
      } else {
        nextScn.disabled = false;
      }
    } else {
      //si on était déjà en TS, disable
      nextScn.disabled = true;
    }
  } else {
    nextScn.disabled = false;
  }
}
function nextMap() {
  if (currentPartType === "scn") {
    console.log("passé par ptscn");

    let maxPt =
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts
        .length - 1;
    let maxtrs =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions.length;
    //si j'atteins le max des parts
    if (index_currentPart === maxPt) {
      //je vérifie qu'il y a des transi
      if (maxtrs > 0) {
        //si oui
        currentPartType = "trs";
        //je reset le compteur
        index_currentPart = 0;
        //et je m'arrête
        checkBoundaries();

        return;
      } else {
        //sinon, je vérifie qu'il y a une scène suivante
        let maxsc = playData.acts[index_currentAct].scenes.length - 1;
        if (index_currentScene !== maxsc) {
          //s'il y en a une, je mets à jour les index
          index_currentScene++;
          index_currentPart = 0;
          checkBoundaries();
          return;
        } else {
          //je vérifie qu'il y a un acte suivant
          let maxAc = playData.acts.length - 1;
          let fs = 0;
          while (playData.acts[maxAc].scenes.length === 0) {
            maxAc--;
            if (fs > 30) {
              maxAc = 0;
              break;
            } else {
              fs++;
            }
          }
          if (index_currentAct !== maxAc) {
            //si oui, je mets à jour les index
            index_currentAct++;
            index_currentScene = 0;
            index_currentPart = 0;
            checkBoundaries();
            return;
          }
        }
      }
    } else {
      //sinon, j'incrémente
      index_currentPart++;
      console.log("cur++");
      checkBoundaries();
      console.log(index_currentPart);
    }
  }

  if (currentPartType === "trs") {
    let maxTs =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions.length - 1;
    //je vérifie que j'ai atteins le max des transitions
    if (index_currentPart === maxTs) {
      //si oui, je vérifie qu'il y a une scène après
      let maxsc = playData.acts[index_currentAct].scenes.length - 1;
      if (index_currentScene !== maxsc) {
        //si oui, je passe à la scène suivante et je rebascule en scn
        index_currentScene++;
        index_currentPart = 0;
        currentPartType = "scn";
        checkBoundaries();
        return;
      } else {
        //sinon, je vérifie qu'il y a un acte suivant
        let maxAc = playData.acts.length - 1;
        let fs = 0;
        while (playData.acts[maxAc].scenes.length === 0) {
          maxAc--;
          if (fs > 30) {
            maxAc = 0;
            break;
          } else {
            fs++;
          }
        }
        if (index_currentAct !== maxAc) {
          //si oui, je mets à jour les index
          index_currentAct++;
          index_currentScene = 0;
          index_currentPart = 0;
          currentPartType = "scn";
          checkBoundaries();
          return;
        }
      }
    } else {
      //si non, je continue à monter
      index_currentPart++;
      console.log("cur++");
      checkBoundaries();
      console.log(index_currentPart);
    }
  }
}
function checkInfBoundary() {
  if (
    index_currentAct === 0 &&
    index_currentScene === 0 &&
    index_currentPart === 0 &&
    currentPartType === "scn"
  ) {
    prevScn.disabled = true;
  } else {
    prevScn.disabled = false;
  }
}
function prevMap() {
  if (currentPartType === "scn") {
    console.log("passé par ptscn");

    if (index_currentPart === 0) {
      //nous sommes au min du tableau pt
      if (index_currentScene === 0) {
        // nous sommes au min du tableau sc
        if (index_currentAct === 0) {
          //nous sommes au min du tableau act
          return; //ENDPOINT
        } else {
          //peut continuer à descendre dans actes
          index_currentAct--;
          checkBoundaries();
          //check s'il y a des scènes dans l'acte précédent
          let scen = playData.acts[index_currentAct].scenes;
          //si oui,
          if (scen.length > 0) {
            //prend la dernière scène de l'acte précédent
            index_currentScene = scen.length - 1;
            //vérifie si transition
            let trans =
              playData.acts[index_currentAct].scenes[index_currentScene]
                .sceneTransitions;
            if (trans.length > 0) {
              //si oui, bascule en type transition
              currentPartType = "trs";
              //et donne l'index max;
              index_currentPart = trans.length - 1;
              console.log("est passé par trans length");
            } else {
              //sinon, trouve l'index max des scpts et affecte-la
              let scpt =
                playData.acts[index_currentAct].scenes[index_currentScene]
                  .sceneParts;
              index_currentPart = scpt.length - 1;
              console.log("est passé par scn length");
            }
          } else if (index_currentAct > 0) {
            //sinon vérifie que l'acte nouvellement affecté n'est pas le premier, et descend
            index_currentAct--;
            checkBoundaries();
          } else {
            //sinon stop
            return; //ENDPOINT
          }
        }
      } else {
        //peut continuer à descendre dans scenes
        index_currentScene--;
        checkBoundaries();
        //vérifie s'il y a des transitions dans cette scene
        let trans =
          playData.acts[index_currentAct].scenes[index_currentScene]
            .sceneTransitions;
        console.log("trans");
        console.log(trans.length);

        if (trans.length > 0) {
          console.log("check 2");
          //si oui, bascule en type transition
          currentPartType = "trs";
          //et donne l'index max;
          index_currentPart = trans.length - 1;
          checkBoundaries();
          return;
        } else {
          //sinon, trouve l'index max des scpts et affecte-la
          let scpt =
            playData.acts[index_currentAct].scenes[index_currentScene]
              .sceneParts;
          index_currentPart = scpt.length - 1;
          checkBoundaries();
          return;
        }
      }
    } else {
      //peut continuer à descendre dans parts
      index_currentPart--;
      checkBoundaries();
      return;
    }
  }
  if (currentPartType === "trs") {
    console.log("passé par ptscn");

    if (index_currentPart === 0) {
      //nous sommes au min du tableau transitions
      //il y a nécessairement une scn avant
      //donner type scn
      console.log("index = 0");

      currentPartType = "scn";
      //affecter la valeur max de scn pt
      let scpt =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts;
      index_currentPart = scpt.length - 1;
    } else {
      //sinon descendre dans les transi
      index_currentPart--;
      checkBoundaries();
    }
  }
}

//MODAL
export function startDialog(prefix, istring, indexes) {
  const int = parseInt(istring);
  compose_indexedModalContent(prefix, int, indexes);
  openDialog();
}
function addToHistory() {
  history.prefixes.push(previousPrefix);
  history.indexes.push(previousI);
  history.ptIndexes.push(previousIndexes);
  console.log(history);
}
function changeModalContent(prefix, i, indexes) {
  addToHistory();
  compose_indexedModalContent(prefix, i, indexes);
}
function openDialog() {
  dialogSelectors.dialogHtml.showModal();
}
function prevDialog() {
  const lastPrefix = history.prefixes.pop();
  const lastIndex = history.indexes.pop();
  const lastptIndexes = history.ptIndexes.pop();
  compose_indexedModalContent(lastPrefix, lastIndex, lastptIndexes);
}
function closeDialog() {
  history.prefixes = [];
  history.indexes = [];
  history.ptIndexes = [];
  dialogSelectors.dialogHtml.close();
}
function createNameLink(name, cls, color) {
  const attributes = {
    attType: ["class", "title", "aria-label"],
    attValue: [
      `${cls} ${link_class} ${color}`,
      "cliquer pour obtenir plus d'informations",
      "cliquer pour obtenir plus d'informations",
    ],
  };
  const el = com.createHtmlElement("a", attributes, name);
  return el;
}
function createCostLink(i) {
  if (i !== undefined) {
    const attributes = {
      attType: ["class", "title", "aria-label"],
      attValue: [
        link_class,
        "cliquer pour obtenir plus d'informations",
        "cliquer pour obtenir plus d'informations",
      ],
    };
    const name = costumesArray[i].objectName;
    const el = com.createHtmlElement("a", attributes, name);
    return el;
  }
  return;
}
function createPropLink(i) {
  if (i !== undefined) {
    const attributes = {
      attType: ["class", "title", "aria-label"],
      attValue: [
        link_class,
        "cliquer pour obtenir plus d'informations",
        "cliquer pour obtenir plus d'informations",
      ],
    };
    const name = propsArray[i].objectName;
    const el = com.createHtmlElement("a", attributes, name);
    return el;
  }
  return;
}
function createPfbLink(i) {
  if (i !== undefined) {
    const attributes = {
      attType: ["class", "title", "aria-label"],
      attValue: [
        link_class,
        "cliquer pour obtenir plus d'informations",
        "cliquer pour obtenir plus d'informations",
      ],
    };
    const name = com.prefab_lookupTable(i, false);
    const el = com.createHtmlElement("a", attributes, name);
    return el;
  }
  return;
}
function createCharaLink(i) {
  if (i !== undefined && i !== null && !Number.isNaN(i)) {
    if (i !== "") {
      const attributes = {
        attType: ["class", "title", "aria-label"],
        attValue: [
          link_class,
          "cliquer pour obtenir plus d'informations",
          "cliquer pour obtenir plus d'informations",
        ],
      };
      const name = characterArray[i].characterName;
      const el = com.createHtmlElement("a", attributes, name);
      return el;
    } else {
      const name = "Aucun";
      const el = com.createHtmlElement("span", null, name);
      return el;
    }
  } else {
    const name = "Aucun";
    const el = com.createHtmlElement("span", null, name);
    return el;
  }
}
export function createNameLinkOutOfDialog(
  name,
  cls,
  color,
  prefix,
  istring,
  indexes,
) {
  const attributes = {
    attType: ["class", "title", "aria-label"],
    attValue: [
      `${cls} ${link_class} ${color}`,
      "cliquer pour obtenir plus d'informations",
      "cliquer pour obtenir plus d'informations",
    ],
  };
  const el = com.createHtmlElement("a", attributes, name);

  el.addEventListener("click", () => {
    startDialog(prefix, istring, indexes);
  });
  return el;
}
export function createCharaLinkOutOfDialog(i, indexes) {
  const attributes = {
    attType: ["class", "title", "aria-label", "data-index"],
    attValue: [
      `${link_class}`,
      "cliquer pour obtenir plus d'informations",
      "cliquer pour obtenir plus d'informations",
      i,
    ],
  };
  if (i !== "" && i !== null && i !== undefined) {
    const characterName = characterArray[i].characterName;
    const el = com.createHtmlElement("a", attributes, characterName);
    el.addEventListener("click", () => {
      const prefix = "chr";
      startDialog(prefix, i, indexes);
    });
    return el;
  } else {
    const name = "Personne";
    const el = com.createHtmlElement("span", null, name);
    return el;
  }
}
export function createPropLinkOutOfDialog(i, indexes) {
  const attributes = {
    attType: ["class", "title", "aria-label", "data-index"],
    attValue: [
      `${link_class}`,
      "cliquer pour obtenir plus d'informations",
      "cliquer pour obtenir plus d'informations",
      i,
    ],
  };
  const propName = propsArray[i].objectName;
  const el = com.createHtmlElement("a", attributes, propName);
  el.addEventListener("click", () => {
    const prefix = "prp";
    startDialog(prefix, i, indexes);
  });
  return el;
}
export function createPrefabLinkOutOfDialog(i, indexes) {
  const attributes = {
    attType: ["class", "title", "aria-label", "data-index"],
    attValue: [
      `${link_class}`,
      "cliquer pour obtenir plus d'informations",
      "cliquer pour obtenir plus d'informations",
      i,
    ],
  };
  const prefabName = prefabPseudoArray[i];
  const el = com.createHtmlElement("a", attributes, prefabName);
  el.addEventListener("click", () => {
    const prefix = "pfb";
    startDialog(prefix, i, indexes);
  });
  return el;
}
export function createCostumeLinkOutOfDialog(i, indexes) {
  const attributes = {
    attType: ["class", "title", "aria-label", "data-index"],
    attValue: [
      `${link_class}`,
      "cliquer pour obtenir plus d'informations",
      "cliquer pour obtenir plus d'informations",
      i,
    ],
  };
  const costumeName = costumesArray[i].objectName;
  const el = com.createHtmlElement("a", attributes, costumeName);
  el.addEventListener("click", () => {
    const prefix = "cst";
    startDialog(prefix, i, indexes);
  });
  return el;
}
function addLink_actor_inModal(target, i, playi, indexes) {
  const cls = `act${i}Name`;
  const name = actorArray[i].actorName;
  const color = actorArray[i].color;
  const link = createNameLink(name, cls, color);
  link.addEventListener("click", () => {
    changeModalContent("act", playi, indexes);
  });
  if (target) {
    target.appendChild(link);
    return link;
  } else {
    return link;
  }
}
function addLink_chara_inModal(i, indexes) {
  const link = createCharaLink(i);
  link.addEventListener("click", () => {
    console.log("clic sur lien nom");
    changeModalContent("chr", i, indexes);
  });
  return link;
}
function addLink_cost_inModal(i, indexes) {
  const link = createCostLink(i);
  link.addEventListener("click", () => {
    console.log("clic sur lien nom");
    changeModalContent("cst", i, indexes);
  });
  return link;
}
function addLink_pfb_inModal(i, indexes) {
  const link = createPfbLink(i);
  console.log(i);
  i = nameToIndex.indexOf(i);
  link.addEventListener("click", () => {
    console.log("clic sur lien nom");
    changeModalContent("pfb", i, indexes);
  });
  return link;
}
function addLink_prp_inModal(i, playi, indexes) {
  const link = createPropLink(i);
  console.log(i);
  link.addEventListener("click", () => {
    console.log("clic sur lien nom");
    changeModalContent("prp", i, indexes);
  });
  return link;
}

function prevMapIndexes(
  index_currentAct,
  index_currentScene,
  index_currentPart,
  currentPartType,
) {
  if (currentPartType === "scn") {
    if (index_currentPart === 0) {
      //nous sommes au min du tableau pt
      if (index_currentScene === 0) {
        // nous sommes au min du tableau sc
        if (index_currentAct === 0) {
          //nous sommes au min du tableau act
          let indexes = [];
          indexes.push(
            index_currentAct,
            index_currentScene,
            index_currentPart,
            currentPartType,
          );
          return indexes; //ENDPOINT
        } else {
          //peut continuer à descendre dans actes
          index_currentAct--;

          //check s'il y a des scènes dans l'acte précédent
          let scen = playData.acts[index_currentAct].scenes;
          //si oui,
          if (scen.length > 0) {
            //prend la dernière scène de l'acte précédent
            index_currentScene = scen.length - 1;
            //vérifie si transition
            let trans =
              playData.acts[index_currentAct].scenes[index_currentScene]
                .sceneTransitions;
            if (trans.length > 0) {
              //si oui, bascule en type transition
              currentPartType = "trs";
              //et donne l'index max;
              index_currentPart = trans.length - 1;
              let indexes = [];
              indexes.push(
                index_currentAct,
                index_currentScene,
                index_currentPart,
                currentPartType,
              );
              console.log(indexes);
              return indexes; //ENDPOINT
            } else {
              //sinon, trouve l'index max des scpts et affecte-la
              let scpt =
                playData.acts[index_currentAct].scenes[index_currentScene]
                  .sceneParts;
              index_currentPart = scpt.length - 1;
              let indexes = [];
              indexes.push(
                index_currentAct,
                index_currentScene,
                index_currentPart,
                currentPartType,
              );
              console.log(indexes);
              return indexes; //ENDPOINT
            }
          } else if (index_currentAct > 0) {
            //sinon vérifie que l'acte nouvellement affecté n'est pas le premier, et descend
            index_currentAct--;
          } else {
            //sinon stop
            let indexes = [];
            indexes.push(
              index_currentAct,
              index_currentScene,
              index_currentPart,
              currentPartType,
            );
            console.log(indexes);
            return indexes; //ENDPOINT
          }
        }
      } else {
        //peut continuer à descendre dans scenes
        index_currentScene--;

        //vérifie s'il y a des transitions dans cette scene
        let trans =
          playData.acts[index_currentAct].scenes[index_currentScene]
            .sceneTransitions;
        if (trans.length > 0) {
          //si oui, bascule en type transition
          currentPartType = "trs";
          //et donne l'index max;
          index_currentPart = trans.length - 1;
          let indexes = [];
          indexes.push(
            index_currentAct,
            index_currentScene,
            index_currentPart,
            currentPartType,
          );
          console.log(indexes);
          return indexes; //ENDPOINT
        } else {
          //sinon, trouve l'index max des scpts et affecte-la
          let scpt =
            playData.acts[index_currentAct].scenes[index_currentScene]
              .sceneParts;
          index_currentPart = scpt.length - 1;
          let indexes = [];
          indexes.push(
            index_currentAct,
            index_currentScene,
            index_currentPart,
            currentPartType,
          );
          console.log(indexes);
          return indexes; //ENDPOINT
        }
      }
    } else {
      //peut continuer à descendre dans parts
      index_currentPart--;
    }
  }
  if (currentPartType === "trs") {
    if (index_currentPart === 0) {
      //nous sommes au min du tableau transitions
      //il y a nécessairement une scn avant
      //donner type scn

      currentPartType = "scn";
      //affecter la valeur max de scn pt
      let scpt =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts;
      index_currentPart = scpt.length - 1;
    } else {
      //sinon descendre dans les transi
      index_currentPart--;
      checkBoundaries();
    }
  }
  let indexes = [];
  indexes.push(
    index_currentAct,
    index_currentScene,
    index_currentPart,
    currentPartType,
  );
  return indexes;
}

function iconLoc(parent) {
  let ddLocal;
  let attributes = {
    attType: ["class"],
    attValue: ["material-symbols-rounded"],
  };
  switch (parent) {
    case "escaliersJardin":
    case "jardin":
    case "centre":
    case "courLointain":
    case "centreLointain":
    case "jardinLointain":
    case "cour":
    case "jardinFace":
    case "centreFace":
    case "courFace":
      ddLocal = com.createHtmlElement(
        "span",
        null,
        `<svg class="icon-plan"><use href=#${parent}></use></svg>`,
      );
      break;
    case "public":
      ddLocal = com.createHtmlElement("span", attributes, `group_eye`);
      break;
    case "coulisse":
    case "estradeCoulisse":
      ddLocal = com.createHtmlElement("span", attributes, `shades`);
      break;
    case "entree":
      ddLocal = com.createHtmlElement("span", attributes, "door_sliding");
      break;
    case "loge":
      ddLocal = com.createHtmlElement("span", attributes, `self_care`);
      break;
    case "bancPublicAvantCentre":
    case "bancPublicArriereCentre":
    case "gradinsCentre":
    case "bancPublicAvantCour":
    case "bancPublicArriereCour":
    case "gradinsCour":
      ddLocal = com.createHtmlElement(
        "span",
        attributes,
        `airline_seat_legroom_extra`,
      );
      break;

    default:
      ddLocal = com.createHtmlElement("span", null, null);
      break;
  }
  return ddLocal;
}

function compose_indexedModalContent(prefix, playi, indexes) {
  let attributes = {
    attType: [],
    attValue: [],
  };
  //indexes de la partie demandée
  const { act, sce, pt, typ } = indexes;
  previousPrefix = prefix;
  previousI = playi;
  previousIndexes = indexes;
  const header = document.createDocumentFragment();
  const main = document.createDocumentFragment();
  //fonction dont le but est de retourner les index de la map précédente

  function prevMapIndexes(
    index_currentAct,
    index_currentScene,
    index_currentPart,
    currentPartType,
  ) {
    if (currentPartType === "scn") {
      if (index_currentPart === 0) {
        //nous sommes au min du tableau pt
        if (index_currentScene === 0) {
          // nous sommes au min du tableau sc
          if (index_currentAct === 0) {
            //nous sommes au min du tableau act
            let indexes = [];
            indexes.push(
              index_currentAct,
              index_currentScene,
              index_currentPart,
              currentPartType,
            );
            return indexes; //ENDPOINT
          } else {
            //peut continuer à descendre dans actes
            index_currentAct--;

            //check s'il y a des scènes dans l'acte précédent
            let scen = playData.acts[index_currentAct].scenes;
            //si oui,
            if (scen.length > 0) {
              //prend la dernière scène de l'acte précédent
              index_currentScene = scen.length - 1;
              //vérifie si transition
              let trans =
                playData.acts[index_currentAct].scenes[index_currentScene]
                  .sceneTransitions;
              if (trans.length > 0) {
                //si oui, bascule en type transition
                currentPartType = "trs";
                //et donne l'index max;
                index_currentPart = trans.length - 1;
                let indexes = [];
                indexes.push(
                  index_currentAct,
                  index_currentScene,
                  index_currentPart,
                  currentPartType,
                );
                console.log(indexes);
                return indexes; //ENDPOINT
              } else {
                //sinon, trouve l'index max des scpts et affecte-la
                let scpt =
                  playData.acts[index_currentAct].scenes[index_currentScene]
                    .sceneParts;
                index_currentPart = scpt.length - 1;
                let indexes = [];
                indexes.push(
                  index_currentAct,
                  index_currentScene,
                  index_currentPart,
                  currentPartType,
                );
                console.log(indexes);
                return indexes; //ENDPOINT
              }
            } else if (index_currentAct > 0) {
              //sinon vérifie que l'acte nouvellement affecté n'est pas le premier, et descend
              index_currentAct--;
            } else {
              //sinon stop
              let indexes = [];
              indexes.push(
                index_currentAct,
                index_currentScene,
                index_currentPart,
                currentPartType,
              );
              console.log(indexes);
              return indexes; //ENDPOINT
            }
          }
        } else {
          //peut continuer à descendre dans scenes
          index_currentScene--;

          //vérifie s'il y a des transitions dans cette scene
          let trans =
            playData.acts[index_currentAct].scenes[index_currentScene]
              .sceneTransitions;
          if (trans.length > 0) {
            //si oui, bascule en type transition
            currentPartType = "trs";
            //et donne l'index max;
            index_currentPart = trans.length - 1;
            let indexes = [];
            indexes.push(
              index_currentAct,
              index_currentScene,
              index_currentPart,
              currentPartType,
            );
            console.log(indexes);
            return indexes; //ENDPOINT
          } else {
            //sinon, trouve l'index max des scpts et affecte-la
            let scpt =
              playData.acts[index_currentAct].scenes[index_currentScene]
                .sceneParts;
            index_currentPart = scpt.length - 1;
            let indexes = [];
            indexes.push(
              index_currentAct,
              index_currentScene,
              index_currentPart,
              currentPartType,
            );
            console.log(indexes);
            return indexes; //ENDPOINT
          }
        }
      } else {
        //peut continuer à descendre dans parts
        index_currentPart--;
      }
    }
    if (currentPartType === "trs") {
      if (index_currentPart === 0) {
        //nous sommes au min du tableau transitions
        //il y a nécessairement une scn avant
        //donner type scn

        currentPartType = "scn";
        //affecter la valeur max de scn pt
        let scpt =
          playData.acts[index_currentAct].scenes[index_currentScene].sceneParts;
        index_currentPart = scpt.length - 1;
      } else {
        //sinon descendre dans les transi
        index_currentPart--;
        checkBoundaries();
      }
    }
    let indexes = [];
    indexes.push(
      index_currentAct,
      index_currentScene,
      index_currentPart,
      currentPartType,
    );
    return indexes;
  }

  function nextMapIndexes(
    index_currentAct,
    index_currentScene,
    index_currentPart,
    currentPartType,
  ) {
    if (currentPartType === "scn") {
      console.log("passé par ptscn");
      let maxPt =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts
          .length - 1;
      let maxtrs =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions.length;
      //si j'atteins le max des parts
      if (index_currentPart === maxPt) {
        //je vérifie qu'il y a des transi
        if (maxtrs > 0) {
          //si oui
          currentPartType = "trs";
          //je reset le compteur
          index_currentPart = 0;
          //et je m'arrête

          let indexes = [];
          indexes.push(
            index_currentAct,
            index_currentScene,
            index_currentPart,
            currentPartType,
          );
          console.log(indexes);
          return indexes;
        } else {
          //sinon, je vérifie qu'il y a une scène suivante
          let maxsc = playData.acts[index_currentAct].scenes.length - 1;
          if (index_currentScene !== maxsc) {
            //s'il y en a une, je mets à jour les index
            index_currentScene++;
            index_currentPart = 0;
            let indexes = [];
            indexes.push(
              index_currentAct,
              index_currentScene,
              index_currentPart,
              currentPartType,
            );
            console.log(indexes);
            return indexes;
          } else {
            //je vérifie qu'il y a un acte suivant
            let maxAc = playData.acts.length - 1;
            let fs = 0;
            while (playData.acts[maxAc].scenes.length === 0) {
              maxAc--;
              if (fs > 30) {
                maxAc = 0;
                break;
              } else {
                fs++;
              }
            }
            if (index_currentAct !== maxAc) {
              //si oui, je mets à jour les index
              index_currentAct++;
              index_currentScene = 0;
              index_currentPart = 0;
              let indexes = [];
              indexes.push(
                index_currentAct,
                index_currentScene,
                index_currentPart,
                currentPartType,
              );
              console.log(indexes);
              return indexes;
            }
          }
        }
      } else {
        //sinon, j'incrémente
        index_currentPart++;
        console.log("cur++");

        console.log(index_currentPart);
      }
    }
    if (currentPartType === "trs") {
      console.log("passé par trs");
      let maxTs =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions.length - 1;
      //je vérifie que j'ai atteins le max des transitions
      if (index_currentPart === maxTs) {
        //si oui, je vérifie qu'il y a une scène après
        let maxsc = playData.acts[index_currentAct].scenes.length - 1;
        if (index_currentScene !== maxsc) {
          //si oui, je passe à la scène suivante et je rebascule en scn
          index_currentScene++;
          index_currentPart = 0;
          currentPartType = "scn";
          let indexes = [];
          indexes.push(
            index_currentAct,
            index_currentScene,
            index_currentPart,
            currentPartType,
          );
          console.log(indexes);
          return indexes;
        } else {
          //sinon, je vérifie qu'il y a un acte suivant
          let maxAc = playData.acts.length - 1;

          let fs = 0;
          while (playData.acts[maxAc].scenes.length === 0) {
            maxAc--;
            if (fs > 30) {
              maxAc = 0;
              break;
            } else {
              fs++;
            }
          }
          if (index_currentAct !== maxAc) {
            //si oui, je mets à jour les index
            index_currentAct++;
            index_currentScene = 0;
            index_currentPart = 0;
            currentPartType = "scn";

            let indexes = [];
            indexes.push(
              index_currentAct,
              index_currentScene,
              index_currentPart,
              currentPartType,
            );
            console.log(indexes);
            return indexes;
          }
        }
      } else {
        //si non, je continue à monter
        index_currentPart++;
        console.log("cur++");
        console.log(index_currentPart);
      }
    }
    let indexes = [];
    indexes.push(
      index_currentAct,
      index_currentScene,
      index_currentPart,
      currentPartType,
    );
    console.log(indexes);
    return indexes;
  }
  // fonction qui renvoie une icône liée à la localisation
  function iconLoc(parent) {
    let ddLocal;
    attributes = {
      attType: ["class"],
      attValue: ["material-symbols-rounded"],
    };
    switch (parent) {
      case "escaliersJardin":
      case "jardin":
      case "centre":
      case "courLointain":
      case "centreLointain":
      case "jardinLointain":
      case "cour":
      case "jardinFace":
      case "centreFace":
      case "courFace":
        ddLocal = com.createHtmlElement(
          "span",
          null,
          `<svg class="icon-plan"><use href=#${parent}></use></svg>`,
        );
        break;
      case "public":
        ddLocal = com.createHtmlElement("span", attributes, `group_eye`);
        break;
      case "coulisse":
      case "estradeCoulisse":
        ddLocal = com.createHtmlElement("span", attributes, `shades`);
        break;
      case "entree":
        ddLocal = com.createHtmlElement("span", attributes, "door_sliding");
        break;
      case "loge":
        ddLocal = com.createHtmlElement("span", attributes, `self_care`);
        break;
      case "bancPublicAvantCentre":
      case "bancPublicArriereCentre":
      case "gradinsCentre":
      case "bancPublicAvantCour":
      case "bancPublicArriereCour":
      case "gradinsCour":
        ddLocal = com.createHtmlElement(
          "span",
          attributes,
          `airline_seat_legroom_extra`,
        );
        break;

      default:
        ddLocal = com.createHtmlElement("span", null, null);
        break;
    }
    return ddLocal;
  }
  switch (prefix) {
    case "act":
      // charge les données de la scenePart demandée et les rend accessibles ultérieurement pour navigation
      actorsData =
        typ === "scn"
          ? playData.acts[act].scenes[sce].sceneParts[pt]
          : playData.acts[act].scenes[sce].sceneTransitions[pt];
      let actorData;
      actorData = actorsData.actors[playi];
      //si pas dans la première scène
      if (actorData === undefined) {
        let count = 0;
        while (count !== actorsData.length) {
          //passe en revue toutes les parties de la scène pour voir laquelle contenait l'acteur
          actorsData =
            typ === "scn"
              ? playData.acts[act].scenes[sce].sceneParts[count]
              : playData.acts[act].scenes[sce].sceneTransitions[count];
          actorData = actorsData.actors[playi];
          //VERIFIER SI C EST LE BON PLAYI
          if (actorData !== undefined) {
            break;
          }
          count++;
        }
      }
      const name = actorData.actorName;
      let characterName;
      if (actorData.characterName !== undefined) {
        characterName = addLink_chara_inModal(actorData.characterName, indexes);
      }
      let costume;
      if (actorData.costumeIndex !== undefined) {
        costume = addLink_cost_inModal(actorData.costumeIndex, indexes);
      }
      let localisation;
      if (actorData.parentId !== undefined) {
        localisation = com.translate_localisation(actorData.parentId);
        console.log("localisation trouvée");
        console.log(localisation);
      }
      const color = actorData.color;
      const originalIndex = actorData.objectContent;

      //TITRE
      attributes = {
        attType: ["class"],
        attValue: ["descriptionModal_title"],
      };
      const div = com.addHtmlElement_fragmentLess(header, "div", attributes);
      console.log(header);
      console.log(div);
      const hgroup = com.addHtmlElement_fragmentLess(div, "hgroup");
      attributes.attType = ["class"];
      attributes.attValue = [color];
      const h1 = com.addHtmlElement_fragmentLess(
        hgroup,
        "h1",
        attributes,
        name,
      );
      com.addHtmlElement_fragmentLess(hgroup, "small", null, "Comédien·ne");
      attributes.attType = ["class"];
      attributes.attValue = ["characterIconWrapper actIcon_modal"];
      const iconwrapper = com.addHtmlElement_fragmentLess(
        div,
        "div",
        attributes,
      );
      com.addActorIcon(iconwrapper, originalIndex, "modal", actorArray);

      //main
      let boolPart = playData.playMetadata.actDenominationType;
      const Actdeno = boolPart ? "Acte" : "Partie";
      const actN = boolPart ? com.intToRoman(act + 1) : act + 1;
      const partdeno = typ === "trs" ? "transition" : "section";
      const mtitle = com.createHtmlElement(
        "h4",
        null,
        `${Actdeno} ${actN} scène ${sce + 1} – ${partdeno} ${pt + 1} (sélectionnée)`,
        main,
      );
      attributes = {
        attType: ["class"],
        attValue: ["dlModal"],
      };
      const dl = com.createHtmlElement("dl", attributes, null, main);

      //essaie de récupérer l'index de la pt d'avant
      let prevData;
      const prevIndexes = prevMapIndexes(act, sce, pt, typ);
      //vérifie s'il y a une scène d'avant
      function localize(actorData, dl, booldd) {
        if (actorData.parentId !== undefined) {
          let liLocal = dl;
          if (booldd) {
            liLocal = com.createHtmlElement("li", null, null, dl);
            const dtLocal = com.createHtmlElement(
              "dt",
              null,
              `<span class="material-symbols-rounded">my_location</span> Localisation :`,
              liLocal,
            );
          }
          let localisation = com.translate_localisation(actorData.parentId);
          let ddLocal;
          let typHtml = booldd ? "dd" : "li";
          switch (actorData.parentId) {
            case "escaliersJardin":
            case "jardin":
            case "centre":
            case "courLointain":
            case "centreLointain":
            case "jardinLointain":
            case "cour":
            case "jardinFace":
            case "centreFace":
            case "courFace":
              ddLocal = com.createHtmlElement(
                typHtml,
                null,
                `${localisation} <svg class="icon-plan"><use href="#${actorData.parentId}" /></svg>`,
                liLocal,
              );
              break;
            case "public":
              ddLocal = com.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">group_eye</span>`,
                liLocal,
              );
              break;
            case "coulisse":
            case "estradeCoulisse":
              ddLocal = com.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">shades</span>`,
                liLocal,
              );
              break;
            case "entree":
              ddLocal = com.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">door_sliding</span>`,
                liLocal,
              );
              break;
            case "loge":
              ddLocal = com.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">self_care</span>`,
                liLocal,
              );
              break;
            case "loge":
              ddLocal = com.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">self_care</span>`,
                liLocal,
              );
              break;
            case "bancPublicAvantCentre":
            case "bancPublicArriereCentre":
            case "gradinsCentre":
            case "bancPublicAvantCour":
            case "bancPublicArriereCour":
            case "gradinsCour":
              ddLocal = com.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">airline_seat_legroom_extra</span>`,
                liLocal,
              );
              break;

            default:
              ddLocal = com.createHtmlElement(
                typHtml,
                null,
                localisation,
                liLocal,
              );
              break;
          }
        }
      }
      function chara(characterName, dl) {
        if (characterName !== undefined) {
          const liChara = com.createHtmlElement("li", null, null, dl);
          const dtChara = com.createHtmlElement(
            "dt",
            null,
            `<span class="material-symbols-rounded">theater_comedy</span> Personnage :`,
            liChara,
          );
          const ddChara = com.createHtmlElement("dd", null, null, liChara);
          ddChara.appendChild(characterName);
        }
      }
      function charaChange(prevActorData, actorData, dl) {
        if (prevActorData.characterName !== actorData.characterName) {
          const liLocal = com.createHtmlElement("li", null, null, dl);
          com.createHtmlElement(
            "dt",
            null,
            `<span class="material-symbols-rounded">change_circle</span> Changement de personnage :`,
            liLocal,
          );
          const prevCh = createCharaLink(prevActorData.characterName);
          const newCh = createCharaLink(actorData.characterName);
          const dd = com.createHtmlElement("dd", null, null, liLocal);
          dd.appendChild(prevCh);
          com.createHtmlElement("span", null, " → ", dd);
          dd.appendChild(newCh);
        } else {
          if (characterName !== undefined) {
            const liChara = com.createHtmlElement("li", null, null, dl);
            const dtChara = com.createHtmlElement(
              "dt",
              null,
              `<span class="material-symbols-rounded">theater_comedy</span> Personnage :`,
              liChara,
            );
            const ddChara = com.createHtmlElement("dd", null, null, liChara);
            ddChara.appendChild(characterName);
          }
        }
      }
      function hdlLoc() {
        if (prevIndexes) {
          //récupère la data

          prevData =
            prevIndexes[3] === "scn"
              ? playData.acts[prevIndexes[0]].scenes[prevIndexes[1]].sceneParts[
                  prevIndexes[2]
                ]
              : playData.acts[prevIndexes[0]].scenes[prevIndexes[1]]
                  .sceneTransitions[prevIndexes[2]];
          //cherche s'il y a le même acteur dans la scène d'avant
          const prevActorData = prevData.actors.find(
            (element) => element.objectContent === originalIndex,
          );
          console.log(prevActorData);
          if (prevActorData !== undefined) {
            //Si déplacement...
            if (prevActorData.parentId !== actorData.parentId) {
              const liLocal = com.createHtmlElement("li", null, null, dl);
              com.createHtmlElement(
                "dt",
                null,
                `<span class="material-symbols-rounded">move_location</span> Déplacement : `,
                liLocal,
              );

              let prvName = com.translate_localisation(prevActorData.parentId);
              let prevLN = iconLoc(prevActorData.parentId);
              console.log(prevLN);
              let newLN = iconLoc(actorData.parentId);
              const dd = com.createHtmlElement("dd", null, null, liLocal);
              dd.appendChild(prevLN);
              com.createHtmlElement("span", null, ` ${prvName} → `, dd);
              com.createHtmlElement("span", null, `${localisation} `, dd);
              dd.appendChild(newLN);
            } else {
              localize(actorData, dl, true);
            }
            //Si changement de personnage

            charaChange(prevActorData, actorData, dl);
            //changement de tenue
            if (prevActorData.costumeIndex !== actorData.costumeIndex) {
              const liLocal = com.createHtmlElement("li", null, null, dl);
              com.createHtmlElement(
                "dt",
                null,
                `<span class="material-symbols-rounded">change_circle</span> Changement de tenue : `,
                liLocal,
              );
              let prevC;
              if (prevActorData.costumeIndex !== undefined) {
                prevC = addLink_cost_inModal(
                  prevActorData.costumeIndex,
                  indexes,
                );
              }
              console.log(prevC);

              console.log(actorData.costumeIndex);
              let newC;
              if (actorData.costumeIndex !== undefined) {
                newC = addLink_cost_inModal(actorData.costumeIndex, indexes);
              }
              if (newC && prevC) {
                const dd = com.createHtmlElement("dd", null, null, liLocal);
                dd.appendChild(prevC);
                com.createHtmlElement("span", null, " → ", dd);
                dd.appendChild(newC);
              } else if (newC) {
                const dd = com.createHtmlElement("dd", null, null, liLocal);
                com.createHtmlElement("span", null, "Rien → ", dd);
                dd.appendChild(newC);
              } else if (prevC) {
                const dd = com.createHtmlElement("dd", null, null, liLocal);
                dd.appendChild(prevC);
                com.createHtmlElement("span", null, " → Rien", dd);
              }
            }
          } else {
            localize(actorData, dl, true);
            chara(characterName, dl);
          }
        } else {
          //sinon afficher simplement la localisation
          localize(actorData, dl, true);
        }
      }
      hdlLoc();

      if (costume !== undefined) {
        generateCostumeTable(actorData.costumeIndex, main);
      }
      //ACTIONS !!!

      function hdlActions() {
        com.createHtmlElement("h4", null, "Actions de la scène", main);
        function fillActions(actorsData, actorData, pt) {
          let specialIndexes = {
            act: indexes2[0],
            sce: indexes2[1],
            pt: indexes2[2],
            typ: indexes2[3],
          };
          attributes = {
            attType: [],
            attValue: [],
          };
          if (actorData.relationComment !== undefined) {
            if (actorData.relationComment.length > 0) {
              let partdeno = indexes2[3] === "scn" ? "Section" : "Transition";
              com.createHtmlElement("h5", null, `${partdeno} ${pt + 1}`, main);
              attributes = {
                attType: ["class"],
                attValue: ["dlModal"],
              };
              const dlA = com.createHtmlElement("dl", attributes, null, main);
              localize(actorData, dlA, true);
              let charA = addLink_chara_inModal(
                parseInt(actorData.characterName),
                specialIndexes,
              );
              chara(charA, dlA);
              com.createHtmlElement("h6", null, `Actions de ${name} :`, main);
              createAction_Entries(actorData, main);
              function createAction_Entries(data, target) {
                let attributes = {
                  attType: [],
                  attValue: [],
                };
                const ol = com.createHtmlElement("ol", null, null, target);
                //pour chaque action (minimum verbe nécessaire)
                for (
                  let index = 0;
                  index < data.relationComment.length;
                  index++
                ) {
                  const element = data.relationComment[index];
                  attributes = {
                    attType: ["class"],
                    attValue: ["actionUnit"],
                  };
                  const li = com.createHtmlElement("li", attributes, null, ol);
                  attributes = {
                    attType: ["class"],
                    attValue: ["actionVerb"],
                  };
                  //verbe d'action
                  com.createHtmlElement(
                    "span",
                    attributes,
                    `${com.minimizeFirstLetter(element)}`,
                    li,
                  );
                  //objet

                  if (data.relatedElementId[index]) {
                    com.createHtmlElement("br", null, null, li);
                    let icon;
                    let i = data.relatedElementId[index];

                    let isPrefab = checkPrefab(i);
                    if (isPrefab) {
                      attributes = {
                        attType: ["class"],
                        attValue: ["prefabTarget"],
                      };
                      let pfbIndex = nameToIndex.indexOf(i);
                      let placed = actorsData.prefab.findIndex(
                        (element) => element.objectName === pfbIndex,
                      );

                      console.log(placed);
                      console.log(actorsData.prefab);
                      console.log(i);

                      if (placed !== -1) {
                        const pfbLink = addLink_pfb_inModal(i, specialIndexes);
                        const spa = com.createHtmlElement(
                          "span",
                          attributes,
                          null,
                          li,
                        );
                        spa.appendChild(pfbLink);
                        //LOOKUP TABLE
                      } else {
                        const name = com.prefab_lookupTable(i, false);
                        com.createHtmlElement(
                          "span",
                          attributes,
                          com.minimizeFirstLetter(name),
                          li,
                        );
                      }
                    } else {
                      parseInt(i);
                      icon = propsArray[i].objectProperties.icon;
                      const pi = actorsData.props.findIndex(
                        (element) => element.objectContent === i,
                      );
                      const propLink = addLink_prp_inModal(
                        i,
                        pi,
                        specialIndexes,
                      );
                      propLink.classList.add("propTarget");

                      attributes = {
                        attType: ["class"],
                        attValue: ["material-symbols-rounded"],
                      };
                      li.appendChild(propLink);
                      const ic = com.createHtmlElement(
                        "span",
                        attributes,
                        icon,
                        li,
                      );
                      ic.style.fontSize = "1rem";
                      ic.style.margin = "0 0 0 0.5rem";
                    }
                  }
                  if (data.relationType[index]) {
                    //personne
                    com.createHtmlElement("br", null, null, li);
                    attributes = {
                      attType: ["class"],
                      attValue: ["actorTarget"],
                    };
                    let name;
                    let i = data.relationType[index];
                    const spa = com.createHtmlElement(
                      "span",
                      attributes,
                      null,
                      li,
                    );
                    let isPrefab = checkActorPrefab(i);
                    if (isPrefab) {
                      name = com.actors_lookupTable(i, true); //LOOKUP TABLE
                      spa.innerHTML = name;
                    } else {
                      let placed = actorsData.actors.findIndex(
                        (element) => element.objectContent === parseInt(i),
                      );
                      if (placed !== -1) {
                        const pli = actorsData.actors.findIndex(
                          (element) => element.objectContent === parseInt(i),
                        );
                        addLink_actor_inModal(spa, i, pli, specialIndexes);
                      } else {
                        const name = actorArray[parseInt(i)].actorName;
                        const color = actorArray[parseInt(i)].color;
                        spa.classList.add(color);
                        spa.innerHTML = `${name}`;
                      }
                    }
                  }
                  if (data.bezierBend[index]) {
                    com.createHtmlElement("br", null, null, li);
                    attributes = {
                      attType: ["class"],
                      attValue: ["comment"],
                    };
                    let text = data.bezierBend[index];
                    com.createHtmlElement(
                      "span",
                      attributes,
                      com.minimizeFirstLetter(text),
                      li,
                    );
                  }
                }
              }
              function checkPrefab(i) {
                switch (i) {
                  case "stool-0":
                  case "stool-1":
                  case "stool-2":
                  case "stool-3":
                  case "stool-4":
                  case "stool-5":
                  case "chair-0":
                  case "chair-1":
                  case "chair-2":
                  case "chair-3":
                  case "chair-4":
                  case "chair-5":
                  case "table":
                  case "couch":
                    return true;
                    break;

                  default:
                    break;
                }
              }
              function checkActorPrefab(i) {
                switch (i) {
                  case "all":
                  case "public":
                  case "all":
                  case "actors":
                    return true;

                  default:
                    break;
                }
              }
            }
          }

          //Trouver les actions d'autres comédiens dirigées vers ce perso
          let actionsHtml = [];
          for (let index = 0; index < actorsData.actors.length; index++) {
            const actor = actorsData.actors[index];
            const stOrAc = originalIndex.toString();
            let found;
            if (actor.relationType !== undefined) {
              found = actor.relationType.findIndex(
                (element) => element === stOrAc,
              );
            } else {
              found = -1;
            }
            if (found !== -1) {
              function createSingleAction() {
                const li = com.createHtmlElement("li", null, null);
                const orgI = actor.objectContent;
                const action = actor.relationComment[found];
                const objectI = actor.relatedElementId[found];
                const destI = actor.relationType[found];
                const comI = actor.bezierBend[found];
                const aN = addLink_actor_inModal(
                  li,
                  orgI,
                  index,
                  specialIndexes,
                );
                aN.classList.add("actInit");

                //verbe d'action
                attributes = {
                  attType: ["class"],
                  attValue: ["actionVerb"],
                };
                com.createHtmlElement("span", attributes, `${action}`, li);
                //objet
                if (objectI !== "" && objectI !== undefined) {
                  const isPfb = com.checkPrefab(objectI);
                  if (isPfb) {
                    attributes = {
                      attType: ["class"],
                      attValue: ["prefabTarget"],
                    };
                    const sp = com.createHtmlElement(
                      "span",
                      attributes,
                      null,
                      li,
                    );
                    const pi = nameToIndex.indexOf(objectI);
                    console.log(actorsData.prefab);

                    const found = actorsData.prefab.findIndex(
                      (element) => element.objectName === pi,
                    );
                    if (found !== -1) {
                      const pfl = addLink_pfb_inModal(objectI, specialIndexes);
                      sp.appendChild(pfl);
                      li.appendChild(sp);
                    } else {
                      const pna = com.prefabPseudoArray[pi];
                      sp.innerHTML = `${pna} (absent du plan)`;
                    }
                  } else {
                    let i = parseInt(objectI);
                    const ico = propsArray[i].objectProperties.icon;
                    attributes = {
                      attType: ["class"],
                      attValue: ["material-symbols-rounded"],
                    };
                    com.createHtmlElement("span", attributes, `${ico}`, li);
                    const pi = actorsData.props.findIndex(
                      (element) => element.objectContent === i,
                    );
                    let ln;
                    if (pi !== -1) {
                      ln = addLink_prp_inModal(i, pi, specialIndexes);
                      ln.classList.add("propTarget");
                    } else {
                      ln = com.createHtmlElement(
                        "span",
                        null,
                        ` ${propsArray[i].objectName} (absent du plan) `,
                      );
                    }
                    li.appendChild(ln);
                  }
                }
                if (destI !== "" && destI !== undefined) {
                  let i = parseInt(destI);
                  const pi = actorsData.actors.findIndex(
                    (element) => element.objectContent === i,
                  );
                  attributes = {
                    attType: ["class"],
                    attValue: ["actorTarget"],
                  };
                  const spT = com.createHtmlElement(
                    "span",
                    attributes,
                    null,
                    li,
                  );
                  addLink_actor_inModal(spT, i, pi, specialIndexes);
                }
                if (comI !== "" && comI !== undefined) {
                  attributes = {
                    attType: ["class"],
                    attValue: ["comment"],
                  };
                  com.createHtmlElement("span", attributes, comI, li);
                }
                actionsHtml.push(li);
              }
              createSingleAction();
            }
          }
          if (actionsHtml.length > 0) {
            actionsHtml.reverse();
            com.createHtmlElement(
              "h6",
              null,
              `Actions adressées à ${name} :`,
              main,
            );
            const ol = com.createHtmlElement("ol", null, null, main);
            for (const element of actionsHtml) {
              ol.appendChild(element);
            }
          }
        }
        let counter = 0;
        let ac2 = act;
        let sc2 = sce;
        let pt2 = 0; //prend toute la scène
        let ty2 = typ;
        let indexes2 = [ac2, sc2, pt2, ty2];
        let boolEndSc = false;
        let maxpt2 = playData.acts[ac2].scenes[sc2].sceneParts.length;
        maxpt2 = maxpt2 > 0 ? maxpt2 - 1 : maxpt2;
        let maxTs2 = playData.acts[ac2].scenes[sc2].sceneTransitions.length;
        maxTs2 = maxTs2 > 0 ? maxTs2 - 1 : maxTs2;
        let trsL = playData.acts[ac2].scenes[sc2].sceneTransitions.length;
        while (boolEndSc === false) {
          if (indexes2[3] === "scn" && trsL === 0 && indexes2[2] === maxpt2) {
            //stop à max section si pas de transi
            console.log("true scn");

            boolEndSc = true;
          } else if (indexes2[3] === "trs" && indexes2[2] === maxTs2) {
            //stop à max transi
            console.log("true trs");
            boolEndSc = true;
          }
          let data =
            indexes2[3] === "scn"
              ? playData.acts[indexes2[0]].scenes[indexes2[1]].sceneParts[
                  indexes2[2]
                ]
              : playData.acts[indexes2[0]].scenes[indexes2[1]].sceneTransitions[
                  indexes2[2]
                ];

          let actoDat = data.actors.find(
            (element) => element.objectContent === originalIndex,
          );
          if (actoDat !== undefined) {
            if (counter > 1) {
              com.createHtmlElement("hr", null, null, main);
            }
            fillActions(data, actoDat, indexes2[2]);
            counter++;
          }
          indexes2 = nextMapIndexes(
            indexes2[0],
            indexes2[1],
            indexes2[2],
            indexes2[3],
          );
        }
      }

      // conditions faites pour éviter un titre orphelin

      hdlActions();

      break;

    case "chr":
      //playi est i
      const chrData = characterArray[playi];
      const chrName = chrData.characterName;

      function headerChara() {
        attributes = {
          attType: ["class"],
          attValue: ["descriptionModal_title"],
        };
        const div_chr = com.addHtmlElement_fragmentLess(
          header,
          "div",
          attributes,
        );
        const hgroup_chr = com.addHtmlElement_fragmentLess(div_chr, "hgroup");
        com.addHtmlElement_fragmentLess(
          hgroup_chr,
          "h1",
          attributes,
          `${chrName}<span class="material-symbols-rounded">theater_comedy</span>`,
        );
        com.addHtmlElement_fragmentLess(
          hgroup_chr,
          "small",
          null,
          "Personnage",
        );
      }
      //Head
      headerChara();
      //Main

      let ac3 = 0;
      let sc3 = 0;
      let pt3 = 0;
      let ty3 = "scn";
      let indexesChr = [ac3, sc3, pt3, ty3];
      let boolEndSc3 = false;
      let maxact3 = playData.acts.length;
      maxact3 = maxact3 > 0 ? maxact3 - 1 : maxact3;
      let fs = 0;
      while (playData.acts[maxact3].scenes.length === 0) {
        maxact3--;
        if (fs > 30) {
          maxact3 = 0;
          break;
        } else {
          fs++;
        }
      }
      let maxsc3 = playData.acts[ac3].scenes.length;
      maxsc3 = maxsc3 > 0 ? maxsc3 - 1 : maxsc3;
      let maxpt3 = playData.acts[ac3].scenes[sc3].sceneParts.length;
      maxpt3 = maxpt3 > 0 ? maxpt3 - 1 : maxpt3;
      let maxTs3 = playData.acts[ac3].scenes[sc3].sceneTransitions.length;
      maxTs3 = maxTs3 > 0 ? maxTs3 - 1 : maxTs3;
      com.createHtmlElement(
        "h4",
        null,
        `Distribution de ${chrName} dans la pièce`,
        main,
      );
      while (boolEndSc3 === false) {
        if (maxTs3 === 0) {
          if (indexesChr[0] === maxact3 && indexesChr[1] === maxsc3) {
            //stop à max act scene section si pas de transi
            boolEndSc3 = true;
          }
        } else if (indexesChr[3] === "trs") {
          if (indexesChr[0] === maxact3 && indexesChr[1] === maxsc3) {
            //stop à max act sce transi si transi
            boolEndSc3 = true;
          }
        }

        charaScInfo(indexesChr);

        // il faut ajuster l'incrémenteur car on avance de scène en scène
        if (indexesChr[1] < maxsc3) {
          indexesChr[1]++;
          //boucle infinie de while...
        }
        if (indexesChr[1] === maxsc3 && indexesChr[0] < maxact3) {
          indexesChr[0]++;
          indexesChr[1] = 0;
        }
      }
      function charaScInfo(indexArr) {
        const act = indexArr[0];
        const sce = indexArr[1];
        let boolPart_chr = playData.playMetadata.actDenominationType;
        const Actdeno_chr = boolPart_chr ? "Partie" : "Acte";
        const actN_chr = boolPart_chr ? com.intToRoman(act + 1) : act + 1;
        function setUpMainChr() {
          com.createHtmlElement(
            "h5",
            null,
            `${Actdeno_chr} ${actN_chr} scène ${sce + 1}`,
            main,
          );
          attributes = {
            attType: ["class"],
            attValue: ["dlModal"],
          };
        }

        actorsData = playData.acts[act].scenes[sce].sceneParts;
        let actIFd = [];
        let tp = [];
        let sn = [];
        let actOI = [];
        const strPlayi = playi.toString();
        //récolte données dans scpt
        for (let index = 0; index < actorsData.length; index++) {
          const actors = actorsData[index].actors;
          let fd = actors.findIndex(
            (element) => element.characterName === strPlayi,
          );
          if (fd !== -1) {
            actIFd.push(fd);
            tp.push("scn");
            sn.push(index);
            actOI.push(actors[fd].objectContent);
          }
        }
        //passe au tableau transitions
        actorsData = playData.acts[act].scenes[sce].sceneTransitions;
        if (actorsData !== undefined) {
          for (let index = 0; index < actorsData.length; index++) {
            const actors = actorsData[index].actors;
            let fd = actors.findIndex(
              (element) => element.characterName === strPlayi,
            );
            if (fd !== -1) {
              actIFd.push(fd);
              tp.push("trs");
              sn.push(index);
              actOI.push(actors[fd].objectContent);
            }
          }
        }
        //commence la rédaction
        if (actIFd.length > 0) {
          setUpMainChr();
          const dl_chr = com.createHtmlElement("dl", attributes, null, main);
          //cherche des correspondances acteur perso dans parts
          actIFd;
          for (let index = 0; index < actIFd.length; index++) {
            const element = actIFd[index];
            const liCh = com.createHtmlElement("li", null, null, dl_chr);
            const partdeno = tp[index] === "trs" ? "transition" : "section";
            const sctDen = com.createHtmlElement(
              "dt",
              null,
              `${partdeno} ${sn[index] + 1} → `,
              liCh,
            );
            let spIndexes = {
              act: act,
              sce: sce,
              pt: sn[index],
              typ: tp[index],
            };

            const dd_chr = com.createHtmlElement("dd", null, null, liCh);
            const lk_chr = addLink_actor_inModal(
              dd_chr,
              actOI[index],
              actIFd[index],
              spIndexes,
            );
          }
        }
      }

      break;
    case "prp":
      //ATTENTION playi N EST en fait pas PLAYI CAR POSSIBILITE DE METTRE DES OBJETS HORS SCENE, le vrai playi est playI
      let propsData =
        typ === "scn"
          ? playData.acts[act].scenes[sce].sceneParts[pt].props
          : playData.acts[act].scenes[sce].sceneTransitions[pt].props;
      actorsData =
        typ === "scn"
          ? playData.acts[act].scenes[sce].sceneParts[pt]
          : playData.acts[act].scenes[sce].sceneTransitions[pt];
      let propPlayData;
      console.log(propsData);

      const playI = propsData.findIndex(
        (element) => element.objectContent === parseInt(playi),
      );

      console.log(playI);

      //possible que ce soit -1 si pas trouvé
      //variable vers les données si trouvées
      propPlayData = playI !== -1 ? propsData[playI] : propPlayData;

      //pour le tableau qui regroupe toutes les apparitions
      const propData = propsArray[parseInt(playi)];
      const propName = propData.objectName;
      const propIcon = propData.objectProperties.icon;

      //HEADER
      function headerProp() {
        attributes = {
          attType: ["class"],
          attValue: ["descriptionModal_title"],
        };
        const div_Prop = com.addHtmlElement_fragmentLess(
          header,
          "div",
          attributes,
        );
        const hgroup_Prop = com.addHtmlElement_fragmentLess(div_Prop, "hgroup");
        com.addHtmlElement_fragmentLess(
          hgroup_Prop,
          "h1",
          attributes,
          `${propName}<span class="material-symbols-rounded">${propIcon}</span>`,
        );
        com.addHtmlElement_fragmentLess(
          hgroup_Prop,
          "small",
          null,
          "Objet de scène",
        );
      }
      headerProp();

      //MAIN
      let boolPart_prop = playData.playMetadata.actDenominationType;
      const Actdeno_prop = boolPart_prop ? "Partie" : "Acte";
      const prppartdeno = typ === "scn" ? "section" : "transition";
      const actN_prop = boolPart_prop ? com.intToRoman(act + 1) : act + 1;
      function setUpMainProp() {
        com.createHtmlElement(
          "h5",
          null,
          `${Actdeno_prop} ${actN_prop} scène ${sce + 1}, ${prppartdeno} ${pt + 1}`,
          main,
        );
        attributes = {
          attType: ["class"],
          attValue: ["dlModal"],
        };
      }
      setUpMainProp();
      const dl_prop = com.createHtmlElement("dl", attributes, null, main);
      let prevData_prop;
      let propLocal;
      function givePrevMov(act, sce, pt, typ) {
        const prevPropIndexes = prevMapIndexes(act, sce, pt, typ);
        //array
        if (prevPropIndexes) {
          prevData_prop =
            prevPropIndexes[3] === "scn"
              ? playData.acts[prevPropIndexes[0]].scenes[prevPropIndexes[1]]
                  .sceneParts[prevPropIndexes[2]]
              : playData.acts[prevPropIndexes[0]].scenes[prevPropIndexes[1]]
                  .sceneTransitions[prevPropIndexes[2]];
          //essaie de récupérer la data de prop sur la map précédente
          console.log(prevData_prop);

          const prevPrpData = prevData_prop.props.find(
            (element) => element.objectContent === parseInt(playi),
          );
          console.log(prevData_prop.props);
          console.log(playi);

          if (prevPrpData !== undefined) {
            if (propPlayData !== undefined) {
              if (prevPrpData.parentId !== propPlayData.parentId) {
                const liLocal_prp = com.createHtmlElement(
                  "li",
                  null,
                  null,
                  dl_prop,
                );
                com.createHtmlElement(
                  "dt",
                  null,
                  `<span class="material-symbols-rounded">move_item</span> Déplacement : `,
                  liLocal_prp,
                );
                const prvName_prop = com.translate_localisation(
                  prevPrpData.parentId,
                );
                const prevLN_prp = iconLoc(prevPrpData.parentId);

                console.log(propPlayData.parentId);
                const newLN_prp = iconLoc(propPlayData.parentId);
                const dd_prp = com.createHtmlElement(
                  "dd",
                  null,
                  null,
                  liLocal_prp,
                );
                dd_prp.appendChild(prevLN_prp);
                com.createHtmlElement(
                  "span",
                  null,
                  ` ${prvName_prop} → `,
                  dd_prp,
                );
                com.createHtmlElement("span", null, `${propLocal} `, dd_prp);
                dd_prp.appendChild(newLN_prp);
              } else {
                localizeProp(propLocal, propPlayData, dl_prop);
              }
            }
          } else {
            localizeProp(propLocal, propPlayData, dl_prop);
          }

          return prevPropIndexes;
        }
      }

      if (propPlayData !== undefined) {
        if (propPlayData.parentId !== undefined) {
          //SEULEMENT SI OBJET EST SUR PLACE SUR SCENE
          propLocal = com.translate_localisation(propPlayData.parentId);
          givePrevMov(act, sce, pt, typ);
        }
      }

      // UTILISATIONS
      let actorUseI = [];
      let actionI = [];
      let origActI = [];
      console.log(actorsData);
      for (let index = 0; index < actorsData.actors.length; index++) {
        const element = actorsData.actors[index];
        //répertorier toutes les utilisations de l'objet par les acteurs sur scène
        let found;
        let toString = playi.toString();
        if (element.relatedElementId) {
          found = element.relatedElementId.findIndex(
            (element) => element === toString,
          );
        } else {
          found = -1;
        }
        if (found !== -1) {
          console.log("found");
          actorUseI.push(index);
          actionI.push(found);
          origActI.push(element.objectContent);
        }
      }
      if (actorUseI.length > 0) {
        const hUse_prp = com.createHtmlElement(
          "h6",
          null,
          `<span class="material-symbols-rounded">manufacturing</span> Utilisations : `,
          dl_prop,
        );
        const ul_prp = com.createHtmlElement("ul", null, null, main);
        for (let index = 0; index < actorUseI.length; index++) {
          const actorI = actorUseI[index];
          const actorP = actorsData.actors[actorI];
          const actionProp = com.minimizeFirstLetter(
            actorP.relationComment[actionI[index]],
          );
          const li_prp = com.createHtmlElement("li", null, null, ul_prp);
          addLink_actor_inModal(li_prp, origActI[index], actorI, indexes);
          com.createHtmlElement("span", null, ` → ${actionProp} `, li_prp);
          attributes = {
            attType: ["class"],
            attValue: ["material-symbols-rounded"],
          };
          com.createHtmlElement("span", attributes, propIcon, li_prp);
          com.createHtmlElement("span", null, ` ${propName}`, li_prp);
        }
      }

      com.createHtmlElement("hr", null, null, main);

      otherScenesLoc();
      function otherScenesLoc() {
        com.createHtmlElement("h5", null, `Toutes les scènes`, main);
        attributes = {
          attType: ["class"],
          attValue: ["dlModal-2"],
        };
        const dl_prop = com.createHtmlElement("dl", attributes, null, main);

        let actIn = act;
        let sceIn = sce;
        let ptIn = pt;
        let typIn = typ;
        let prevPropIndexes = [actIn, sceIn, ptIn, typIn];
        let htmlArray = [];

        console.log("prvMov :");
        let hitBegin = false;
        //tant que le début du tableau n'a pas été atteint
        function localizePropCustom(
          propPlayData,
          actP,
          sceP,
          sectDeno,
          ptP,
          propLocal,
        ) {
          if (propLocal !== undefined) {
            const liLocal = com.createHtmlElement("li", null, null);
            const dtLocal = com.createHtmlElement(
              "dt",
              null,
              `<span class="material-symbols-rounded">person_pin_circle</span> ${Actdeno_prop} ${actP + 1}, scène ${sceP + 1}, ${sectDeno} ${ptP + 1} :`,
              liLocal,
            );
            let ddLocal;
            switch (propPlayData.parentId) {
              case "escaliersJardin":
              case "jardin":
              case "centre":
              case "courLointain":
              case "centreLointain":
              case "jardinLointain":
              case "cour":
              case "jardinFace":
              case "centreFace":
              case "courFace":
                ddLocal = com.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <svg class="icon-plan"><use href="#${propPlayData.parentId}" /></svg>`,
                  liLocal,
                );
                break;
              case "public":
                ddLocal = com.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">group_eye</span>`,
                  liLocal,
                );
                break;
              case "coulisse":
              case "estradeCoulisse":
                ddLocal = com.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">shades</span>`,
                  liLocal,
                );
                break;
              case "entree":
                ddLocal = com.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">door_sliding</span>`,
                  liLocal,
                );
                break;
              case "loge":
                ddLocal = com.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">self_care</span>`,
                  liLocal,
                );
                break;
              case "loge":
                ddLocal = com.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">self_care</span>`,
                  liLocal,
                );
                break;
              case "bancPublicAvantCentre":
              case "bancPublicArriereCentre":
              case "gradinsCentre":
              case "bancPublicAvantCour":
              case "bancPublicArriereCour":
              case "gradinsCour":
                ddLocal = com.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">airline_seat_legroom_extra</span>`,
                  liLocal,
                );
                break;

              default:
                ddLocal = com.createHtmlElement("dd", null, propLocal, liLocal);
                break;
            }
            return liLocal;
          }
        }
        while (hitBegin === false) {
          if (
            prevPropIndexes[0] === 0 &&
            prevPropIndexes[1] === 0 &&
            prevPropIndexes[2] === 0 &&
            prevPropIndexes[3] === "scn"
          ) {
            hitBegin = true;
          }
          function givePrevMovOther() {
            let presentData_prop;
            const partdeno = playData.pla;
            const actP = prevPropIndexes[0];
            const sceP = prevPropIndexes[1];
            const ptP = prevPropIndexes[2];
            const typP = prevPropIndexes[3];
            //array
            let sectDeno = typP === "scn" ? "section" : "transition";
            if (prevPropIndexes) {
              if (typP === "scn") {
                presentData_prop =
                  playData.acts[actP].scenes[sceP].sceneParts[ptP];
              } else {
                presentData_prop =
                  playData.acts[actP].scenes[sceP].sceneTransitions[ptP];
              }

              // presentData_prop = playData.acts[actP].scenes[sceP].sceneParts[ptP];

              console.log(presentData_prop);

              //essaie de récupérer la data de prop sur la map précédente

              const presPrpData = presentData_prop.props.find(
                (element) => element.objectContent === parseInt(playi),
              );
              console.log(playi);
              let prevData;
              let prevPrpData;
              let prevData_Indexes = prevMapIndexes(actP, sceP, ptP, typP);
              if (prevData_Indexes) {
                if (prevData_Indexes[3] === "scn") {
                  prevData =
                    playData.acts[prevData_Indexes[0]].scenes[
                      prevData_Indexes[1]
                    ].sceneParts[prevData_Indexes[2]];
                } else {
                  prevData =
                    playData.acts[prevData_Indexes[0]].scenes[
                      prevData_Indexes[1]
                    ].sceneTransitions[prevData_Indexes[2]];
                }
                prevPrpData = prevData.props.find(
                  (element) => element.objectContent === parseInt(playi),
                );
              }

              if (presPrpData !== undefined) {
                if (prevPrpData !== undefined) {
                  if (presPrpData.parentId !== prevPrpData.parentId) {
                    const liLocal_prp = com.createHtmlElement(
                      "li",
                      null,
                      null,
                      // dl_prop,
                    );
                    com.createHtmlElement(
                      "dt",
                      null,
                      `<span class="material-symbols-rounded">move_location</span> ${Actdeno_prop} ${actP + 1}, scène ${sceP + 1}, ${sectDeno} ${ptP + 1} : `,
                      liLocal_prp,
                    );
                    const prvName_prop = com.translate_localisation(
                      prevPrpData.parentId,
                    );
                    const prevLN_prp = iconLoc(prevPrpData.parentId);

                    propLocal = com.translate_localisation(
                      presPrpData.parentId,
                    );
                    const newLN_prp = iconLoc(presPrpData.parentId);
                    const dd_prp = com.createHtmlElement(
                      "dd",
                      null,
                      null,
                      liLocal_prp,
                    );
                    dd_prp.appendChild(prevLN_prp);
                    com.createHtmlElement(
                      "span",
                      null,
                      ` ${prvName_prop} → `,
                      dd_prp,
                    );
                    com.createHtmlElement(
                      "span",
                      null,
                      `${propLocal} `,
                      dd_prp,
                    );
                    dd_prp.appendChild(newLN_prp);
                    let actions = giveActions(prevPropIndexes);
                    //Ranger toutes les actions dans li associé
                    for (const element of actions) {
                      liLocal_prp.appendChild(element);
                    }
                    htmlArray.push(liLocal_prp);
                  } else {
                    propLocal = com.translate_localisation(
                      presPrpData.parentId,
                    );
                    const liLocal_prp = localizePropCustom(
                      presPrpData,
                      actP,
                      sceP,
                      sectDeno,
                      ptP,
                      propLocal,
                    );
                    let actions = giveActions(prevPropIndexes);
                    //Ranger toutes les actions dans li associé
                    for (const element of actions) {
                      liLocal_prp.appendChild(element);
                    }
                    console.log(actions);
                    htmlArray.push(liLocal_prp);
                  }
                }
              } else {
              }
              console.log(prevPropIndexes);
              prevPropIndexes = prevMapIndexes(actP, sceP, ptP, typP);
              return prevPropIndexes;
            }
          }
          givePrevMovOther();
        }
        let hitEnd = false;

        function giveActions(prevPropIndexes) {
          //pour chaque tableau
          let aUI = []; //actor Using I in playdata
          let atI = []; // action index
          let orAI = []; // actor Original I
          let aDI = []; // destination act I
          let OrADI = []; // destination original act I
          let ddArray = [];
          const actI = prevPropIndexes[0];
          const sceI = prevPropIndexes[1];
          const ptI = prevPropIndexes[2];
          const typ = prevPropIndexes[3];
          let specialIndexes = {
            act: prevPropIndexes[0],
            sce: prevPropIndexes[1],
            pt: prevPropIndexes[2],
            typ: prevPropIndexes[3],
          };

          let actorsData =
            typ === "scn"
              ? playData.acts[actI].scenes[sceI].sceneParts[ptI].actors
              : playData.acts[actI].scenes[sceI].sceneTransitions[ptI].actors;
          //remplissage des tableaux
          for (let index = 0; index < actorsData.length; index++) {
            const element = actorsData[index];
            let found;
            let string = playi.toString();
            if (element.relatedElementId) {
              found = element.relatedElementId.findIndex(
                (element) => element === string,
              );
            } else {
              found = -1;
            }

            if (found !== -1) {
              aUI.push(index);
              atI.push(found);
              orAI.push(element.objectContent);
              let destOI = element.relationType[found];
              destOI = destOI !== "" ? parseInt(destOI) : destOI;
              OrADI.push(destOI);
              const destAPI = actorsData.findIndex(
                (element) => element.objectContent === destOI,
              );
              //cherche l'index de l'acteur dans la section parcourue pour créer ref
              //si pas de ref pas de link, ok ???
              aDI.push(destAPI);
            }
          }
          //utilisation
          if (aUI.length > 0) {
            for (let index = 0; index < aUI.length; index++) {
              const i = parseInt(aUI[index]);
              const actorP = actorsData[i];
              const actionProp = actorP.relationComment[atI[index]];
              const dd = com.createHtmlElement("dd", null, null);

              addLink_actor_inModal(dd, orAI[index], i, specialIndexes);
              com.createHtmlElement(
                "span",
                null,
                ` → ${actionProp} <span class="material-symbols-rounded">${propIcon}</span> ${com.minimizeFirstLetter(propName)} `,
                dd,
              );
              if (OrADI[index] !== "") {
                console.log(orAI[index]);

                com.createHtmlElement(
                  "span",
                  null,
                  `<span class="material-symbols-rounded">alternate_email</span> `,
                  dd,
                );
                if (aDI[index] !== -1) {
                  //l'acteur est sur la map, peut faire le lien
                  addLink_actor_inModal(
                    dd,
                    OrADI[index],
                    aDI[index],
                    specialIndexes,
                  );
                } else {
                  //donner le nom sans lien
                  com.createHtmlElement(
                    "span",
                    null,
                    ` ${actorArray[OrADI[index]].actorName} `,
                    dd,
                  );
                }
              }
              ddArray.push(dd);
            }
          }
          return ddArray;
        }

        //reset
        actIn = act;
        sceIn = sce;
        ptIn = pt;
        typIn = typ;
        let nextPropIndexes = [actIn, sceIn, ptIn, typIn];
        nextPropIndexes = nextMapIndexes(actIn, sceIn, ptIn, typIn);
        actIn = nextPropIndexes[0];
        sceIn = nextPropIndexes[1];
        ptIn = nextPropIndexes[2];
        typIn = nextPropIndexes[3];
        htmlArray.reverse();
        function hitMax() {
          let maxA = playData.acts.length > 0 ? playData.acts.length - 1 : 0;
          let fs = 0;
          while (playData.acts[maxA].scenes.length === 0) {
            maxA--;
            if (fs > 30) {
              maxA = 0;
              break;
            } else {
              fs++;
            }
          }
          let sceA =
            playData.acts[maxA].scenes.length > 0
              ? playData.acts[maxA].scenes.length - 1
              : 0;
          let ptA =
            playData.acts[maxA].scenes[sceA].sceneParts.length > 0
              ? playData.acts[maxA].scenes[sceA].sceneParts.length - 1
              : 0;

          if (
            nextPropIndexes[0] === maxA &&
            nextPropIndexes[1] === sceA &&
            nextPropIndexes[2] === ptA &&
            nextPropIndexes[3] === "scn"
          ) {
            hitEnd = true;
          }
        }
        while (hitEnd === false) {
          hitMax();
          function giveNextMovOther() {
            let presentData_prop;
            const partdeno = playData.pla;
            const actP = nextPropIndexes[0];
            const sceP = nextPropIndexes[1];
            const ptP = nextPropIndexes[2];
            const typP = nextPropIndexes[3];
            //array
            let sectDeno = typP === "scn" ? "section" : "transition";
            if (nextPropIndexes) {
              if (typP === "scn") {
                presentData_prop =
                  playData.acts[actP].scenes[sceP].sceneParts[ptP];
              } else {
                presentData_prop =
                  playData.acts[actP].scenes[sceP].sceneTransitions[ptP];
              }

              // presentData_prop = playData.acts[actP].scenes[sceP].sceneParts[ptP];

              console.log(presentData_prop);

              //essaie de récupérer la data de prop sur la map précédente

              const presPrpData = presentData_prop.props.find(
                (element) => element.objectContent === parseInt(playi),
              );
              console.log(presentData_prop.props);
              console.log(playi);
              let prevData;
              let prevPrpData;
              let prevData_Indexes = nextMapIndexes(actP, sceP, ptP, typP);
              if (prevData_Indexes) {
                if (prevData_Indexes[3] === "scn") {
                  prevData =
                    playData.acts[prevData_Indexes[0]].scenes[
                      prevData_Indexes[1]
                    ].sceneParts[prevData_Indexes[2]];
                } else {
                  prevData =
                    playData.acts[prevData_Indexes[0]].scenes[
                      prevData_Indexes[1]
                    ].sceneTransitions[prevData_Indexes[2]];
                }
                prevPrpData = prevData.props.find(
                  (element) => element.objectContent === parseInt(playi),
                );
              }

              if (presPrpData !== undefined) {
                if (prevPrpData !== undefined) {
                  if (presPrpData.parentId !== prevPrpData.parentId) {
                    const liLocal_prp = com.createHtmlElement(
                      "li",
                      null,
                      null,
                      // dl_prop,
                    );
                    com.createHtmlElement(
                      "dt",
                      null,
                      `<span class="material-symbols-rounded">move_location</span> ${Actdeno_prop} ${actP + 1}, scène ${sceP + 1}, ${sectDeno} ${ptP + 1} : `,
                      liLocal_prp,
                    );
                    const prvName_prop = com.translate_localisation(
                      presPrpData.parentId,
                    );
                    propLocal = com.translate_localisation(
                      prevPrpData.parentId,
                    );
                    const prevLN_prp = iconLoc(presPrpData.parentId);

                    console.log(prevPrpData.parentId);
                    const newLN_prp = iconLoc(prevPrpData.parentId);
                    const dd_prp = com.createHtmlElement(
                      "dd",
                      null,
                      null,
                      liLocal_prp,
                    );
                    dd_prp.appendChild(prevLN_prp);
                    com.createHtmlElement(
                      "span",
                      null,
                      ` ${prvName_prop} → `,
                      dd_prp,
                    );
                    com.createHtmlElement(
                      "span",
                      null,
                      `${propLocal} `,
                      dd_prp,
                    );
                    dd_prp.appendChild(newLN_prp);
                    let actions = giveActions(nextPropIndexes);
                    //Ranger toutes les actions dans li associé
                    console.log(actions);
                    for (const element of actions) {
                      liLocal_prp.appendChild(element);
                    }
                    htmlArray.push(liLocal_prp);
                  } else {
                    propLocal = com.translate_localisation(
                      presPrpData.parentId,
                    );
                    const liLocal_prp = localizePropCustom(
                      presPrpData,
                      actP,
                      sceP,
                      sectDeno,
                      ptP,
                      propLocal,
                    );
                    let actions = giveActions(nextPropIndexes);
                    //Ranger toutes les actions dans li associé
                    console.log(actions);
                    for (const element of actions) {
                      liLocal_prp.appendChild(element);
                    }
                    htmlArray.push(liLocal_prp);
                  }
                } else {
                  propLocal = com.translate_localisation(presPrpData.parentId);
                  const liLocal_prp = localizePropCustom(
                    presPrpData,
                    actP,
                    sceP,
                    sectDeno,
                    ptP,
                    propLocal,
                  );
                  let actions = giveActions(nextPropIndexes);
                  //Ranger toutes les actions dans li associé
                  console.log(actions);
                  for (const element of actions) {
                    liLocal_prp.appendChild(element);
                  }
                  htmlArray.push(liLocal_prp);
                }
                //IL FAUDRA TESTER
              }
              console.log(nextPropIndexes);
              nextPropIndexes = nextMapIndexes(actP, sceP, ptP, typP);
              return nextPropIndexes;
            }
          }
          giveNextMovOther();
        }
        for (const element of htmlArray) {
          dl_prop.appendChild(element);
        }
      }
      function localizeProp(propLocal, propPlayData, dl_prop) {
        if (propLocal !== undefined) {
          const liLocal = com.createHtmlElement("li", null, null, dl_prop);
          const dtLocal = com.createHtmlElement(
            "dt",
            null,
            `<span class="material-symbols-rounded">my_location</span> Localisation :`,
            liLocal,
          );
          let ddLocal;
          switch (propPlayData.parentId) {
            case "escaliersJardin":
            case "jardin":
            case "centre":
            case "courLointain":
            case "centreLointain":
            case "jardinLointain":
            case "cour":
            case "jardinFace":
            case "centreFace":
            case "courFace":
              ddLocal = com.createHtmlElement(
                "dd",
                null,
                `${propLocal} <svg class="icon-plan"><use href="#${propPlayData.parentId}" /></svg>`,
                liLocal,
              );
              break;
            case "public":
              ddLocal = com.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">group_eye</span>`,
                liLocal,
              );
              break;
            case "coulisse":
            case "estradeCoulisse":
              ddLocal = com.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">shades</span>`,
                liLocal,
              );
              break;
            case "entree":
              ddLocal = com.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">door_sliding</span>`,
                liLocal,
              );
              break;
            case "loge":
              ddLocal = com.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">self_care</span>`,
                liLocal,
              );
              break;
            case "loge":
              ddLocal = com.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">self_care</span>`,
                liLocal,
              );
              break;
            case "bancPublicAvantCentre":
            case "bancPublicArriereCentre":
            case "gradinsCentre":
            case "bancPublicAvantCour":
            case "bancPublicArriereCour":
            case "gradinsCour":
              ddLocal = com.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">airline_seat_legroom_extra</span>`,
                liLocal,
              );
              break;

            default:
              ddLocal = com.createHtmlElement("dd", null, propLocal, liLocal);
              break;
          }
          return ddLocal;
        }
      }
      break;

    case "cst":
      //PLAYI est en fait i
      let boolPartCst = playData.playMetadata.actDenominationType;
      const ActdenoCst = boolPartCst ? "Acte" : "Partie";
      const cstNam = costumesArray[playi].objectName;
      function headerCst() {
        attributes = {
          attType: ["class"],
          attValue: ["descriptionModal_title"],
        };
        const div_cst = com.addHtmlElement_fragmentLess(
          header,
          "div",
          attributes,
        );
        const hgroup_cst = com.addHtmlElement_fragmentLess(div_cst, "hgroup");
        com.addHtmlElement_fragmentLess(
          hgroup_cst,
          "h1",
          attributes,
          `${cstNam}<span class="material-symbols-rounded">styler</span>`,
        );
        com.addHtmlElement_fragmentLess(hgroup_cst, "small", null, "Tenue");
      }
      headerCst();
      generateCostumeTable(playi, main);
      function giveDefaultChr(i, indexes, target) {
        const chI = parseInt(costumesArray[i].parentId);
        if (chI !== "") {
          const l = addLink_chara_inModal(chI, indexes);
          attributes = {
            attType: ["class"],
            attValue: ["dlModal"],
          };
          const dlCs = com.createHtmlElement("dl", attributes, null, target);
          const llc = com.createHtmlElement("li", null, null, dlCs);
          const dtCs = com.createHtmlElement(
            "dt",
            null,
            `<span class="material-symbols-rounded">theater_comedy</span> Personnage associé par défaut à cette tenue : `,
            llc,
          );
          const ddCs = com.createHtmlElement("dd", null, null, llc);
          ddCs.appendChild(l);
        }
      }
      giveDefaultChr(playi, indexes, main);
      findActorsWearing(playi, indexes, main, ActdenoCst);
      function findActorsWearing(i, indexes, target, actDeno) {
        const h6Cs = com.createHtmlElement(
          "h6",
          null,
          "Liste des comédien·nes portant cette tenue",
          target,
        );
        attributes = {
          attType: ["class"],
          attValue: ["dlModal"],
        };
        const adlc = com.createHtmlElement("dl", attributes, null, target);
        function liDtDD(actLink, sceneCoord) {
          const alic = com.createHtmlElement("li", null, null, adlc);
          const adt = com.createHtmlElement("dt", null, null, alic);
          adt.appendChild(actLink);
          const add = com.createHtmlElement("dd", null, sceneCoord, alic);
        }
        let actsA = [];
        let scenesA = [];
        let partA = [];
        let playiAct = [];
        let origI = [];
        let specialIndexes = [];
        for (let acI = 0; acI < playData.acts.length; acI++) {
          const scenes = playData.acts[acI].scenes;
          for (let scI = 0; scI < scenes.length; scI++) {
            const scene = scenes[scI];
            for (let spI = 0; spI < scene.sceneParts.length; spI++) {
              const partActors = scene.sceneParts[spI].actors;
              let iA = partActors.findIndex(
                (element) => element.costumeIndex === i,
              );
              if (iA !== -1) {
                actsA.push(acI + 1);
                scenesA.push(scI + 1);
                const spo = {
                  typ: "section",
                  i: spI + 1,
                };
                partA.push(spo);
                playiAct.push(iA);
                origI.push(partActors[iA].objectContent);
                const newIx = {
                  act: acI,
                  sce: scI,
                  pt: spI,
                  typ: "scn",
                };
                specialIndexes.push(newIx);
              }
            }
            for (let stI = 0; stI < scene.sceneTransitions.length; stI++) {
              const transActors = scene.sceneTransitions[stI].actors;
              let iA = transActors.findIndex(
                (element) => element.costumeIndex === i,
              );
              if (iA !== -1) {
                actsA.push(acI + 1);
                scenesA.push(scI + 1);
                const sto = {
                  typ: "transition",
                  i: stI + 1,
                };
                partA.push(sto);
                playiAct.push(iA);
                origI.push(transActors[iA].objectContent);
                const newIx = {
                  act: acI,
                  sce: scI,
                  pt: stI,
                  typ: "trs",
                };
                specialIndexes.push(newIx);
              }
            }
          }
        }
        if (playiAct.length > 0) {
          for (let index = 0; index < playiAct.length; index++) {
            const iA = parseInt(playiAct[index]);
            const naLk = addLink_actor_inModal(
              null,
              origI[index],
              iA,
              specialIndexes[index],
            );
            const ddC = `→ ${actDeno} ${actsA[index]}, scène ${scenesA[index]} – ${partA[index].typ} ${partA[index].i}`;
            liDtDD(naLk, ddC);
          }
        }
      }
      break;

    case "pfb":
      //playi est en fait i, il faut retrouver l'index dans le tableau du plan
      let maindata =
        typ === "scn"
          ? playData.acts[act].scenes[sce].sceneParts[pt]
          : playData.acts[act].scenes[sce].sceneTransitions[pt];
      const pfbsData = maindata.prefab;
      const pfbActorsData = maindata.actors;
      const actFab = nameToIndex[playi]; //pour trouver le pfb dans les données actor
      let pfpli = pfbsData.findIndex((element) => element.objectName === playi);
      const pfbPlayData = pfbsData[pfpli];
      const pfbOrI = pfbPlayData.objectName;
      const pfbName = com.capitalizeFirstLetter(prefabPseudoArray[playi]);

      function headerPfb() {
        attributes = {
          attType: ["class"],
          attValue: ["descriptionModal_title"],
        };
        const div_Pfb = com.addHtmlElement_fragmentLess(
          header,
          "div",
          attributes,
        );
        const hgroup_Pfb = com.addHtmlElement_fragmentLess(div_Pfb, "hgroup");
        com.addHtmlElement_fragmentLess(
          hgroup_Pfb,
          "h1",
          attributes,
          `${pfbName}`,
        );
        com.addHtmlElement_fragmentLess(
          hgroup_Pfb,
          "small",
          null,
          "Objet de scène",
        );
        //HAHA
        com.addPrefab(pfbOrI, div_Pfb);
      }
      headerPfb();

      //MAIN
      let boolPart_pfb = playData.playMetadata.actDenominationType;
      const Actdeno_pfb = boolPart_pfb ? "Acte" : "Partie";
      const actN_pfb = boolPart_pfb ? com.intToRoman(act + 1) : act + 1;
      const pfbpartdeno = typ === "scn" ? "section" : "transition";

      com.createHtmlElement(
        "h4",
        null,
        "Infos pour la section sélectionnée",
        main,
      );

      function givePrevMovPfb(pfbPlayData, act, sce, pt, typ, pfbLoca, dl_pfb) {
        const prevPfbIndexes = prevMapIndexes(act, sce, pt, typ);
        let prevData_pfb;
        //array
        if (prevPfbIndexes) {
          prevData_pfb =
            prevPfbIndexes[3] === "scn"
              ? playData.acts[prevPfbIndexes[0]].scenes[prevPfbIndexes[1]]
                  .sceneParts[prevPfbIndexes[2]]
              : playData.acts[prevPfbIndexes[0]].scenes[prevPfbIndexes[1]]
                  .sceneTransitions[prevPfbIndexes[2]];
          //essaie de récupérer la data de prop sur la map précédente
          const prevPfbData = prevData_pfb.prefab.find(
            (element) => element.objectName === parseInt(playi),
          );
          if (prevPfbData !== undefined) {
            if (pfbPlayData !== undefined) {
              if (prevPfbData.parentId !== pfbPlayData.parentId) {
                console.log(prevPfbData);
                console.log(pfbPlayData);

                const liLocal_pfb = com.createHtmlElement(
                  "li",
                  null,
                  null,
                  dl_pfb,
                );
                com.createHtmlElement(
                  "dt",
                  null,
                  `<span class="material-symbols-rounded">move_item</span> Déplacement : `,
                  liLocal_pfb,
                );
                const prvName_pfb = com.translate_localisation(
                  prevPfbData.parentId,
                );
                const prevLN_pfb = iconLoc(prevPfbData.parentId);

                console.log(pfbPlayData.parentId);
                const newLN_pfb = iconLoc(pfbPlayData.parentId);
                const dd_pfb = com.createHtmlElement(
                  "dd",
                  null,
                  null,
                  liLocal_pfb,
                );
                dd_pfb.appendChild(prevLN_pfb);
                com.createHtmlElement(
                  "span",
                  null,
                  ` ${prvName_pfb} → `,
                  dd_pfb,
                );
                com.createHtmlElement("span", null, `${pfbLoca} `, dd_pfb);
                dd_pfb.appendChild(newLN_pfb);
              } else {
                localizeProp(pfbLoca, pfbPlayData, dl_pfb);
              }
            }
          } else {
            localizeProp(pfbLoca, pfbPlayData, dl_pfb);
          }
          return prevPfbIndexes;
        }
      }
      function giveActionsPfb(actorsData, dl_pfb, indexes) {
        // UTILISATIONS
        if (actorsData.length > 0) {
          let actorUseI = [];
          let actionI = [];
          let origActI = [];
          for (let index = 0; index < actorsData.length; index++) {
            const element = actorsData[index];
            //répertorier toutes les utilisations de l'objet par les acteurs sur scène
            let found;
            if (element.relatedElementId) {
              found = element.relatedElementId.findIndex(
                (element) => element === actFab,
              );
            } else {
              found = -1;
            }
            if (found !== -1) {
              console.log("found");
              actorUseI.push(index);
              actionI.push(found);
              origActI.push(element.objectContent);
            }
            console.log(actorUseI);
          }
          if (actorUseI.length > 0) {
            com.createHtmlElement(
              "h6",
              null,
              `<span class="material-symbols-rounded">manufacturing</span> Utilisations : `,
              dl_pfb,
            );
            const ul_pfb = com.createHtmlElement("ul", null, null, main);
            for (let index = 0; index < actorUseI.length; index++) {
              const actorI = actorUseI[index];
              const actorP = actorsData[actorI];
              const actionPfb = com.minimizeFirstLetter(
                actorP.relationComment[actionI[index]],
              );
              const li_pfb = com.createHtmlElement("li", null, null, ul_pfb);
              addLink_actor_inModal(li_pfb, origActI[index], actorI, indexes);
              com.createHtmlElement("span", null, ` → ${actionPfb}`, li_pfb);
              attributes = {
                attType: ["class"],
                attValue: ["prefabTarget"],
              };
              com.createHtmlElement("span", attributes, pfbName, li_pfb);
            }
          }
        }
      }
      function pfbscInfo(
        pfbPlayData,
        act,
        sce,
        pt,
        typ,
        pfbActorsData,
        indexes,
      ) {
        if (pfbPlayData !== undefined) {
          let pfbLoca;
          com.createHtmlElement(
            "h5",
            null,
            `${Actdeno_pfb} ${actN_pfb} scène ${sce + 1}, ${pfbpartdeno} ${pt + 1}`,
            main,
          );
          attributes = {
            attType: ["class"],
            attValue: ["dlModal"],
          };
          const dl_pfb = com.createHtmlElement("dl", attributes, null, main);

          if (pfbPlayData !== undefined) {
            if (pfbPlayData.parentId !== undefined) {
              pfbLoca = com.translate_localisation(pfbPlayData.parentId);
              givePrevMovPfb(pfbPlayData, act, sce, pt, typ, pfbLoca, dl_pfb);
            }
          }
          if (pfbActorsData.length > 0) {
            giveActionsPfb(pfbActorsData, dl_pfb, indexes);
          }
        }
      }
      pfbscInfo(pfbPlayData, act, sce, pt, typ, pfbActorsData);
      com.createHtmlElement("hr", null, null, main);
      com.createHtmlElement(
        "h4",
        null,
        "Infos pour l'ensemble de la pièce",
        main,
      );
      function pfbAllInfo() {
        let act0 = 0;
        let sce0 = 0;
        let pt0 = 0;
        let typ0 = "scn";
        let indexes3 = [act0, sce0, pt0, typ0];
        let boolEnd = false;
        function upData(indexes) {
          let data;
          data =
            indexes[3] === "scn"
              ? playData.acts[indexes[0]].scenes[indexes[1]].sceneParts[
                  indexes[2]
                ]
              : playData.acts[indexes[0]].scenes[indexes[1]].sceneTransitions[
                  indexes[2]
                ];
          return data;
        }
        function hitMax(nextPropIndexes) {
          let maxA = playData.acts.length > 0 ? playData.acts.length - 1 : 0;
          let fs = 0;
          //pour ignorer les actes vides
          while (playData.acts[maxA].scenes.length === 0) {
            maxA--;
            fs++;
            if (fs === 30) {
              break;
            }
          }
          let sceA =
            playData.acts[maxA].scenes.length > 0
              ? playData.acts[maxA].scenes.length - 1
              : 0;
          let ptA =
            playData.acts[maxA].scenes[sceA].sceneParts.length > 0
              ? playData.acts[maxA].scenes[sceA].sceneParts.length - 1
              : 0;

          if (
            nextPropIndexes[0] === maxA &&
            nextPropIndexes[1] === sceA &&
            nextPropIndexes[2] === ptA &&
            nextPropIndexes[3] === "scn"
          ) {
            console.log(nextPropIndexes);
            console.log(maxA);
            console.log(sceA);
            console.log(ptA);
            return true;
          } else {
            return false;
          }
        }
        while (boolEnd === false) {
          boolEnd = hitMax(indexes3);
          const scData = upData(indexes3);
          const pfbsD = scData.prefab;
          const actD = scData.actors;
          const pfbD = pfbsD.find((element) => element.objectName === playi);
          let expIndexes = {
            act: indexes3[0],
            sce: indexes3[1],
            pt: indexes3[2],
            typ: indexes3[3],
          };
          pfbscInfo(
            pfbD,
            indexes3[0],
            indexes3[1],
            indexes3[2],
            indexes3[3],
            actD,
            expIndexes,
          );
          indexes3 = nextMapIndexes(
            indexes3[0],
            indexes3[1],
            indexes3[2],
            indexes3[3],
          );
        }
      }
      pfbAllInfo();
      break;
    default:
      com.createHtmlElement(
        "p",
        null,
        "Erreur dans la génération des données demandées, veuillez fermer la fenêtre et réessayer.",
        main,
      );
      break;
  }

  const contents = { headerContent: header, mainContent: main };
  fillDialog(contents, dialogSelectors);
}
export function generateCostumeTable(i, target) {
  parseInt(i);
  let costumeObject = costumesArray[i];
  let name = costumeObject.objectName;
  let content = costumeObject.objectContent;

  const article = com.createHtmlElement("article", null, null, target);
  let attributes = {
    attType: ["open"],
    attValue: ["true"],
  };
  const details = com.createHtmlElement("details", attributes, null, article);
  attributes = {
    attType: ["role", "class"],
    attValue: ["button", "outline"],
  };
  const summary = com.createHtmlElement(
    "summary",
    attributes,
    `<span class="material-symbols-rounded">
dry_cleaning
</span> ${name}`,
    details,
  );

  if (content) {
    attributes = {
      attType: ["class"],
      attValue: ["striped"],
    };
    com.createHtmlElement("hr", null, null, details);
    const table = com.createHtmlElement("table", attributes, null, details);
    const thead = com.createHtmlElement("thead", null, null, table);
    const tr = com.createHtmlElement("tr", null, null, thead);

    com.createHtmlElement(
      "th",
      null,
      `<span class="material-symbols-rounded" title="Élément" aria-label="Élément">apparel</span>`,
      tr,
    );
    com.createHtmlElement(
      "th",
      null,
      `<span class="material-symbols-rounded" title="Partie du corps" aria-label="Partie du corps">accessibility</span>`,
      tr,
    );
    const tbody = com.createHtmlElement("tbody", null, null, table);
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
    updateCostumeElementTable(tbody, content);
    function updateCostumeElementTable(target, costumeElements) {
      if (costumeElements) {
        target.innerHTML = "";
        console.log("cleared");
        let colNumber = 2;
        for (let index = 0; index < costumeElements.length; index++) {
          const category = costumeElements[index];

          if (category.length > 0) {
            let catindex = index;
            let bodyPartName = lookupTable[catindex];
            for (let elIndex = 0; elIndex < category.length; elIndex++) {
              const element = category[elIndex];
              let row = com.addTableRowHtml(target, colNumber);
              row.children[0].innerHTML = element;
              row.children[1].innerHTML = bodyPartName;
            }
          }
        }
      }
    }
  }
}
export function fillDialog(
  contents,
  dialogSelectors,
  boolConfirm,
  confirmFunction,
) {
  const { headerContent, mainContent } = contents;
  const { dialogHtml, headerHtml, mainHtml, footerHtml } = dialogSelectors;
  //reset le contenu du modal avant de le remplir
  headerHtml.innerHTML = "";
  mainHtml.innerHTML = "";
  footerHtml.style.display = "none";

  if (!boolConfirm) {
    //CAS 1 : DIALOG INFORMATIF
    //le bouton de fermeture
    const closeBtnid = "dialogCloseBtn";
    com.addHtmlElement(
      headerHtml,
      "button",
      "aria-label",
      "Close",
      null,
      "id",
      closeBtnid,
      "rel",
      "prev",
    );
    document.getElementById(closeBtnid).addEventListener("click", () => {
      closeDialog();
    });

    //le bouton précédent
    if (history.prefixes.length > 0) {
      const prevBtnid = "dialogPrevBtn";
      com.addHtmlElement(
        headerHtml,
        "button",
        "aria-label",
        "Revenir à la page précédente",
        "arrow_back",
        "id",
        prevBtnid,
        "class",
        googleMaterial + " dialogPrev secondary outline",
        "title",
        "Revenir à la page précédente",
      );
      document.getElementById(prevBtnid).addEventListener("click", () => {
        console.log("clic sur prevDialog");
        prevDialog();
      });
    }
    //gestion du contenu body
    headerHtml.appendChild(headerContent);
    mainHtml.appendChild(mainContent);

    //CAS 2 : DIALOG DEMANDANT CONFIRMATION
  } else {
    //faire reapparaitre footer
    //insérer boutons et fonction en cas de confirm
    return;
  }
}

function cloneCreator(i, type) {
  const body = document.querySelector("body");
  let object;
  switch (type) {
    case "act":
      object = com.addActorIcon(body, i, "plan");
      break;
    case "prp":
      object = com.addProp(i, body, propsArray);
      break;
    case "pfb":
      object = com.addPrefab(i, body);
      break;

    default:
      break;
  }
  return object;
}

//FAIRE LE RESUME DES ACTIONS POUR LA SECTION
function fillDirections() {
  const act = index_currentAct;
  const sce = index_currentScene;
  const pt = index_currentPart;
  const typ = currentPartType;
  const indexes = {
    act: act,
    sce: sce,
    pt: pt,
    typ: typ,
  };
  let data =
    typ === "scn"
      ? playData.acts[act].scenes[sce].sceneParts[pt]
      : playData.acts[act].scenes[sce].sceneTransitions[pt];
  let actorsData = data.actors;
  for (let index = 0; index < actorsData.length; index++) {
    const actor = actorsData[index];
    let filled = fillActor(actor, index, indexes);
    if (filled === true && index < actorsData.length - 1) {
      com.createHtmlElement("hr", null, null, actions);
    }
  }
  function fillActor(actor, playi, indexes) {
    let filled = false;
    const name = actor.actorName;
    const color = actor.color;
    const oi = actor.objectContent;
    const actionList = actor.relationComment;
    let attributes = {
      attType: ["class"],
      attValue: ["dlModal-3"],
    };
    const dl = com.createHtmlElement("dl", attributes, null); // pour les mouvements
    let prevIndexes;
    let prevActorsData;
    let prevActor;
    function header() {
      const h6 = com.createHtmlElement("h6", null, null, actions);
      const link = createNameLinkOutOfDialog(
        name,
        null,
        color,
        "act",
        playi,
        indexes,
      );
      h6.appendChild(link);
    }

    //cherche l'acteur dans le plan précédent
    // if (act !== 0 && sce !== 0 && pt !== 0 && typ !== "scn") {
    prevIndexes = prevMapIndexes(act, sce, pt, typ);

    prevActorsData =
      prevIndexes[3] === "scn"
        ? playData.acts[prevIndexes[0]].scenes[prevIndexes[1]].sceneParts[
            prevIndexes[2]
          ].actors
        : playData.acts[prevIndexes[0]].scenes[prevIndexes[1]].sceneTransitions[
            prevIndexes[2]
          ].actors;
    // }

    if (prevActorsData !== undefined) {
      prevActor = prevActorsData.find(
        (element) => element.objectContent === oi,
      );
    }
    //si acteur trouvé
    let changeDone = false;
    if (prevActor !== undefined) {
      if (
        prevActor.costumeIndex !== actor.costumeIndex ||
        prevActor.characterName !== actor.characterName ||
        prevActor.xRemOrigin !== actor.xRemOrigin
      ) {
        header();
        charaChange(prevActor, actor);
        cosChange(prevActor, actor);
        movement(prevActor, actor);
        changeDone = true;
        filled = true;
      }
    }

    if (actionList !== undefined) {
      if (actionList.length > 0) {
        if (!changeDone) {
          filled = true;
          header();
          actorActions(playi, actor, data, dl);
        } else {
          actorActions(playi, actor, data, dl);
        }
      }
    }
    if (dl.childElementCount > 0) {
      actions.appendChild(dl);
    }
    function charaChange(prevActor, actor) {
      if (prevActor.characterName !== undefined) {
        if (actor.characterName !== undefined) {
          if (prevActor.characterName !== actor.characterName) {
            com.createHtmlElement(
              "dt",
              null,
              `<span class="material-symbols-rounded">change_circle</span> Changement personnage :`,
              dl,
            );
            const prevCh = createCharaLinkOutOfDialog(
              prevActor.characterName,
              indexes,
            );
            const newCh = createCharaLinkOutOfDialog(
              actor.characterName,
              indexes,
            );
            const dd = com.createHtmlElement("dd", null, null, dl);
            dd.appendChild(prevCh);
            com.createHtmlElement("span", null, " → ", dd);
            dd.appendChild(newCh);
          }
        }
      }
    }
    function cosChange(prevActor, actor) {
      if (prevActor.costumeIndex !== undefined) {
        if (actor.costumeIndex !== undefined) {
          if (prevActor.costumeIndex !== actor.costumeIndex) {
            com.createHtmlElement(
              "dt",
              null,
              `<span class="material-symbols-rounded">change_circle</span> Changement tenue : `,
              dl,
            );
            const prevC = createCostumeLinkOutOfDialog(
              prevActor.costumeIndex,
              indexes,
            );
            const C = createCostumeLinkOutOfDialog(actor.costumeIndex, indexes);
            if (C && prevC) {
              const dd = com.createHtmlElement("dd", null, null, dl);
              dd.appendChild(prevC);
              com.createHtmlElement("span", null, " → ", dd);
              dd.appendChild(C);
            }
          }
        }
      }
    }
    function movement(prevActor, actor) {
      if (prevActor.parentId !== undefined) {
        if (actor.parentId !== undefined) {
          if (prevActor.parentId !== actor.parentId) {
            com.createHtmlElement(
              "dt",
              null,
              `<span class="material-symbols-rounded">move_location</span> Déplacement : `,
              dl,
            );
            const dd = com.createHtmlElement("dd", null, null, dl);
            let prvName = com.translate_loca_abrg(prevActor.parentId);
            let prevLN = iconLoc(prevActor.parentId);
            let locName = com.translate_loca_abrg(actor.parentId);
            let LN = iconLoc(actor.parentId);
            dd.appendChild(prevLN);
            com.createHtmlElement("span", null, ` ${prvName} → `, dd);
            com.createHtmlElement("span", null, `${locName} `, dd);
            dd.appendChild(LN);
          }
        }
      }
    }
    function actorActions(playi, actor, data, target) {
      com.createHtmlElement("dt", null, `Actions réalisées :`, target);
      fromActor(actor, data, target);
      function fromActor(actorData, data, target) {
        let attributes = {
          attType: [],
          attValue: [],
        };

        const dd = com.createHtmlElement("dd", null, null, target);
        const ol = com.createHtmlElement("ol", null, null, dd);
        //pour chaque action (minimum verbe nécessaire)
        for (let index = 0; index < actorData.relationComment.length; index++) {
          const element = actorData.relationComment[index];
          attributes = {
            attType: ["class"],
            attValue: ["actionUnit"],
          };
          const li = com.createHtmlElement("li", attributes, null, ol);
          attributes = {
            attType: ["class"],
            attValue: ["actionVerb"],
          };
          //verbe d'action
          com.createHtmlElement(
            "span",
            attributes,
            `${com.minimizeFirstLetter(element)}`,
            li,
          );
          //objet

          if (actorData.relatedElementId[index]) {
            com.createHtmlElement("br", null, null, li);
            let icon;
            let i = actorData.relatedElementId[index];

            let isPrefab = checkPrefab(i);
            if (isPrefab) {
              attributes = {
                attType: ["class"],
                attValue: ["prefabTarget"],
              };
              let pfbIndex = nameToIndex.indexOf(i);
              let placed = data.prefab.findIndex(
                (element) => element.objectName === pfbIndex,
              );

              if (placed !== -1) {
                const pfbLink = createPrefabLinkOutOfDialog(pfbIndex, indexes);
                const spa = com.createHtmlElement("span", attributes, null, li);
                spa.appendChild(pfbLink);
                //LOOKUP TABLE
              } else {
                const name = com.prefab_lookupTable(i, false);
                com.createHtmlElement(
                  "span",
                  attributes,
                  com.minimizeFirstLetter(name),
                  li,
                );
              }
            } else {
              parseInt(i);
              icon = propsArray[i].objectProperties.icon;
              const pi = data.props.findIndex(
                (element) => element.objectContent === i,
              );
              const propLink = createPropLinkOutOfDialog(i, indexes);
              propLink.classList.add("propTarget");

              attributes = {
                attType: ["class"],
                attValue: ["material-symbols-rounded"],
              };
              li.appendChild(propLink);
              const ic = com.createHtmlElement("span", attributes, icon, li);
              ic.style.fontSize = "1rem";
              ic.style.margin = "0 0 0 0.5rem";
            }
          }
          if (actor.relationType[index]) {
            //personne
            com.createHtmlElement("br", null, null, li);
            attributes = {
              attType: ["class"],
              attValue: ["actorTarget"],
            };
            let name;
            let i = actor.relationType[index];
            const spa = com.createHtmlElement("span", attributes, null, li);
            let isPrefab = checkActorPrefab(i);
            if (isPrefab) {
              name = com.actors_lookupTable(i, true); //LOOKUP TABLE
              spa.innerHTML = name;
            } else {
              let placed = data.actors.findIndex(
                (element) => element.objectContent === parseInt(i),
              );
              if (placed !== -1) {
                // const pli = data.actors.findIndex(
                //   (element) => element.objectContent === parseInt(i),
                // );
                const na = data.actors[placed].actorName;
                const co = data.actors[placed].color;
                console.log(placed);

                const nal = createNameLinkOutOfDialog(
                  na,
                  null,
                  co,
                  "act",
                  placed,
                  indexes,
                );
                spa.appendChild(nal);
              } else {
                const name = actorArray[parseInt(i)].actorName;
                const color = actorArray[parseInt(i)].color;
                spa.classList.add(color);
                spa.innerHTML = `${name}`;
              }
            }
          }
          if (actor.bezierBend[index]) {
            com.createHtmlElement("br", null, null, li);
            attributes = {
              attType: ["class"],
              attValue: ["comment"],
            };
            let text = actor.bezierBend[index];
            com.createHtmlElement(
              "span",
              attributes,
              com.minimizeFirstLetter(text),
              li,
            );
          }
        }
      }
      targettingActor(data, oi, dl, playi);
      function targettingActor(data, originalIndex, target, playi) {
        let actionsHtml = [];
        let count = 0;
        for (let index = 0; index < data.actors.length; index++) {
          const actor = data.actors[index];
          const aNam = actor.actorName;
          const aCol = actor.color;
          const stOrAc = originalIndex.toString();
          let found;
          if (actor.relationType !== undefined) {
            found = actor.relationType.findIndex(
              (element) => element === stOrAc,
            );
          } else {
            found = -1;
          }
          if (found !== -1) {
            if (count === 0) {
              com.createHtmlElement("dt", null, `Actions reçues :`, target);
              count++;
            }
            function createSingleAction() {
              const li = com.createHtmlElement("li", null, null);
              const orgI = actor.objectContent;
              const action = actor.relationComment[found];
              const objectI = actor.relatedElementId[found];
              const destI = actor.relationType[found];
              const comI = actor.bezierBend[found];
              const aN = createNameLinkOutOfDialog(
                aNam,
                null,
                aCol,
                "act",
                index,
                indexes,
              );
              li.appendChild(aN);
              com.createHtmlElement("br", null, null, li);
              aN.classList.add("actInit");

              //verbe d'action
              attributes = {
                attType: ["class"],
                attValue: ["actionVerb"],
              };
              com.createHtmlElement("span", attributes, `${action}`, li);
              com.createHtmlElement("br", null, null, li);
              //objet
              if (objectI !== "" && objectI !== undefined) {
                const isPfb = com.checkPrefab(objectI);
                if (isPfb) {
                  attributes = {
                    attType: ["class"],
                    attValue: ["prefabTarget"],
                  };
                  const sp = com.createHtmlElement(
                    "span",
                    attributes,
                    null,
                    li,
                  );
                  const pi = nameToIndex.indexOf(objectI);
                  console.log(data.prefab);

                  const found = data.prefab.findIndex(
                    (element) => element.objectName === pi,
                  );
                  if (found !== -1) {
                    const pfl = createPrefabLinkOutOfDialog(pi, indexes);
                    sp.appendChild(pfl);
                    li.appendChild(sp);
                    com.createHtmlElement("br", null, null, li);
                  } else {
                    const pna = com.prefabPseudoArray[pi];
                    sp.innerHTML = `${pna} (absent du plan)`;
                    com.createHtmlElement("br", null, null, li);
                  }
                } else {
                  let i = parseInt(objectI);
                  const ico = propsArray[i].objectProperties.icon;
                  attributes = {
                    attType: ["class"],
                    attValue: ["material-symbols-rounded"],
                  };
                  com.createHtmlElement("span", attributes, `${ico}`, li);
                  com.createHtmlElement("br", null, null, li);
                  const pi = data.props.findIndex(
                    (element) => element.objectContent === i,
                  );
                  let ln;
                  if (pi !== -1) {
                    ln = createPropLinkOutOfDialog(i, indexes);
                  } else {
                    ln = com.createHtmlElement(
                      "span",
                      null,
                      ` ${propsArray[i].objectName} (absent du plan) `,
                    );
                  }
                  li.appendChild(ln);
                  com.createHtmlElement("br", null, null, li);
                }
              }
              if (destI !== "" && destI !== undefined) {
                let i = parseInt(destI);
                const pi = data.actors.findIndex(
                  (element) => element.objectContent === i,
                );
                attributes = {
                  attType: ["class"],
                  attValue: ["actorTarget"],
                };
                const spT = com.createHtmlElement("span", attributes, null, li);
                const tarL = createNameLinkOutOfDialog(
                  name,
                  null,
                  color,
                  "act",
                  playi,
                  indexes,
                );
                spT.appendChild(tarL);
                com.createHtmlElement("br", null, null, li);
              }
              if (comI !== "" && comI !== undefined) {
                attributes = {
                  attType: ["class"],
                  attValue: ["comment"],
                };
                com.createHtmlElement("span", attributes, comI, li);
              }
              actionsHtml.push(li);
            }
            createSingleAction();
            if (actionsHtml.length > 0) {
              actionsHtml.reverse();
              const dd = com.createHtmlElement("dd", null, null, target);
              const ol = com.createHtmlElement("ol", null, null, dd);
              for (const element of actionsHtml) {
                ol.appendChild(element);
              }
            }
          }
        }
      }
    }
    return filled;
  }
}

function checkPrefab(i) {
  switch (i) {
    case "stool-0":
    case "stool-1":
    case "stool-2":
    case "stool-3":
    case "stool-4":
    case "stool-5":
    case "chair-0":
    case "chair-1":
    case "chair-2":
    case "chair-3":
    case "chair-4":
    case "chair-5":
    case "table":
    case "couch":
      return true;
      break;

    default:
      break;
  }
}
function checkActorPrefab(i) {
  switch (i) {
    case "all":
    case "public":
    case "all":
    case "actors":
      return true;

    default:
      break;
  }
}
