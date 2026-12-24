import * as scenes from "./sceneDescription.js";
import * as main from "./main_plans.js";
import * as common from "./plans_common.js";
import * as prefab from "./prefab.js";
import * as actor from "./plans_actors.js";
import * as prop from "./plans_prop.js";
import * as dialog from "./dialogs.js";

let userName;

const catalog = document.querySelector(".catalog");
const sceneProperties_html = document.getElementById("sceneProperties");
const actorProperties_html = document.getElementById("actorProperties");
const propProperties_html = document.getElementById("propProperties");
const deleteScene_html = document.querySelectorAll(".deleteScene");
const sceneSelection_dropdown = document.getElementById(
  "sceneSelection_dropdown",
);
const saveBtns = document.querySelectorAll(".saveBtn");
const ActChange_html = document.getElementById("ActChange");
const sceneChange_html = document.getElementById("sceneChange");
const sectionChange_html = document.getElementById("sectionChange");
const confirmPartMove_html = document.getElementById("confirmPartMove");
const trans_switch_html = document.getElementById("trans_switch");
const ddArray_html = [
  ActChange_html,
  sceneChange_html,
  sectionChange_html,
  trans_switch_html,
];
const planEditMain = document.getElementById("planEditMain");
const actsTable = document.getElementById("actsTable");
const playScreen = document.getElementById("playScreen");
const playScreenBtn = document.getElementById("playScreenBtn");
const mapPlayName = document.getElementById("mapPlayName");
const lastEdited = document.getElementById("lastEdited");
const newFileBtn = document.getElementById("newFileBtn");
const newFilePrompt = document.getElementById("newFilePrompt");
const toolBar = document.querySelector(".planFooter");
const returnToMap = document.getElementById("returnToMap");
const prompText = document.getElementById("prompText");
const prevScn = document.getElementById("prevScn");
const nextScn = document.getElementById("nextScn");
const planFooter = document.querySelector(".planFooter");
const miniMenu = document.getElementById("miniMenu");
const moveObj_html = document.getElementById("moveObj");
const delObj_html = document.getElementById("delObj");
const deleteScreen_html = document.getElementById("deleteScreen");
const stage = document.querySelector(".stage");

class coordinates {
  constructor(actI, scI, ptI) {
    this.actI = actI;
    this.scI = scI;
    this.ptI = ptI;
  }
}

let targetted_act;
let targetted_scene;
let targetted_section;
let targetted_type;
export let actOrPart;

let selectedObjectType;
let characterArray;
let costumesArray;
let actorArray;
let propsArray;
let playData;
let curPlay_id;
export let index_currentScene;
export let index_currentAct;
export let index_currentPart;
export let currentPartType;
let current_mapData_trs; //encore inutilisé
let current_mapData_scn; //inutilisé
let actorsPlaced;
let propsPlaced;
let prefabsPlaced;

//MOVEOBJECTS
let bool_firstPlacement = false;
let miniMenu_callBack;
let currently_selectedObject;
let currently_selectedObject_type = "";
let currently_selectedObjet_index = 0;
let rotatingObject;
let removeRotation;
let removeMove;
let style = window.getComputedStyle(document.body);
let responsiveMultiplicator;
let remInPixels;
let isMoving = false;
let actorBtnCollection;
let propsBtnCollection;
// let prefabBtnCollection;
let actorsCatalogBtns;
let propsCatalogBtns;
let prefabCatalogBtns;
let angle = 0;
let lastMouse = { clientX: 0, clientY: 0 };
const STEP_REM = 0.25;
const snapToStep = (valRem) => Math.round(valRem / STEP_REM) * STEP_REM;
const remInPx =
  parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

let previousMousePosition = { x: 0, y: 0 };
let currentRotation = 0; // Rotation actuelle en degrés
let mo_cb0;

const cat_act_html = document.getElementById("cat_act");
const cat_prp_html = document.getElementById("cat_prp");

const cat_prefabSlot_html = document.getElementById("cat_prefabSlot");
prefabCatalogBtns = cat_prefabSlot_html.children;

//ACTOR PROPERTIES

// const properties_actor_deselect_html = document.getElementById(
//   "properties_actor_deselect",
// );
const propertiesActorCharacterInput_html = document.getElementById(
  "propertiesActorCharacterInput",
);
const propertiesActorCostumeInput_html = document.getElementById(
  "propertiesActorCostumeInput",
);

const propertiesActorActionComment_html = document.getElementById(
  "propertiesActorActionComment",
);

const propertiesActorCharacterCostumeInput_html = document.getElementById(
  "propertiesActorCharacterCostumeInput",
);
const propertiesActorIconPreview_html = document.getElementById(
  "propertiesActorIconPreview",
);
const propertiesActorName_html = document.querySelectorAll(
  ".propertiesActorName",
);
const propertiesDisplaySelected_html = document.getElementById(
  "propertiesDisplaySelected",
);
//bouton pour ouvrir le menu de créa actions
const propertiesActorNewAction_html = document.getElementById(
  "propertiesActorNewAction",
);
//menu d'édition
const propertiesActorActionMenu_html = document.getElementById(
  "propertiesActorActionMenu",
);
const propertiesActorActionNameInput_html = document.getElementById(
  "propertiesActorActionNameInput",
);
//le switch pour faire basculer en interaction
const propertiesActorInteractionSwitch_html = document.getElementById(
  "propertiesActorInteractionSwitch",
);
// Le menu interactions
const propertiesActorInteractionMenu_html = document.getElementById(
  "propertiesActorInteractionMenu",
);

const pr_toggleObject_html = document.getElementById("pr_toggleObject");
//le dpdown pour les objets placés sur scène
const propertiesActorInteractionObjectInput_html = document.getElementById(
  "propertiesActorInteractionObjectInput",
);
//le dropdown pour les acteurs placés sur scène
const pr_togglePerson_html = document.getElementById("pr_togglePerson");
const propertiesActorInteractionPersonInput_html = document.getElementById(
  "propertiesActorInteractionPersonInput",
);
//bouton annuler création
const propertiesActorInteractionCancel_html = document.getElementById(
  "propertiesActorInteractionCancel",
);
//slots pour mettre les actions créées
const propertiesActorActionSlots_html = document.getElementById(
  "propertiesActorActionSlots",
);

//bouton confirmer création
const propertiesActorInteractionConfirm_html = document.getElementById(
  "propertiesActorInteractionConfirm",
);

const addUrl = document.getElementById("addUrl");
const addUrlConfirm = document.getElementById("addUrlConfirm");
const urlPreview = document.getElementById("urlPreview");
const urlDel = document.getElementById("urlDel");
let textUrl = "";
let prprt_actorClose_FunRecall;
let actProperty_chosenCharacterIndex;
let actProperty_chosenCostumeIndex;
let bool_interMenu = false;
let proper_boolPerson = false;
let proper_boolObject = false;
let callback0;
let callback1;
let callback2;
let callback3;
let callback4;
let callback5;
let callback6;
let callback7;
let callback8;
let callback9;
let callback10;
let callback11;
let callback12;
let winCallbacks = [];
let pathicons = [];
let boolObjProp_Open = false;

const cancelNewMap_html = document.getElementById("cancelNewMap");
const confirmNewMap_html = document.getElementById("confirmNewMap");
const newFilePrompt_html = document.getElementById("newFilePrompt");
const mapTypeForm_html = document.getElementById("newMapType");
const copyPlan_html = document.getElementById("copyPlan");

let boolCopyPlan = false;

function addNewMap(indexes) {
  let curPlan;
  let block;

  if (boolCopyPlan) {
    if (currentPartType === "scn") {
      curPlan =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
          index_currentPart
        ];
    } else {
      curPlan =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions[index_currentPart];
    }
    block = structuredClone(curPlan);
    for (let index = 0; index < block.actors.length; index++) {
      const actor = block.actors[index];
      actor.relatedElementId = undefined;
      actor.relationComment = undefined;
      actor.relationType = undefined;
      actor.bezierBend = undefined;
    }
    boolCopyPlan = false;
    copyPlan_html.checked = false;
  } else {
    //reset les actions
    block = newDataBlock();
  }
  switch (indexes.create) {
    case "act":
      const act = newActWithDataBlock();
      newFileIndexes.act++;
      playData.acts.splice(indexes.act, 0, act);
      playData.acts[indexes.act].scenes[0].sceneParts.splice(0, 1, block);
      //mettre à jour le méta
      playData.playMetadata.actNum++;

      break;
    case "sce":
      const sce = newSceneWithDataBlock();
      newFileIndexes.sce++;
      playData.acts[indexes.act].scenes.splice(indexes.sce, 0, sce);
      playData.acts[indexes.act].scenes[indexes.sce].sceneParts.splice(
        0,
        1,
        block,
      );
      break;
    default:
      if (indexes.typ === "scn") {
        newFileIndexes.pt++;
        playData.acts[indexes.act].scenes[indexes.sce].sceneParts.splice(
          indexes.pt,
          0,
          block,
        );
      } else {
        if (currentPartType === "scn") {
          //l'index pt actuel ne sera pas bon car il correspond à scn, donc push et prendre le dernier index
          playData.acts[indexes.act].scenes[indexes.sce].sceneTransitions.push(
            block,
          );
          indexes.pt =
            playData.acts[indexes.act].scenes[indexes.sce].sceneTransitions
              .length - 1;
        } else {
          //l'index actuel est correct
          newFileIndexes.pt++;
          playData.acts[indexes.act].scenes[
            indexes.sce
          ].sceneTransitions.splice(indexes.pt, 0, block);
        }
      }
      break;
  }

  //update current values to correspond to what just has been created and point towards it
  index_currentAct = indexes.act;
  index_currentScene = indexes.sce;
  index_currentPart = indexes.pt;
  currentPartType = indexes.typ;
  //refresh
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

  //confirm btn
  confirmNewMap_html.disabled = true;
  mapTypeForm_html.reset();
  //UPDATE CUR SCENE PART
}

function newDataBlock() {
  const today = common.fetchNewDate();
  let authors = [];
  const currentAuthor = userName;
  authors.push(userName);
  let meta = new scenes.scenePartMetaData(today, currentAuthor);
  const newScenePart = new scenes.scenePartData(meta);
  return newScenePart;
}
function newActWithDataBlock() {
  let map = newDataBlock();
  const scene = new scenes.scene();
  scene.sceneParts.push(map);
  const act = new scenes.scenesArray();
  act.scenes.push(scene);
  return act;
}
function newSceneWithDataBlock() {
  let map = newDataBlock();
  const scene = new scenes.scene();
  scene.sceneParts.push(map);
  return scene;
}

let newFileIndexes = {
  act: 0,
  sce: 0,
  pt: 0,
  typ: "scn",
  create: "",
};

mapTypeForm_html.addEventListener("change", (e) => {
  //reset
  newFileIndexes = {
    act: index_currentAct,
    sce: index_currentScene,
    pt: index_currentPart,
    typ: "scn",
    create: "",
  };
  confirmNewMap_html.disabled = false;
  const data = new FormData(mapTypeForm_html);
  for (const entry of data) {
    switch (entry[1]) {
      case "scn":
        newFileIndexes.typ = entry[1];

        break;
      case "trs":
        newFileIndexes.typ = entry[1];
        break;
      //ADD NEW PART
      case "sce":
        newFileIndexes.pt = 0;
        newFileIndexes.create = entry[1];
        // newFileIndexes.typ = "scn";
        break;
      //ADD NEW SCENE + NEW PART
      case "act":
        newFileIndexes.sce = 0;
        newFileIndexes.pt = 0;
        newFileIndexes.create = entry[1];
        // newFileIndexes.typ = "scn";
        //ADD NEW SCENES ARRAY + NEW SCENE + NEW PART
        break;
      default:
        break;
    }
  }
});

export function loadMapPart(aci, sci, spi, typ) {
  updateMenu();
  updatePropertyPanel(null);
  loadMap(aci, sci, spi, typ);
}

function loadMap(aci, sci, spi, typ) {
  //actualiser les valeurs si elles sont données par autre chose que les index usuels
  index_currentAct = aci;
  index_currentScene = sci;
  index_currentPart = spi;
  currentPartType = typ;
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
  if (prefabsPlaced.length > 0) {
    let notCreated = false;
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

      for (let oi = 0; oi < prefab.prefabPseudoArray.length; oi++) {
        let id = `pfb${oi}-plan`;
        let icon = document.getElementById(id);
        //vérifie si elles sont déjà placées dans le DOM
        if (icon) {
          //assiocier si trouvée
          if (parseInt(icon.dataset.index) === originalIndex) {
            placedPrefabElement = icon;
            notCreated = true;
          }
        }
      }
      //sinon
      if (!placedPrefabElement) {
        //créer une nouvelle icône
        placedPrefabElement = cloneCreator(originalIndex, "pfb");
      }
      //placer l'élément sur le plan
      parent.appendChild(placedPrefabElement);
      Object.assign(placedPrefabElement.style, {
        position: "absolute",
        zIndex: "97", // en priorité minimum
        transform: `rotate(${angle}deg)`, // Centre le clone sur la pointe du curseur
        left: left,
        top: top,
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
      if (!notCreated) {
        function objectFunSelect(e) {
          prprt_actorClose_FunRecall = selectObject(e, type);
          placedPrefabElement.removeEventListener("click", objectFunSelect);
        }
        placedPrefabElement.addEventListener("click", objectFunSelect);
      }
    }
  }
  for (let i = 0; i < prefab.prefabPseudoArray.length; i++) {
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
    let notCreated = false;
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
          if (parseInt(icon.dataset.index) === originalId) {
            placedPropIcon = document.getElementById(id);
            notCreated = true;
          }
        }
      }
      if (!placedPropIcon) {
        placedPropIcon = cloneCreator(originalId, "prp");
      }
      parent.appendChild(placedPropIcon);
      Object.assign(placedPropIcon.style, {
        position: "absolute",
        zIndex: "98", // priorité entre pfb et act
        transform: `rotate(${angle}deg)`, // Centre le clone sur la pointe du curseur
        left: left,
        top: top,
      });
      let type = "prp";
      if (!notCreated) {
        function objectFunSelect(e) {
          prprt_actorClose_FunRecall = selectObject(e, type);
          placedPropIcon.removeEventListener("click", objectFunSelect);
        }
        placedPropIcon.addEventListener("click", objectFunSelect);
      }
    }
  }
  for (let i = 0; i < propsArray.length; i++) {
    const propPlai = propsPlaced.find((element) => element.objectContent === i);
    if (!propPlai) {
      let id = `prp${i}-plan`;
      let icon = document.getElementById(id);
      if (icon) {
        icon.remove();
      }
    }
  }

  //Placement des actors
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
      let notCreated = false;
      //cherche correspondance parmi les icones possibles
      for (let index = 0; index < actorArray.length; index++) {
        const ac = actorArray[index];
        let id = `act${index}-plan`;
        let icon = document.getElementById(id);
        //vérifie si elles sont déjà placées dans le DOM
        if (icon) {
          if (icon.dataset.internalid === internalid) {
            //si oui vérifier si elle correspond à la donnée de map
            //l'associer
            placedActorIcon = document.getElementById(id);
            notCreated = true;
          }
        }
      }
      //si pas trouvé
      if (!placedActorIcon) {
        //sinon créer une icone exprès

        placedActorIcon = common.addActorIcon(
          document.body,
          originalId,
          "plan",
        );
      }
      //placer event listener
      //Risque = si le parent est le même ???
      parent.appendChild(placedActorIcon);
      //mettre à jour les coordonnées de l'objet
      Object.assign(placedActorIcon.style, {
        position: "absolute",
        zIndex: "99", // S'assure que le clone passe au-dessus de tout
        transform: `rotate(${angle}deg)`, // Centre le clone sur la pointe du curseur
        left: left,
        top: top,
      });
      //met à jour l'élément enfant
      const invAngle = -angle;
      placedActorIcon.firstElementChild.firstElementChild.style.transform = `rotate(${invAngle}deg)`;
      let type = "act";

      if (!notCreated) {
        function objectFunSelect(e) {
          prprt_actorClose_FunRecall = selectObject(e, type);
          placedActorIcon.removeEventListener("click", objectFunSelect);
        }
        placedActorIcon.addEventListener("click", objectFunSelect);
      }
    }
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

  updateCatalog(actorsCatalogBtns, propsCatalogBtns, prefabCatalogBtns);
}

confirmNewMap_html.addEventListener("click", () => {
  addNewMap(newFileIndexes);
  newFilePrompt.style.display = "none";
  activateSaveBtns();
  checkBoundaries();
  prompText.innerHTML = "Plan créé";
  prompText.style.display = "block";
  setTimeout(() => {
    prompText.style.display = "none";
  }, 2500);
  //ajouter sauvegarde active
});

newFileBtn.addEventListener("click", () => {
  newFilePrompt.style.display = "block";
});

cancelNewMap_html.addEventListener("click", () => {
  newFilePrompt.style.display = "none";
});

copyPlan_html.addEventListener("change", () => {
  boolCopyPlan = boolCopyPlan ? false : true;
});

for (const element of saveBtns) {
  element.addEventListener("click", () => {
    savePlanInDB();
  });
}

for (const element of deleteScene_html) {
  element.addEventListener("click", () => {
    modalPtDelete();
  });
}

function goToPlayMenu() {
  planEditMain.style.display = "none";
  toolBar.style.display = "none";
  mapPlayName.style.display = "none";
  playScreen.style.display = "block";
  actsTable.style.display = "block";
}
function goToMapEditor() {
  planEditMain.style.display = "grid";
  toolBar.style.display = "block";
  mapPlayName.style.display = "block";
  playScreen.style.display = "none";
  actsTable.style.display = "none";
}

playScreenBtn.addEventListener("click", () => {
  goToPlayMenu();
  returnToMap.style.display = "block";
});

returnToMap.addEventListener("click", () => {
  goToMapEditor();
  returnToMap.style.display = "none";
});

confirmPartMove_html.addEventListener("click", () => {
  const origin = {
    actI: index_currentAct,
    scI: index_currentScene,
    ptI: index_currentPart,
    type: currentPartType,
  };

  const destination = {
    actIdest: targetted_act,
    scIdest: targetted_scene,
    ptIdest: targetted_section,
    typeDest: targetted_type,
  };
  sceneMover(origin, destination);
  index_currentAct = targetted_act;
  index_currentScene = targetted_scene;
  index_currentPart = targetted_section;
  currentPartType = targetted_type;
  updateMenu();
  confirmPartMove_html.disabled = true;
  activateSaveBtns();
});

export function launchProperties() {
  characterArray = main.characterArray;
  costumesArray = main.costumesArray;
  actorArray = main.actorArray;
  propsArray = main.propsArray;
}

function copyActorToPlayData(i) {
  let actorToCopy = { ...actorArray[i] };
  let destination;
  if (currentPartType === "scn") {
    destination =
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
        index_currentPart
      ].actors;
  } else {
    destination =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions[index_currentPart].actors;
  }

  destination.push(actorToCopy);
}
function copyPropToPlayData(i) {
  let propToCopy = { ...propsArray[i] };
  let destination;
  if (currentPartType === "scn") {
    destination =
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
        index_currentPart
      ].props;
  } else {
    destination =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions[index_currentPart].props;
  }
  destination.push(propToCopy);
}

function copyPfbToPlayData(i) {
  let pfbToCopy = { ...prefab.addPfbData(i) };
  let destination;
  if (currentPartType === "scn") {
    destination =
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
        index_currentPart
      ].prefab;
  } else {
    destination =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions[index_currentPart].prefab;
  }
  destination.push(pfbToCopy);
}

export function importPlayData() {
  userName = scenes.userName;
  playData = scenes.playData;
  updatePropertyPanel(null);
  curPlay_id = scenes.curPlay_id;
  index_currentAct = scenes.index_currentAct;
  index_currentScene = scenes.index_currentScene;
  index_currentPart = scenes.index_currentPart;
  currentPartType = scenes.currentPartType;

  //NEW FILE DEFAULT
  newFileIndexes = {
    act: index_currentAct,
    sce: index_currentScene,
    pt: index_currentPart,
    typ: "scn",
    create: "",
  };
  current_mapData_scn =
    playData.acts[index_currentAct].scenes[index_currentScene].sceneParts;

  //TARGETTED SET DEFAULT
  targetted_type = currentPartType;
  targetted_act = index_currentAct;
  targetted_scene = index_currentScene;
  targetted_section = index_currentPart;
  actorBtnCollection = actor.cat_act_export;
  //CHILDREN POUR AVOIR LA COLLECTION
  actorsCatalogBtns = actorBtnCollection.children;
  propsBtnCollection = prop.cat_prp_export;
  propsCatalogBtns = propsBtnCollection.children;

  function addListenersToActorBtnInCatalog() {
    if (main.actorArray !== undefined) {
      actorArray = main.actorArray.slice(); //copie indépendante
      for (const element of actorsCatalogBtns) {
        element.addEventListener("click", (e) => {
          const i = element.dataset.index;
          element.disabled = true;
          copyActorToPlayData(i);
          const cloneAct = cloneCreator(i, "act");
          bool_firstPlacement = true;
          removeMove = moveObject(cloneAct, "act");
          activateSaveBtns();
        });
      }
    }
  }
  addListenersToActorBtnInCatalog();
  function addListenersToPropBtnInCatalog() {
    if (main.propsArray !== undefined) {
      propsArray = main.propsArray.slice();
      for (const element of propsCatalogBtns) {
        element.addEventListener("click", (e) => {
          const i = parseInt(element.dataset.index);
          element.disabled = true;
          copyPropToPlayData(i);
          const clonePrp = cloneCreator(i, "prp");
          bool_firstPlacement = true;
          removeMove = moveObject(clonePrp, "prp");
          activateSaveBtns();
        });
      }
    }
  }
  addListenersToPropBtnInCatalog();
  function addListenersToPrefabBtnInCatalog() {
    for (const element of prefabCatalogBtns) {
      element.addEventListener("click", () => {
        const i = parseInt(element.value);

        element.disabled = true;
        copyPfbToPlayData(i);
        const clonePfb = cloneCreator(i, "pfb");
        bool_firstPlacement = true;
        removeMove = moveObject(clonePfb, "pfb");
      });
    }
  }
  addListenersToPrefabBtnInCatalog();
  updateMenu();
  launchDDListeners();
  urlListeners();
  updateCatalog(actorsCatalogBtns, propsCatalogBtns, prefabCatalogBtns);
  toolBar.style.display = "block";
  trans_switch_html.checked = currentPartType === "scn" ? false : true;
  sceneSelection_dropdown.addEventListener("change", function () {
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
}

//SCENE PROPERTIES

function launchDDListeners() {
  ddArray_html.forEach((element) => {
    element.addEventListener("change", (e) => {
      switch (e.target) {
        case ActChange_html:
          targetted_act = parseInt(e.target.value);
          updateChangeDropdowns(
            targetted_act,
            targetted_scene,
            targetted_section,
            targetted_type,
          );
          confirmPartMove_html.disabled = false;
          break;
        case sceneChange_html:
          targetted_scene = parseInt(e.target.value);
          updateChangeDropdowns(
            targetted_act,
            targetted_scene,
            targetted_section,
            targetted_type,
          );
          confirmPartMove_html.disabled = false;
          break;
        case sectionChange_html:
          targetted_section = parseInt(e.target.value);

          updateChangeDropdowns(
            targetted_act,
            targetted_scene,
            targetted_section,
            targetted_type,
          );
          confirmPartMove_html.disabled = false;
          break;
        case trans_switch_html:
          targetted_type = targetted_type === "scn" ? "trs" : "scn";
          confirmPartMove_html.disabled = false;
          break;
        default:
          break;
      }
    });
  });
}
function updateChangeDropdowns(
  index_currentAct,
  index_currentScene,
  index_currentPart,
  currentPartType,
) {
  ActChange_html.innerHTML = "";
  sceneChange_html.innerHTML = "";
  sectionChange_html.innerHTML = "";

  let attributes = {
    attType: [],
    attValue: [],
  };
  let partName;
  let actOption;
  let sceneOption;
  actOrPart = "Partie";
  if (!playData.playMetadata.actDenominationType) {
    actOrPart = "Acte";
  }
  //ACT
  for (let actIndex = 0; actIndex < playData.acts.length; actIndex++) {
    const act = playData.acts[actIndex];
    const actNumber = common.intToRoman(actIndex + 1);
    partName = `${actOrPart} ${actNumber}`;

    if (index_currentAct === actIndex) {
      attributes = {
        attType: ["selected", "value"],
        attValue: ["true", actIndex],
      };
    } else {
      attributes = {
        attType: ["value"],
        attValue: [actIndex],
      };
    }
    actOption = common.createHtmlElement(
      "option",
      attributes,
      partName,
      ActChange_html,
    );
    //SCENE
    //ne montrer dans le dpdwn que les scènes de l'acte concerné
    if (index_currentAct === actIndex) {
      //si l'indice scène est supérieur, le ramener à la valeur max du tableau
      if (index_currentScene > act.scenes.length) {
        index_currentScene = act.scenes.length;
      }
      for (let sceneIndex = 0; sceneIndex < act.scenes.length; sceneIndex++) {
        const scene = act.scenes[sceneIndex];
        if (
          index_currentAct === actIndex &&
          index_currentScene === sceneIndex
        ) {
          attributes = {
            attType: ["selected", "value"],
            attValue: ["true", sceneIndex],
          };
        } else {
          attributes = {
            attType: ["value"],
            attValue: [sceneIndex],
          };
        }
        partName = `Scène ${sceneIndex + 1}`;
        sceneOption = common.createHtmlElement(
          "option",
          attributes,
          partName,
          sceneChange_html,
        );

        //PART
        //ne montrer dans le dd que les parties de la scène concernée
        if (index_currentScene === sceneIndex && currentPartType === "scn") {
          if (index_currentPart > scene.sceneParts.length) {
            index_currentPart = act.scenes.length;
          }
          for (let spartI = 0; spartI < scene.sceneParts.length; spartI++) {
            const section = scene.sceneParts[spartI];
            partName = `section ${spartI + 1}`;
            //just 1 part
            if (scene.sceneParts.length > 1) {
              sectionChange_html.disabled = false;
            } else {
              sectionChange_html.disabled = true;
            }
            if (
              index_currentAct === actIndex &&
              index_currentScene === sceneIndex &&
              index_currentPart === spartI
            ) {
              attributes = {
                attType: ["selected", "value"],
                attValue: ["true", spartI],
              };
            } else {
              attributes = {
                attType: ["value"],
                attValue: [spartI],
              };
            }
            const optionSection = common.createHtmlElement(
              "option",
              attributes,
              partName,
              sectionChange_html,
            );
          }
        }
        //TRANS
        if (index_currentScene === sceneIndex && currentPartType === "trs") {
          for (
            let tpartI = 0;
            tpartI < scene.sceneTransitions.length;
            tpartI++
          ) {
            const actNumber = common.intToRoman(actIndex + 1);
            let partName;
            const transition = scene.sceneTransitions[tpartI];
            if (scene.sceneTransitions.length > 1) {
              partName = `Transition ${tpartI + 1}`;
              sectionChange_html.disabled = false;
            } else {
              sectionChange_html.disabled = true;
              partName = `Transition`;
            }
            if (
              index_currentAct === actIndex &&
              index_currentScene === sceneIndex &&
              index_currentPart === tpartI
            ) {
              attributes = {
                attType: ["selected", "value"],
                attValue: ["true", tpartI],
              };
            } else {
              attributes = {
                attType: ["value"],
                attValue: [tpartI],
              };
            }
            const optionTransition = common.createHtmlElement(
              "option",
              attributes,
              partName,
              sectionChange_html,
            );
          }
        }
      }
    }
  }
}
function sceneMover(origin, destination) {
  const { actI, scI, ptI, type } = origin;
  const { actIdest, scIdest, ptIdest, typeDest } = destination;
  let sceneToMove;
  if (type === "trs") {
    sceneToMove = playData.acts[actI].scenes[scI].sceneTransitions[ptI];
    if (playData.acts[actI].scenes[scI].sceneTransitions.length > 1) {
      playData.acts[actI].scenes[scI].sceneTransitions.splice(ptI, 1);
    } else if (playData.acts[actI].scenes[scI].sceneParts.length > 0) {
      // s'il reste des scènes, réinjecter une transition
      let indexes = {
        act: actI,
        sce: scI,
        pt: ptI,
        typ: "trs",
      };
      playData.acts[actI].scenes[scI].sceneTransitions.splice(ptI, 1);
      addNewMap(indexes);
    } else {
      //sinon supprime toute la scène
      playData.acts[actI].scenes.splice(scI, 1);
    }
  } else {
    sceneToMove = playData.acts[actI].scenes[scI].sceneParts[ptI];
    if (playData.acts[actI].scenes[scI].sceneParts[ptI].length > 1) {
      playData.acts[actI].scenes[scI].sceneParts.splice(ptI, 1);
    } else if (playData.acts[actI].scenes[scI].sceneTransitions.length > 0) {
      //vérifier qu'il y a des transitions, si oui, créer un fichier vide
      let indexes = {
        act: actI,
        sce: scI,
        pt: ptI,
        typ: "scn",
      };
      playData.acts[actI].scenes[scI].sceneParts.splice(ptI, 1);
      addNewMap(indexes);
    } else {
      //supprime toute la scène car il n'y a ni trs ni scn
      playData.acts[actI].scenes.splice(scI, 1);
    }
  }

  if (typeDest === "trs") {
    playData.acts[actIdest].scenes[scIdest].sceneTransitions.splice(
      ptIdest,
      0,
      sceneToMove,
    );
  } else {
    playData.acts[actIdest].scenes[scIdest].sceneParts.splice(
      ptIdest,
      0,
      sceneToMove,
    );
  }
}

function getUrlData() {
  let metadata;
  if (currentPartType === "trs") {
    metadata =
      playData.acts[index_currentAct].scenes[index_currentScene]
        .sceneTransitions[index_currentPart].metaData.textUrl;
  } else {
    metadata =
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
        index_currentPart
      ].metaData.textUrl;
  }

  return metadata;
}

function urlListeners() {
  let stored = getUrlData();
  if (stored) {
    urlPreview.innerHTML = `<a href="${stored}" target="_blank" rel="noopener noreferrer">Accès au texte <span class="material-symbols-rounded">open_in_new</span></a>`;
    addUrlConfirm.value = "Mettre à jour";
    urlDel.disabled = false;
  }
  addUrl.addEventListener("input", (e) => {
    textUrl = e.target.value;
    if (textUrl !== "") {
      addUrlConfirm.disabled = false;
      addUrl.setAttribute("aria-invalid", "false");
    } else {
      addUrl.removeAttribute("aria-invalid");
      addUrlConfirm.disabled = true;
    }
  });

  urlDel.addEventListener("click", () => {
    if (currentPartType === "trs") {
      playData.acts[index_currentAct].scenes[
        index_currentScene
      ].sceneTransitions[index_currentPart].metaData.textUrl = "";
    } else {
      playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
        index_currentPart
      ].metaData.textUrl = "";
    }
    urlPreview.innerHTML = "";
    urlDel.disabled = true;
    activateSaveBtns();
  });

  addUrlConfirm.addEventListener("click", () => {
    let cleanUrl = textUrl.trim();
    let httpsUrl = /^https?:\/\//i.test(cleanUrl)
      ? cleanUrl
      : `https://${cleanUrl}`;

    let metadata;
    if (currentPartType === "trs") {
      metadata =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions[index_currentPart].metaData;
    } else {
      metadata =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
          index_currentPart
        ].metaData;
    }

    metadata.textUrl = httpsUrl;

    addUrl.value = "";
    addUrl.removeAttribute("aria-invalid");
    urlDel.disabled = false;
    addUrlConfirm.value = "Mettre à jour";
    activateSaveBtns();
    urlPreview.innerHTML = `<a href="${httpsUrl}" target="_blank" rel="noopener noreferrer">Accès au texte <span class="material-symbols-rounded">open_in_new</span></a>`;
  });
}

function modalPtDelete() {
  let transOrSect = currentPartType === "trs" ? "transition" : "section";
  let actN =
    actOrPart === "Acte"
      ? common.intToRoman(index_currentAct + 1)
      : index_currentAct + 1;
  const title = `<h2>Supprimer ce plan </h2>?`;
  const content = `<p>Ce plan est actuellement associé à : ${actOrPart} ${actN}, scène ${index_currentScene + 1} – ${transOrSect} ${index_currentPart + 1}</p><p>La suppression sera définitive une fois la sauvegarde effectuée. Confirmer ?</p>`;
  common.addModal(title, content, scenePtDelete);
}
function scenePtDelete() {
  const actI = index_currentAct;
  const scI = index_currentScene;
  const ptI = index_currentPart;
  const type = currentPartType;

  let data;
  if (type === "trs") {
    data = playData.acts[actI].scenes[scI].sceneTransitions;
  } else {
    data = playData.acts[actI].scenes[scI].sceneParts;
  }
  if (data.length > 1) {
    data.splice(ptI, 1);
  } else if (type === "trs") {
    data.splice(ptI, 1);
  } else if (type === "scn") {
    //supprimer toute la scène
    data = playData.acts[actI].scenes;
    data.splice(scI, 1);
    index_currentScene--;
  }
  // checkBoundaries();
  if (prevScn.disabled === false) {
    if (data.length > ptI) {
      loadMapPart(
        index_currentAct,
        index_currentScene,
        index_currentPart,
        currentPartType,
      );
    } else {
      prevMap();
    }
  } else if (prevScn.disabled === true && nextScn.disabled === false) {
    if (data.length > ptI) {
      loadMapPart(
        index_currentAct,
        index_currentScene,
        index_currentPart,
        currentPartType,
      );
    } else {
      nextMap();
    }
  } else if (prevScn.disabled === true && nextScn.disabled === true) {
    let indexes = {
      act: index_currentAct,
      sce: index_currentScene,
      pt: index_currentPart,
      typ: "scn",
      create: "",
    };
    addNewMap(indexes);
  }
  updateMenu();
  activateSaveBtns();
  loadMapPart(
    index_currentAct,
    index_currentScene,
    index_currentPart,
    currentPartType,
  );
}

//BARRE INFERIEURE NAVIGATION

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
          const element = playData.acts[index];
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
      checkBoundaries();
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
      checkBoundaries();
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
            } else {
              //sinon, trouve l'index max des scpts et affecte-la
              let scpt =
                playData.acts[index_currentAct].scenes[index_currentScene]
                  .sceneParts;
              index_currentPart = scpt.length - 1;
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

        if (trans.length > 0) {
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
}
function checkBoundaries() {
  checkInfBoundary();
  checkSupBoundary();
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
  let varAct = playData.playMetadata.actDenominationType;
  if (!varAct) {
    actOrPart = "Acte";
  }
  //pour chaque acte
  for (let actIndex = 0; actIndex < playData.acts.length; actIndex++) {
    //créer optgroup Acte
    const act = playData.acts[actIndex];
    if (actIndex > 0) {
      common.createHtmlElement("hr", null, null, sceneSelection_dropdown);
    }
    let actNumber;
    if (!varAct || varAct === undefined) {
      actNumber = common.intToRoman(actIndex + 1);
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
      const sceneOptgroup = common.createHtmlElement(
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
        const option = common.createHtmlElement(
          "option",
          attributes,
          partName,
          sceneOptgroup,
        );
      }
      // value++;
      //pour chaque transition
      for (let tpartI = 0; tpartI < scene.sceneTransitions.length; tpartI++) {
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
        const option = common.createHtmlElement(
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

//SAUVEGARDE

function savePlanInDB() {
  async function PUTPlaydata(playdata, id) {
    const token = localStorage.getItem("token");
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
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const result = await response.json();
    return result;
  }
  PUTPlaydata(playData, scenes.curPlay_id);
  const promptWin = document.getElementById("promptWin");
  deactivateSaveBtns();
  prompText.innerHTML = "Données sauvegardées";
  promptWin.style.display = "block";
  scenes.generateAllTables();
  setTimeout(() => {
    promptWin.style.display = "none";
  }, 2500);
}

function activateSaveBtns() {
  for (const element of saveBtns) {
    element.disabled = false;
  }
}
function deactivateSaveBtns() {
  for (const element of saveBtns) {
    element.disabled = true;
  }
}

//MAJ

//MAJ DE TOUT LE MENU A CHAQUE CHANGEMENT DE CARTE
export function updateMenu() {
  updateSceneSelectionDropdown();
  updateChangeDropdowns(
    index_currentAct,
    index_currentScene,
    index_currentPart,
    currentPartType,
  );
  checkSupBoundary();
  checkInfBoundary();
  mapPlayName.style.display = "block";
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
  const readabledate = common.convertDateInFr(date, true);

  lastEdited.innerHTML = `Dernière modification : ${readabledate} par ${lastAuthor}`;
}

export function updatePropertyPanel(selectedObjectType) {
  switch (selectedObjectType) {
    case "act":
      actorProperties_html.style.display = "block";
      sceneProperties_html.style.display = "none";
      propProperties_html.style.display = "none";
      selectedObjectType = "act";
      break;
    case "prp":
      actorProperties_html.style.display = "none";
      sceneProperties_html.style.display = "none";
      propProperties_html.style.display = "block";
      selectedObjectType = "prp";
      break;

    default:
      actorProperties_html.style.display = "none";
      sceneProperties_html.style.display = "block";
      propProperties_html.style.display = "none";
      selectedObjectType = null;
      break;
  }
}

//PROPERTIES

function findCorrespondingArray(type) {
  let array;
  switch (type) {
    case "act":
      array = actorsPlaced;
      break;
    case "prp":
      array = propsPlaced;
      break;
    case "pfb":
      array = prefabsPlaced;
      break;

    default:
      break;
  }
  return array;
}

function loadActorProperties(i, type) {
  //i est l'index dans le tableau des ACTEURS PLACES
  propertiesActorCharacterInput_html.innerHTML = "";
  propertiesActorCostumeInput_html.innerHTML = "";
  propertiesActorCharacterCostumeInput_html.innerHTML = "";
  propertiesActorIconPreview_html.innerHTML = "";
  propertiesActorName_html.innerHTML = "";
  propertiesDisplaySelected_html.innerHTML = "";
  //RETIRER LES PRECEDENTS LISTENERS

  let array = findCorrespondingArray(type);
  let data = array[i];
  let internalId = data.objectName;
  let actorName = data.actorName;

  for (const element of propertiesActorName_html) {
    element.innerText = actorName;
  }

  let resDataIndex = actorArray.findIndex(
    (element) => element.objectName === internalId,
  );
  common.addActorIcon(
    propertiesActorIconPreview_html,
    resDataIndex,
    "properties",
  );

  let defaultCharacter_index = parseInt(data.characterName);

  actProperty_chosenCharacterIndex = data.characterName;
  let costumeIndex = data.costumeIndex;

  //Construit le dropdown des personnages
  let attributes = {
    attType: [],
    attValue: [],
  };
  for (let index = 0; index < characterArray.length; index++) {
    const element = characterArray[index];
    if (index === 0) {
      attributes = {
        attType: ["value"],
        attValue: [""],
      };
      common.createHtmlElement(
        "option",
        attributes,
        "Non défini",
        propertiesActorCharacterInput_html,
      );
    }
    if (element.deleteFlag === false) {
      let name = element.characterName;
      if (defaultCharacter_index !== undefined) {
        if (index === defaultCharacter_index) {
          attributes = {
            attType: ["selected", "value"],
            attValue: ["true", index],
          };
        } else {
          attributes = {
            attType: ["value"],
            attValue: [index],
          };
        }
      } else {
        attributes = {
          attType: ["value"],
          attValue: [index],
        };
      }

      common.createHtmlElement(
        "option",
        attributes,
        name,
        propertiesActorCharacterInput_html,
      );
    }
  }

  //Dropdown de tous les costumes
  for (let index = 0; index < costumesArray.length; index++) {
    const element = costumesArray[index];
    //ajouter au début du dpd une option "aucun"
    if (index === 0) {
      attributes = {
        attType: ["value"],
        attValue: ["null"],
      };
      common.createHtmlElement(
        "option",
        attributes,
        "Aucune",
        propertiesActorCostumeInput_html,
      );
    }
    if (element.deleteFlag === false) {
      let name = element.objectName;

      if (costumeIndex !== undefined) {
        if (costumeIndex === index) {
          attributes = {
            attType: ["selected", "value"],
            attValue: ["true", index],
          };
        } else {
          attributes = {
            attType: ["value"],
            attValue: [index],
          };
        }
      } else {
        attributes = {
          attType: ["value"],
          attValue: [index],
        };
      }

      common.createHtmlElement(
        "option",
        attributes,
        name,
        propertiesActorCostumeInput_html,
      );
    }
  }
  //rafraichit ou construit le dropdown des costumes du personnage
  function updateCharacterCostumesDrop() {
    //si index perso choisi
    propertiesActorCharacterCostumeInput_html.innerHTML = "";
    if (actProperty_chosenCharacterIndex !== undefined) {
      //costumes du personnage
      let boolSomethingSelected = false;
      for (let index = 0; index < costumesArray.length; index++) {
        const element = costumesArray[index];
        //ajouter au début du dpd une option "aucun"
        if (index === 0) {
          attributes = {
            attType: ["value"],
            attValue: ["null"],
          };
          common.createHtmlElement(
            "option",
            attributes,
            "Aucune",
            propertiesActorCharacterCostumeInput_html,
          );
        }
        if (element.deleteFlag === false) {
          let name = element.objectName;
          //seulement les tenues du personnage
          if (actProperty_chosenCharacterIndex === element.parentId) {
            if (costumeIndex !== undefined) {
              if (index === costumeIndex) {
                attributes = {
                  attType: ["selected", "value"],
                  attValue: ["true", index],
                };
                boolSomethingSelected = true;
              } else {
                attributes = {
                  attType: ["value"],
                  attValue: [index],
                };
              }
            } else {
              //si tu trouves aucune des valeurs par défaut possible
              attributes = {
                attType: ["value"],
                attValue: [index],
              };
            }
            common.createHtmlElement(
              "option",
              attributes,
              name,
              propertiesActorCharacterCostumeInput_html,
            );
            if (!boolSomethingSelected) {
              //si aucun costume du personnage
              if (costumeIndex !== undefined) {
                let otherCostumeName = costumesArray[costumeIndex].objectName;
                propertiesDisplaySelected_html.innerHTML = `Tenue choisie : ${otherCostumeName}`;
              }
            }
          }
        }
      }
    }
  }

  function costCharInput(e) {
    if (e.target.value !== "null") {
      actProperty_chosenCostumeIndex = parseInt(e.target.value);
      let name = costumesArray[actProperty_chosenCostumeIndex].objectName;
      propertiesDisplaySelected_html.innerHTML = `Tenue choisie : ${name}`;
      data.costumeIndex = actProperty_chosenCostumeIndex;
      activateSaveBtns();
    } else {
      propertiesDisplaySelected_html.innerHTML = "Aucune tenue affectée";
      data.costumeIndex = undefined;
      activateSaveBtns();
    }
  }

  function handleActCostInpt(e) {
    if (e.target.value !== "null") {
      actProperty_chosenCostumeIndex = parseInt(e.target.value);
      let name = costumesArray[actProperty_chosenCostumeIndex].objectName;
      propertiesDisplaySelected_html.innerHTML = `Tenue choisie : ${name}`;
      data.costumeIndex = actProperty_chosenCostumeIndex;
      activateSaveBtns();
    } else {
      propertiesDisplaySelected_html.innerHTML = "Aucune tenue affectée";
      data.costumeIndex = undefined;
      activateSaveBtns();
    }
  }

  function characterCostumeDrop(e) {
    actProperty_chosenCharacterIndex = e.target.value;
    data.characterName = actProperty_chosenCharacterIndex;
    updateCharacterCostumesDrop();
    activateSaveBtns();
  }

  callback0 = callback0f;
  callback1 = callback1f;
  callback2 = callback2f;

  //RAJOUTER LES NOUVEAUX

  propertiesActorCharacterCostumeInput_html.addEventListener(
    "change",
    costCharInput,
  );

  propertiesActorCostumeInput_html.addEventListener(
    "change",
    handleActCostInpt,
  );

  propertiesActorCharacterInput_html.addEventListener(
    "change",
    characterCostumeDrop,
  );

  function callback0f() {
    propertiesActorCharacterCostumeInput_html.removeEventListener(
      "change",
      costCharInput,
    );
  }

  function callback1f() {
    propertiesActorCostumeInput_html.removeEventListener(
      "change",
      handleActCostInpt,
    );
  }

  function callback2f() {
    propertiesActorCharacterInput_html.removeEventListener(
      "change",
      characterCostumeDrop,
    );
  }

  //lance une première fois avec le personnage par défaut s'il y en a un
  updateCharacterCostumesDrop();
  //texte à afficher pour indiquer la tenue choisie
  if (costumeIndex !== undefined) {
    let costumeName = costumesArray[costumeIndex].objectName;
    propertiesDisplaySelected_html.innerHTML = `Tenue choisie : ${costumeName}`;
  } else {
    propertiesDisplaySelected_html.innerHTML = `Aucune tenue affectée`;
  }

  //PARTIE ACTIONS

  let actions;
  let action_actorIndex;
  let action_propIndex;
  let comments;

  // essaie d'abord de fetch dans Playdata de cette map

  actions = data.relationComment;
  action_actorIndex = data.relationType;
  action_propIndex = data.relatedElementId;
  comments = data.bezierBend;

  data.relationComment =
    data.relationComment === undefined ? [] : data.relationComment;
  data.relationType = data.relationType === undefined ? [] : data.relationType;
  data.relatedElementId =
    data.relatedElementId === undefined ? [] : data.relatedElementId;
  data.bezierBend === undefined ? [] : data.bezierBend;
  // s'il n'y a pas de données, renvoie un tableau vide pour chaque
  actions = actions !== undefined ? actions : [];
  action_actorIndex = action_actorIndex !== undefined ? action_actorIndex : [];
  action_propIndex = action_propIndex !== undefined ? action_propIndex : [];
  comments = comments !== undefined ? comments : [];

  let action;
  let chosenActor = "";
  let chosenObject = "";
  let comment = "";

  createActionEditor_Entries(data);

  function resetinnerVar() {
    chosenObject = "";
    chosenActor = "";
    let comment = "";
    bool_interMenu = false;
    proper_boolPerson = false;
    proper_boolObject = false;
  }
  if (!boolObjProp_Open) {
    //menu
    propertiesActorNewAction_html.addEventListener("click", () => {
      propertiesActorActionMenu_html.style.display = "block";
      propertiesActorNewAction_html.style.display = "none";
    });
    propertiesActorInteractionCancel_html.addEventListener("click", () => {
      let bool_actionMenu = false;
      bool_actionMenu = bool_actionMenu ? false : true;
      resetActionEditor();
      resetinnerVar();
      //VIDER LES DONNEES COLLECTER ET RESET LES CHAMPS
    });
    propertiesActorInteractionSwitch_html.addEventListener("click", () => {
      bool_interMenu = bool_interMenu ? false : true;
      propertiesActorInteractionMenu_html.style.display = bool_interMenu
        ? "block"
        : "none";
    });
    //objet
    pr_toggleObject_html.addEventListener("change", () => {
      proper_boolObject = proper_boolObject ? false : true;
      propertiesActorInteractionObjectInput_html.style.display =
        proper_boolObject ? "block" : "none";
      propertiesActorInteractionObjectInput_html.value = "";
      chosenObject = "";
    });
    //Pour chaque acteur
    for (let index = 0; index < actorArray.length; index++) {
      const element = actorArray[index];
      if (element.deleteFlag === false) {
        let attributes = {
          attType: ["value"],
          attValue: [index],
        };
        common.createHtmlElement(
          "option",
          attributes,
          element.actorName,
          propertiesActorInteractionPersonInput_html,
        );
      }
    }
    //pour chaque objet
    for (let index = 0; index < propsArray.length; index++) {
      const element = propsArray[index];
      if (element.deleteFlag === false) {
        let attributes = {
          attType: ["value"],
          attValue: [index],
        };
        common.createHtmlElement(
          "option",
          attributes,
          element.objectName,
          propertiesActorInteractionObjectInput_html,
        );
      }
    }
  }

  function pANI(e) {
    let text = e.target.value;
    const boolIsAName = common.checkIfValidName(text);
    action = boolIsAName ? common.trimText(text) : "";
    propertiesActorActionNameInput_html.setAttribute("aria-invalid", "false");
    propertiesActorInteractionConfirm_html.disabled = false;
    if (text === "") {
      propertiesActorActionNameInput_html.setAttribute("aria-invalid", "true");
      propertiesActorInteractionConfirm_html.disabled = true;
    }
  }
  //name
  propertiesActorActionNameInput_html.addEventListener("input", pANI);
  callback3 = function callback3f() {
    propertiesActorActionNameInput_html.removeEventListener("input", pANI);
  };

  function pAAC(e) {
    let text = e.target.value;
    const boolIsAName = common.checkIfValidName(text);
    comment = boolIsAName ? common.trimText(text) : "";
    propertiesActorActionComment_html.setAttribute("aria-invalid", "false");
    if (text === "") {
      propertiesActorActionComment_html.removeAttribute("aria-invalid");
      comment = "";
    }
  }
  //comment

  propertiesActorActionComment_html.addEventListener("input", pAAC);
  callback12 = function callback12f() {
    propertiesActorActionComment_html.removeEventListener("input", pAAC);
  };

  function pANOI(e) {
    chosenObject = e.target.value;
  }
  //objet
  propertiesActorInteractionObjectInput_html.addEventListener("change", pANOI);
  callback4 = function callback4f() {
    propertiesActorInteractionObjectInput_html.removeEventListener(
      "change",
      pANOI,
    );
  };
  //DOUTE SUR NECESSITE DE CALLBACK CA

  function pTP(e) {
    proper_boolPerson = proper_boolPerson ? false : true;
    propertiesActorInteractionPersonInput_html.style.display = proper_boolPerson
      ? "block"
      : "none";
    propertiesActorInteractionPersonInput_html.value = "";
    chosenActor = "";
  }
  //personne
  pr_togglePerson_html.addEventListener("change", pTP);
  callback5 = function callback5f() {
    pr_togglePerson_html.removeEventListener("change", pTP);
  };

  function pAIPI(e) {
    chosenActor = e.target.value;
  }
  //personne
  propertiesActorInteractionPersonInput_html.addEventListener("change", pAIPI);
  callback6 = function callback6f() {
    propertiesActorInteractionPersonInput_html.removeEventListener(
      "change",
      pAIPI,
    );
  };

  function pANIC(e) {
    actions.push(action);
    action_actorIndex.push(chosenActor);
    action_propIndex.push(chosenObject);
    comments.push(comment);
    data.relationComment = actions;
    data.relationType = action_actorIndex;
    data.relatedElementId = action_propIndex;
    data.bezierBend = comments;

    activateSaveBtns();
    resetActionEditor();
    resetinnerVar();
    createActionEditor_Entries(data);
  }
  propertiesActorInteractionConfirm_html.addEventListener("click", pANIC);
  callback7 = function callback7f() {
    propertiesActorInteractionConfirm_html.removeEventListener("click", pANIC);
  };
  // IL FAUT CREER LES ENTREES ACTION DANS L EDITEUR
  function createActionEditor_Entries(data) {
    propertiesActorActionSlots_html.innerHTML = "";
    let attributes = {
      attType: [],
      attValue: [],
    };
    const ul = common.createHtmlElement(
      "ul",
      null,
      null,
      propertiesActorActionSlots_html,
    );
    //pour chaque action (minimum verbe nécessaire)
    for (let index = 0; index < data.relationComment.length; index++) {
      const element = data.relationComment[index];
      attributes = {
        attType: ["class"],
        attValue: ["actionUnit"],
      };
      const li = common.createHtmlElement("li", attributes, null, ul);
      attributes = {
        attType: ["class"],
        attValue: ["material-symbols-rounded outline primary delAction"],
      };
      const delBtn = common.createHtmlElement(
        "button",
        attributes,
        "delete",
        li,
      );
      delBtn.addEventListener("click", () => {
        li.remove();
        data.relationComment.splice(index, 1);
        data.relationType.splice(index, 1);
        data.relatedElementId.splice(index, 1);
        data.bezierBend.splice(index, 1);
      });
      //Tester !!
      const orgIn = data.objectContent;
      const color = data.color;
      const prfx = data.objectTypePrefix;
      attributes = {
        attType: ["class"],
        attValue: ["actionVerb"],
      };
      //verbe d'action
      common.createHtmlElement("span", attributes, element, li);
      //objet

      if (data.relatedElementId[index]) {
        let name;
        let icon;
        common.createHtmlElement("br", null, null, li);
        let i = data.relatedElementId[index];

        let isPrefab = checkPrefab(i);
        if (isPrefab) {
          name = common.prefab_lookupTable(i, true); //LOOKUP TABLE
        } else {
          parseInt(i);
          name = propsArray[i].objectName;
          icon = propsArray[i].objectProperties.icon;
        }
        attributes = {
          attType: ["class"],
          attValue: ["propTarget"],
        };
        let propName;
        propName = isPrefab
          ? name
          : `${name} <span class="material-symbols-rounded">${icon}</span>`;
        common.createHtmlElement("span", attributes, propName, li);
      }
      if (data.relationType[index]) {
        common.createHtmlElement("br", null, null, li);
        //personne
        attributes = {
          attType: ["class"],
          attValue: ["actorTarget"],
        };
        let name;
        let i = data.relationType[index];
        const spa = common.createHtmlElement("span", attributes, null, li);
        let isPrefab = checkActorPrefab(i);
        if (isPrefab) {
          name = common.actors_lookupTable(i, true); //LOOKUP TABLE
          spa.innerHTML = name;
        } else {
          parseInt(i);
          let color = actorArray[i].color;
          name = actorArray[i].actorName;
          spa.innerHTML = name;
          spa.classList.add("class", color);
          spa.classList.add("class", "actorTarget");
        }
      }
      if (data.bezierBend[index]) {
        common.createHtmlElement("br", null, null, li);
        //personne
        attributes = {
          attType: ["class"],
          attValue: ["comment"],
        };
        let text = data.bezierBend[index];
        const spa = common.createHtmlElement("span", attributes, text, li);
      }
    }

    //bloublou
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

  //IL FAUT S'OCCUPER DES PROPS MOVEOBJECTS

  //AJOUTER UN TRUC POUR RESET LES CHAMPS ET LES VALEURS SAISIES

  //bool pour éviter de relancer des listeners qui n'ont pas besoin d'être actualisés
  boolObjProp_Open = true;
}

function resetActionEditor() {
  propertiesActorActionComment_html.value = "";
  propertiesActorActionMenu_html.style.display = "none";
  propertiesActorNewAction_html.style.display = "block";
  propertiesActorInteractionMenu_html.style.display = "none";
  propertiesActorInteractionObjectInput_html.value = "";
  propertiesActorInteractionPersonInput_html.value = "";
  pr_toggleObject_html.checked = false;
  propertiesActorInteractionObjectInput_html.style.display = "none";
  pr_togglePerson_html.checked = false;
  propertiesActorInteractionPersonInput_html.style.display = "none";
  propertiesActorInteractionSwitch_html.checked = false;
  propertiesActorActionNameInput_html.value = "";
  propertiesActorInteractionConfirm_html.disabled = true;
  propertiesActorActionNameInput_html.removeAttribute("aria-invalid");
  propertiesActorActionSlots_html.innerHTML = "";
}

function deleteIcon(i, element, type) {
  //les données du tableau
  let array;
  switch (type) {
    case "act":
      array = actorsPlaced;
      break;
    case "prp":
      array = propsPlaced;
      break;
    case "pfb":
      array = prefabsPlaced;
      break;

    default:
      break;
  }

  array.splice(i, 1);
  //l'icone
  element.remove();
  activateSaveBtns();
  updateCatalog(actorsCatalogBtns, propsCatalogBtns, prefabCatalogBtns);
}

//attacher dans l'EL de l'objet clickable
function selectObject(e, type) {
  miniMenu_display(e);
  if (callback0) {
    callback0();
    callback1();
    callback2();
    callback3();
    callback4();
    callback5();
    callback6();
    callback7();
  }
  //vvvvvv
  planFooter.setAttribute("inert", "true");
  catalog.setAttribute("inert", "true");

  let array;
  switch (type) {
    case "act":
      array = actorsPlaced;
      break;
    case "prp":
      array = propsPlaced;
      break;
    case "pfb":
      array = prefabsPlaced;
      break;

    default:
      break;
  }

  //reset les currently au cas où
  let data;
  if (type === "act") {
    let internalid = e.target.dataset.internalid;
    data = array.find((element) => element.objectName === internalid);
  } else if (type === "prp") {
    let originalIndex = parseInt(e.target.dataset.index);
    data = array.find((element) => element.objectContent === originalIndex);
  } else if (type === "pfb") {
    let originalIndex = parseInt(e.target.dataset.index);
    data = array.find((element) => element.objectName === originalIndex);
  }
  currently_selectedObjet_index = array.indexOf(data);
  data = array[currently_selectedObjet_index];

  //found data, now we can edit
  currently_selectedObject_type = data.objectTypePrefix;
  currently_selectedObject = e.target;
  //ouvre les propriétés de cet acteur
  //élem html pour objectFun
  let specificIndex = currently_selectedObjet_index;
  let specificObject = currently_selectedObject;
  let specificType = currently_selectedObject_type;

  //open property panel if act
  if (type === "act") {
    loadActorProperties(specificIndex, specificType);
    updatePropertyPanel(specificType);
  }
  function objectFunSelect(e) {
    prprt_actorClose_FunRecall = selectObject(e, specificType);
    specificObject.removeEventListener("click", objectFunSelect);
  }
  function keyMap(e) {
    switch (e.key) {
      case "Escape":
        //ferme la fenêtre
        miniMenu_close();
        resetActionEditor();
        document.removeEventListener("keydown", keyMap);
        moveObj_html.removeEventListener("click", moveBtnFun);
        delObj_html.removeEventListener("click", delBtnFun);
        //remettre le listener
        specificObject.addEventListener("click", objectFunSelect);
        planFooter.removeAttribute("inert");
        catalog.removeAttribute("inert");

        if (callback0) {
          callback0();
          callback1();
          callback2();
        }

        break;

      default:
        break;
    }
  }
  document.addEventListener("keydown", keyMap);
  //programmer le bouton pour bouger
  function moveBtnFun(e) {
    //soft close => l'objet est toujours sélectionné
    miniMenu.style.display = "none";
    document.removeEventListener("keydown", keyMap);
    delObj_html.removeEventListener("click", delBtnFun);
    moveObj_html.removeEventListener("click", moveBtnFun);
    removeMove = moveObject(currently_selectedObject, type);
  }
  function delBtnFun(e) {
    deleteIcon(specificIndex, specificObject, specificType);
    planFooter.removeAttribute("inert");
    catalog.removeAttribute("inert");
    //tout supprimer
    miniMenu_close();
    document.removeEventListener("keydown", keyMap);
    moveObj_html.removeEventListener("click", moveBtnFun);
    delObj_html.removeEventListener("click", delBtnFun);
  }
  moveObj_html.addEventListener("click", moveBtnFun);
  delObj_html.addEventListener("click", delBtnFun);

  return function shutMiniListeners() {
    moveObj_html.removeEventListener("click", moveBtnFun);
    delObj_html.removeEventListener("click", delBtnFun);
  };
}

function miniMenu_display(event) {
  // Récupération des coordonnées de la souris avec défilement de la page
  const x = event.pageX;
  const y = event.pageY;

  // Positionnement de la div
  miniMenu.style.left = `${x}px`;
  miniMenu.style.top = `${y}px`;
  miniMenu.style.display = "block";
}

function miniMenu_close() {
  currently_selectedObjet_index = 0;
  currently_selectedObject = "";
  currently_selectedObject_type = "";
  setTimeout(() => {
    miniMenu.style.display = "none";
  }, 150);
  //revert to scene property
  updatePropertyPanel(null);
}

// MAJ CATALOG
//met à jour les objets disabled du catalogue selon les données de plan actuellement chargée
function updateCatalog(actorsCatalogBtns, propsCatalogBtns, prefabCatalogBtns) {
  updateCharacters();
  //actor Children désigne le catalogue des acteurs
  function updateCharacters() {
    //RESET DISABLE
    for (const element of actorsCatalogBtns) {
      element.disabled = false;
    }

    if (currentPartType === "scn") {
      actorsPlaced =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
          index_currentPart
        ].actors;
    } else {
      actorsPlaced =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions[index_currentPart].actors;
    }

    if (actorsPlaced.length > 0) {
      let ids = [];
      for (let index = 0; index < actorsPlaced.length; index++) {
        const element = actorsPlaced[index];
        ids.push(element.objectName);
      }
      let actorAIndexes = [];
      ids.forEach((element) => {
        const index = actorArray.findIndex(
          (actor) => actor.objectName === element,
        );
        actorAIndexes.push(index);
      });
      for (let index = 0; index < actorAIndexes.length; index++) {
        const oi = actorAIndexes[index];
        const html = document.getElementById(`catact${oi}`);
        html.disabled = true;
      }
    }
  }
  function updateProps() {
    for (const element of propsCatalogBtns) {
      element.disabled = false;
    }

    if (currentPartType === "scn") {
      propsPlaced =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
          index_currentPart
        ].props;
    } else {
      propsPlaced =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions[index_currentPart].props;
    }
    if (propsPlaced.length > 0) {
      let ids = [];
      for (let index = 0; index < propsPlaced.length; index++) {
        const element = propsPlaced[index];
        ids.push(element.objectName);
      }
      let propsAIndexes = [];
      ids.forEach((element) => {
        const index = propsArray.findIndex(
          (prop) => prop.objectName === element,
        );
        if (index !== -1) {
          propsAIndexes.push(index);
        }
      });
      for (let index = 0; index < propsAIndexes.length; index++) {
        const pi = propsAIndexes[index];
        const html = document.getElementById(`cat_prp${pi}`);
        html.disabled = true;
      }
    }
  }
  updateProps();
  function updatePrefab() {
    for (const element of prefabCatalogBtns) {
      element.disabled = false;
    }

    if (currentPartType === "scn") {
      prefabsPlaced =
        playData.acts[index_currentAct].scenes[index_currentScene].sceneParts[
          index_currentPart
        ].prefab;
    } else {
      prefabsPlaced =
        playData.acts[index_currentAct].scenes[index_currentScene]
          .sceneTransitions[index_currentPart].prefab;
    }
    if (prefabsPlaced.length > 0) {
      let ids = [];
      for (let index = 0; index < prefabsPlaced.length; index++) {
        const element = prefabsPlaced[index];
        ids.push(element.objectName);
      }
      for (const element of prefabCatalogBtns) {
        const origI = parseInt(element.value);
        for (let index = 0; index < ids.length; index++) {
          const id = parseInt(ids[index]);
          if (origI === id) {
            element.disabled = true;
          }
        }
      }
    }
  }
  updatePrefab();
}

//PARTIE MOVE OBJECTS------------------------------------

//attache un click-listener à un objet à sélectionner pour le bouger

export function moveObject(object, type) {
  planFooter.setAttribute("inert", "true");
  catalog.removeAttribute("inert");
  angle = 0;
  let ind;
  let internalid;
  let pref;
  //POUR FONCTIONS DE SUPPRESSION
  if (object.dataset.type === "act") {
    internalid = object.dataset.internalid;
    cat_act_html.style.display = "none";
    ind = actorsPlaced.findIndex(
      (element) => element.objectName === internalid,
    );
    angle = actorsPlaced[ind].rotationAngle;
    angle = angle === undefined ? 0 : angle;
    pref = "act";
  } else if (object.dataset.type === "prp") {
    cat_prp_html.style.display = "none";
    internalid = parseInt(object.dataset.index);
    ind = propsPlaced.findIndex(
      (element) => element.objectContent === internalid,
    );
    pref = "prp";
    //
  } else if (object.dataset.type === "pfb") {
    cat_prp_html.style.display = "none";
    internalid = parseInt(object.dataset.index);
    ind = prefabsPlaced.findIndex(
      (element) => element.objectName === internalid,
    );
    pref = "pfb";
  }

  // 2. Appliquer les styles CSS nécessaires pour le déplacement libre
  if (type === "act") {
    Object.assign(object.style, {
      position: "fixed",
      pointerEvents: "none", // Empêche le clone de bloquer les clics sous lui
      zIndex: "99", // S'assure que le clone passe au-dessus de tout

      // left: "-100px",
      // top: "-100px",
    });
  } else if (type === "prp") {
    Object.assign(object.style, {
      position: "fixed",
      pointerEvents: "none", // Empêche le clone de bloquer les clics sous lui
      zIndex: "98", // S'assure que le clone passe au-dessus de tout
      // left: "-100px",
      // top: "-100px",
    });
  } else if (type === "pfb") {
    Object.assign(object.style, {
      position: "fixed",
      pointerEvents: "none", // Empêche le clone de bloquer les clics sous lui
      zIndex: "97", // S'assure que le clone passe au-dessus de tout
      // left: "-100px",
      // top: "-100px",
    });
  }

  // DESACTIVE INTERACTION AVEC TOUS LES AUTRES ICONES PLACES
  let objectP;
  if (actorsPlaced.length > 0) {
    for (let index = 0; index < actorArray.length; index++) {
      const ac = actorArray[index];
      if (ac.deleteFlag === false) {
        objectP = document.getElementById(`act${index}-plan`);
        if (objectP) {
          Object.assign(objectP.style, {
            pointerEvents: "none", //
          });
        }
      }
    }
  }
  if (propsPlaced.length > 0) {
    for (let index = 0; index < propsArray.length; index++) {
      const pr = propsArray[index];
      if (pr.deleteFlag === false) {
        objectP = document.getElementById(`prp${index}-plan`);
        if (objectP) {
          Object.assign(objectP.style, {
            pointerEvents: "none",
          });
        }
      }
    }
  }
  if (prefabsPlaced.length > 0) {
    for (let index = 0; index < prefab.prefabPseudoArray.length; index++) {
      objectP = document.getElementById(`pfb${index}-plan`);
      if (objectP) {
        Object.assign(objectP.style, {
          pointerEvents: "none",
        });
      }
    }
  }

  // 3. Ajouter la copie au document
  document.body.appendChild(object);

  // 4. Écouter les mouvements de la souris pour actualiser la position
  const remInPx =
    parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

  angle = 0; // ex: 0, 90, 180, 270
  lastMouse = { clientX: 0, clientY: 0 };

  function getRotatedOffset() {
    const isQuarterTurn = Math.abs(angle % 180) === 90;
    if (!isQuarterTurn) return { dx: 0, dy: 0 };

    // À 90° ou 270°, largeur et hauteur visuelles sont inversées par rapport au centre
    return {
      dx: (object.offsetWidth - object.offsetHeight) / 2,
      dy: (object.offsetHeight - object.offsetWidth) / 2,
    };
  }

  function getSnappedPositionOnTarget(coords) {
    const targetRect = stage.getBoundingClientRect();
    const { dx, dy } = getRotatedOffset();

    const isQuarterTurn = Math.abs(angle % 180) === 90;
    const visualW = isQuarterTurn ? object.offsetHeight : object.offsetWidth;
    const visualH = isQuarterTurn ? object.offsetWidth : object.offsetHeight;

    const visualXRem = snapToStep(
      (coords.clientX - targetRect.left - visualW / 2) / remInPx,
    );
    const visualYRem = snapToStep(
      (coords.clientY - targetRect.top - visualH / 2) / remInPx,
    );

    return {
      cssLeftPx: visualXRem * remInPx - dx,
      cssTopPx: visualYRem * remInPx - dy,
      visualXRem,
      visualYRem,
    };
  }
  function renderPosition() {
    if (!isMoving) return;

    const targetRect = stage.getBoundingClientRect();
    const { cssLeftPx, cssTopPx } = getSnappedPositionOnTarget(lastMouse);

    window.requestAnimationFrame(() => {
      object.style.transformOrigin = "center center";
      object.style.transform = `rotate(${angle}deg)`;
      object.style.left = `${targetRect.left + cssLeftPx}px`;
      object.style.top = `${targetRect.top + cssTopPx}px`;
    });
  }

  function updatePosition(event) {
    // // Utilisation de requestAnimationFrame pour des performances optimales (60fps+)
    // window.requestAnimationFrame(() => {
    //   object.style.left = `${event.clientX}px`;
    //   object.style.top = `${event.clientY}px`;
    // });

    //--- ancien code au dessus ---

    lastMouse = { clientX: event.clientX, clientY: event.clientY };
    renderPosition();

    // window.requestAnimationFrame(() => {
    //   const targetRect = stage.getBoundingClientRect();
    //   const { xRem, yRem } = getSnappedPositionOnTarget(event);

    //   // // 1. On calcule le nombre de rem par rapport à la cible
    //   // const xRem = Math.round((event.clientX - targetRect.left) / remInPx);
    //   // const yRem = Math.round((event.clientY - targetRect.top) / remInPx);

    //   // 2. On ajoute le décalage de la cible à l'écran (pour object en position: fixed)
    //   object.style.left = `${targetRect.left + xRem * remInPx}px`;
    //   object.style.top = `${targetRect.top + yRem * remInPx}px`;
    // });

    callback9 = function callback9f() {
      window.removeEventListener("mousemove", updatePosition);
    };
  }

  window.addEventListener("mousemove", updatePosition);
  isMoving = true;

  deleteScreen_html.style.display = "flex";

  deleteScreen_html.addEventListener("click", delclic);

  function delclic(e) {
    deleteIcon(ind, object, pref);
    mo_cb0();
    callback9();
    removeRotation();
    callback10();
    callback11();
    restorePointerE();
    deleteScreen_html.style.display = "none";
    if (object.dataset.type === "act") {
      cat_act_html.style.display = "block";
    } else if (object.dataset.type === "prp" || object.dataset.type === "pfb") {
      cat_prp_html.style.display = "block";
    }
  }

  callback10 = function callback10f() {
    deleteScreen_html.removeEventListener("click", delclic);
  };

  function restorePointerE() {
    //rend les objets sur la map de nouveau interactibles
    let objectP;
    if (actorsPlaced.length > 0) {
      for (let index = 0; index < actorArray.length; index++) {
        const ac = actorArray[index];
        if (ac.deleteFlag === false) {
          objectP = document.getElementById(`act${index}-plan`);
          if (objectP) {
            Object.assign(objectP.style, {
              pointerEvents: "auto", //
            });
          }
        }
      }
    }
    if (propsPlaced.length > 0) {
      for (let index = 0; index < propsArray.length; index++) {
        const element = propsArray[index];
        if (element.deleteFlag === false) {
          objectP = document.getElementById(`prp${index}-plan`);
          if (objectP) {
            Object.assign(objectP.style, {
              pointerEvents: "auto", // Empêche le clone de bloquer les clics sous lui
            });
          }
        }
      }
    }
    if (prefabsPlaced.length > 0) {
      //passe en revue tous les pfb
      for (let index = 0; index < prefab.prefabPseudoArray.length; index++) {
        objectP = document.getElementById(`pfb${index}-plan`);
        //si l'un des prefab existe sur la map
        if (objectP) {
          Object.assign(objectP.style, {
            pointerEvents: "auto", // Empêche le clone de bloquer les clics sous lui
          });
        }
      }
    }
  }

  function delIco(e) {
    if (e.key === "Escape") {
      if (bool_firstPlacement) {
        deleteIcon(ind, object, pref);
        mo_cb0();
        callback9();
        removeRotation();
        callback10();
        callback11();
        restorePointerE();
      } else {
        mo_cb0();
        callback9();
        removeRotation();
        callback10();
        callback11();
        loadMap(
          index_currentAct,
          index_currentScene,
          index_currentPart,
          currentPartType,
        );
        restorePointerE();
        function objectFunSelect(e) {
          prprt_actorClose_FunRecall = selectObject(e, type);
          object.removeEventListener("click", objectFunSelect);
        }
        object.addEventListener("click", objectFunSelect);
      }
      deleteScreen_html.style.display = "none";
      if (object.dataset.type === "act") {
        cat_act_html.style.display = "block";
      } else {
        cat_prp_html.style.display = "block";
      }
    }
  }
  callback11 = function callBack11f() {
    document.removeEventListener("keydown", delIco);
  };

  //ne faire ce comportement qu'à la sortie du catalogue

  document.addEventListener("keydown", delIco);
  callback8 = function callback8f() {
    document.removeEventListener("keydown", delIco);
  };

  startMapListener(object);
  rotatingObject = object;

  removeRotation = rotateObjectKey(object.dataset.type);

  // 5. Retourner une fonction de nettoyage (utile pour détruire le suiveur plus tard)
  return function destroyFollower() {
    window.removeEventListener("mousemove", updatePosition);
    Object.assign(object.style, {
      position: "absolute",
      pointerEvents: "auto",
    });
  };
}

//attache un click-listener au plan (et le détruit à après)
function startMapListener(object) {
  function mapListener(e) {
    if (isMoving) {
      let parentElement;

      parentElement = e.target;

      //obtenir la valeur en pixels d'1 rem pour la taille du média au moment du placement de l'objet
      // responsiveMultiplicator =
      //   parseFloat(style.getPropertyValue("--pico-font-size")) / 100;
      // remInPixels = 16 * responsiveMultiplicator;
      // //transposer en rem des coordonnées de l'objet à placer
      // let xRem = (e.layerX / remInPixels).toFixed(4);
      // let yRem = (e.layerY / remInPixels).toFixed(4);
      // //affilier l'objet déplacé à l'élément dans lequel il se trouve
      // parentElement.appendChild(object);
      // object.style.left = `${xRem}rem`;
      // object.style.top = `${yRem}rem`;

      const remInPx =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

      function getRotatedOffset() {
        const isQuarterTurn = Math.abs(angle % 180) === 90;
        if (!isQuarterTurn) return { dx: 0, dy: 0 };

        // À 90° ou 270°, largeur et hauteur visuelles sont inversées par rapport au centre
        return {
          dx: (object.offsetWidth - object.offsetHeight) / 2,
          dy: (object.offsetHeight - object.offsetWidth) / 2,
        };
      }

      function getSnappedPositionOnTarget(coords) {
        const targetRect = stage.getBoundingClientRect();
        const { dx, dy } = getRotatedOffset();

        const isQuarterTurn = Math.abs(angle % 180) === 90;
        const visualW = isQuarterTurn
          ? object.offsetHeight
          : object.offsetWidth;
        const visualH = isQuarterTurn
          ? object.offsetWidth
          : object.offsetHeight;

        const visualXRem = snapToStep(
          (coords.clientX - targetRect.left - visualW / 2) / remInPx,
        );
        const visualYRem = snapToStep(
          (coords.clientY - targetRect.top - visualH / 2) / remInPx,
        );

        return {
          cssLeftPx: visualXRem * remInPx - dx,
          cssTopPx: visualYRem * remInPx - dy,
          visualXRem,
          visualYRem,
        };
      }

      const targetRect = stage.getBoundingClientRect();
      const cibleRect = parentElement.getBoundingClientRect();
      const objectRect = object.getBoundingClientRect();
      const { dx, dy } = getRotatedOffset();
      // const { visualXRem, visualYRem } = getSnappedPositionOnTarget(lastMouse);

      // 1. On calcule directement la distance visuelle entre le bord intérieur de cible et object
      const rawLeftInCibleRem =
        (objectRect.left - (cibleRect.left + parentElement.clientLeft)) /
        remInPx;
      const rawTopInCibleRem =
        (objectRect.top - (cibleRect.top + parentElement.clientTop)) / remInPx;

      // 2. On accroche cette distance au pas de 0.25rem, puis on retire le décalage de rotation
      const finalLeftRem = snapToStep(rawLeftInCibleRem) - dx / remInPx;
      const finalTopRem = snapToStep(rawTopInCibleRem) - dy / remInPx;

      // // Alignement de cible aussi calculé sur le pas de 0.25rem
      // const cibleXRem = snapToStep(
      //   (cibleRect.left + parentElement.clientLeft - targetRect.left) / remInPx,
      // );
      // const cibleYRem = snapToStep(
      //   (cibleRect.top + parentElement.clientTop - targetRect.top) / remInPx,
      // );

      // // snapToStep nettoie également d'éventuels résidus décimaux (ex: 1.2500000001)
      // const finalLeftRem = snapToStep(visualXRem - cibleXRem - dx / remInPx);
      // const finalTopRem = snapToStep(visualYRem - cibleYRem - dy / remInPx);

      // Rattachement au nouveau parent (cible doit avoir position: relative)
      parentElement.appendChild(object);
      object.style.position = "absolute";
      object.style.transformOrigin = "center center";
      object.style.transform = `rotate(${angle}deg)`;
      object.style.left = `${finalLeftRem}rem`;
      object.style.top = `${finalTopRem}rem`;

      if (callback8) {
        callback8();
      }

      //signale qu'il n'est plus en mouvement
      isMoving = false;
      activateSaveBtns();
      planFooter.removeAttribute("inert");
      catalog.removeAttribute("inert");
      //retire le moveListener
      updatePropertyPanel(null);
      deleteScreen_html.style.display = "none";
      if (object.dataset.type === "act") {
        cat_act_html.style.display = "block";
      } else if (
        object.dataset.type === "prp" ||
        object.dataset.type === "pfb"
      ) {
        cat_prp_html.style.display = "block";
      }
      bool_firstPlacement = false;
      callback10();
      callback11();
      removeMove();
      removeRotation();
      stage.removeEventListener("click", mapListener);
      document.removeEventListener("keydown", rotate);
      let type = object.dataset.type;
      let internalid = object.dataset.internalid;
      let prefix;
      if (object.dataset.type === "act") {
        let originalData = actorsPlaced.find(
          (element) => element.objectName === internalid,
        );
        let characterData = { ...originalData };
        let left;
        left = object.style.left;
        let top;
        top = object.style.top;
        prefix = characterData.objectTypePrefix;
        characterData.parentId = parentElement.className; //GROOOOOS DOUUUTE SUR CA
        characterData.xRemOrigin = left;
        characterData.yRemOrigin = top;
        characterData.rotationAngle = angle;
        let newP = characterData.parentId;
        let newX = characterData.xRemOrigin;
        let newY = characterData.yRemOrigin;
        let newR = characterData.rotationAngle;
        originalData.parentId = newP;
        originalData.xRemOrigin = newX;
        originalData.yRemOrigin = newY;
        originalData.rotationAngle = newR;
      } else if (object.dataset.type === "prp") {
        let originalId = parseInt(object.dataset.index);
        let propData = propsPlaced.find(
          (element) => element.objectContent === originalId,
        );
        prefix = propData.objectTypePrefix;
        propData.parentId = parentElement.className;
        propData.xRemOrigin = object.style.left;
        propData.yRemOrigin = object.style.top;
        propData.rotationAngle = angle;
      } else if (object.dataset.type === "pfb") {
        let originalId = parseInt(object.dataset.index);
        let prefabData = prefabsPlaced.find(
          (element) => element.objectName === originalId,
        );
        prefix = prefabData.objectTypePrefix;
        prefabData.parentId = parentElement.className;
        prefabData.xRemOrigin = object.style.left;
        prefabData.yRemOrigin = object.style.top;
        prefabData.rotationAngle = angle;
      }

      function objectFun(e) {
        prprt_actorClose_FunRecall = selectObject(e, prefix);
        object.removeEventListener("click", objectFun);
      }
      object.addEventListener("click", objectFun);
      //rétablir les propriétés css

      //rend les objets sur la map de nouveau interactibles
      let objectP;
      if (actorsPlaced.length > 0) {
        for (let index = 0; index < actorArray.length; index++) {
          const ac = actorArray[index];
          if (ac.deleteFlag === false) {
            objectP = document.getElementById(`act${index}-plan`);
            if (objectP) {
              Object.assign(objectP.style, {
                pointerEvents: "auto", //
              });
            }
          }
        }
      }
      if (propsPlaced.length > 0) {
        for (let index = 0; index < propsArray.length; index++) {
          const element = propsArray[index];
          if (element.deleteFlag === false) {
            objectP = document.getElementById(`prp${index}-plan`);
            if (objectP) {
              Object.assign(objectP.style, {
                pointerEvents: "auto", // Empêche le clone de bloquer les clics sous lui
              });
            }
          }
        }
      }
      if (prefabsPlaced.length > 0) {
        //passe en revue tous les pfb
        for (let index = 0; index < prefab.prefabPseudoArray.length; index++) {
          objectP = document.getElementById(`pfb${index}-plan`);
          //si l'un des prefab existe sur la map
          if (objectP) {
            Object.assign(objectP.style, {
              pointerEvents: "auto", // Empêche le clone de bloquer les clics sous lui
            });
          }
        }
      }
    } else {
      //si pas d'objet en mouvement, ne rien faire
      isMoving = true;
    }
  }
  setTimeout(() => {
    stage.addEventListener("click", mapListener);
  }, 300);
  //si objet sélectionné est en mouvement
  mo_cb0 = function mo_cbof() {
    stage.removeEventListener("click", mapListener);
  };
}

function cloneCreator(i, type) {
  const body = document.querySelector("body");
  let object;
  switch (type) {
    case "act":
      object = common.addActorIcon(body, i, "plan");
      break;
    case "prp":
      object = common.addProp(i, body);
      break;
    case "pfb":
      object = common.addPrefab(i, body);
      break;

    default:
      break;
  }
  return object;
}

function rotateObjectKey(type) {
  // 1. Sélection de l'élément et initialisation de l'angle
  // 2. Écoute de l'événement clavier sur toute la page
  document.addEventListener("keydown", rotate);
  function rotate(event) {
    event.preventDefault();
    // Si l'utilisateur appuie sur la Flèche Droite
    if (event.key === ";" || event.key === "<") {
      angle += 45; // Incrément de +45°
    }
    // Optionnel : Flèche Gauche pour tourner dans l'autre sens
    else if (event.key === ",") {
      angle -= 45; // Décrément de -45°
    }

    function getRotatedOffset() {
      const isQuarterTurn = Math.abs(angle % 180) === 90;
      console.log(rotatingObject);
      if (!isQuarterTurn) return { dx: 0, dy: 0 };

      return {
        dx: (rotatingObject.offsetWidth - rotatingObject.offsetHeight) / 2,
        dy: (rotatingObject.offsetHeight - rotatingObject.offsetWidth) / 2,
      };
    }

    function getSnappedPositionOnTarget(coords) {
      const targetRect = stage.getBoundingClientRect();
      const { dx, dy } = getRotatedOffset();

      const isQuarterTurn = Math.abs(angle % 180) === 90;
      const visualW = isQuarterTurn
        ? rotatingObject.offsetHeight
        : rotatingObject.offsetWidth;
      const visualH = isQuarterTurn
        ? rotatingObject.offsetWidth
        : rotatingObject.offsetHeight;

      const visualXRem = Math.round(
        (coords.clientX - targetRect.left - visualW / 2) / remInPx,
      );
      const visualYRem = Math.round(
        (coords.clientY - targetRect.top - visualH / 2) / remInPx,
      );

      return {
        cssLeftPx: visualXRem * remInPx - dx,
        cssTopPx: visualYRem * remInPx - dy,
        visualXRem,
        visualYRem,
      };
    }

    function renderPosition(object) {
      if (!isMoving) return;

      console.log(object);

      const targetRect = stage.getBoundingClientRect();
      const { cssLeftPx, cssTopPx } = getSnappedPositionOnTarget(lastMouse);

      window.requestAnimationFrame(() => {
        object.style.transformOrigin = "center center";
        object.style.transform = `rotate(${angle}deg)`;
        object.style.left = `${targetRect.left + cssLeftPx}px`;
        object.style.top = `${targetRect.top + cssTopPx}px`;
      });
    }

    renderPosition(rotatingObject);

    // 3. Application de la rotation en CSS
    rotatingObject.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

    let oppositeAngle = -angle;
    if (type === "act") {
      let abrev = rotatingObject.firstElementChild.firstElementChild;
      abrev.style.transform = `rotate(${oppositeAngle}deg)`;
    } else if (type === "pfb") {
      //FAIRE LA LOGIQUE ROTA PFB
      let icon = rotatingObject.firstElementChild;
      icon.style.transform = `rotate(${oppositeAngle}deg)`;
      //pour les pfb avec nombres
      let pfbIndex = parseInt(rotatingObject.dataset.index);
      if (pfbIndex >= 2 && pfbIndex <= 13) {
        rotatingObject.style.setProperty(
          `--s${pfbIndex}`,
          `${oppositeAngle}deg`,
        );
      }
    }
  }
  return function destroyRotationFollower() {
    document.removeEventListener("keydown", rotate);
  };
  // return document.removeEventListener("keydown", rotate);
}

function rotate(event) {
  // Si l'utilisateur appuie sur la Flèche Droite
  if (event.key === ";" || event.key === "<") {
    angle += 45; // Incrément de +45°
  }
  // Optionnel : Flèche Gauche pour tourner dans l'autre sens
  else if (event.key === ",") {
    angle -= 45; // Décrément de -45°
  } else {
    return; // Quitte la fonction si c'est une autre touche
  }

  // 3. Application de la rotation en CSS
  rotatingObject.style.transform = `rotate(${angle}deg)`;
  let oppositeAngle = -angle;
  if (type === "act") {
    let abrev = rotatingObject.firstElementChild.firstElementChild;
    abrev.style.transform = `rotate(${oppositeAngle}deg)`;
  } else if (type === "pfb") {
    //FAIRE LA LOGIQUE ROTA PFB
    let icon = rotatingObject.firstElementChild;
    icon.style.transform = `rotate(${oppositeAngle}deg)`;
    //pour les pfb avec nombres
    let pfbIndex = parseInt(rotatingObject.dataset.index);
    if (pfbIndex >= 2 && pfbIndex <= 13) {
      rotatingObject.style.setProperty(`--s${pfbIndex}`, `${oppositeAngle}deg`);
    }
  }
}

//ROTATE EVENT NE PART PAS !!!

//////// IMPORT DATA ///////

export function loadFromScTable(act, sce, pt, typ) {
  index_currentAct = act;
  index_currentScene = sce;
  index_currentPart = pt;
  currentPartType = typ;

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
}
