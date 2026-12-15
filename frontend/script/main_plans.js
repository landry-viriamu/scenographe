const planEditMain = document.getElementById("planEditMain");
const noResourceData_html = document.getElementById("noResourceData");
const cat_main = document.getElementById("cat_main");
const cat_act = document.getElementById("cat_act");
const cat_prp = document.getElementById("cat_prp");
const cat_actBtn = document.getElementById("cat_actBtn");
const cat_prpBtn = document.getElementById("cat_prpBtn");

const cat_returnMain = document.querySelectorAll(".cat_returnMain");
let curPlay_id;
let data;
const curPlayIdKey = "currentPlayId";
loadPlayId();
function loadPlayId() {
  let idData = saveLoad.loadLocalStorageData(curPlayIdKey);
  if (idData !== undefined) {
    curPlay_id = idData.id;
    console.log("Ressource data sucessfully loaded! yay!");
  } else {
  }
}

async function GETResource(id) {
  try {
    const response = await fetch(`http://localhost:3000/api/resources/${id}`);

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

export let actorArray;
export let characterArray;
export let costumesArray;
export let propsArray;
export const sceneObjectPrefix = "scn";
export const transitionObjectPrefix = "trs";

async function init() {
  try {
    await GETResource(curPlay_id);
    if (data) {
      actorArray = data.actors;
      characterArray = data.characters;
      costumesArray = data.costumes;
      propsArray = data.props;
      common.launchCommon();
      dialog.launchDialogs();
      scenes.launchScene();
      act.launchActor();
      prop.launchProp();
      properties.launchProperties();
    } else {
      noResourceData_html.style.display = "block";
      console.log("Aucune donnée ressource trouvée pour cette pièce");
      scenes.launchScene();
    }
  } catch (err) {
    console.error("Erreur :", err);
  }
}

init();

import * as common from "./plans_common.js";
import * as saveLoad from "./plans_save.js";
import * as scenes from "./sceneDescription.js";
import * as properties from "./plans_properties.js";
import * as dialog from "./dialogs.js";
import * as act from "./plans_actors.js";
import * as prop from "./plans_prop.js";

//catalog Menu
cat_actBtn.addEventListener("click", () => {
  cat_act.style.display = "block";
  cat_main.style.display = "none";
});
cat_prpBtn.addEventListener("click", () => {
  cat_prp.style.display = "block";
  cat_main.style.display = "none";
});
cat_returnMain.forEach((element) => {
  element.addEventListener("click", () => {
    cat_act.style.display = "none";
    cat_prp.style.display = "none";
    cat_main.style.display = "block";
  });
});
