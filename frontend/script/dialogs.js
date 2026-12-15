import * as main from "./main_plans.js";
import * as common from "./plans_common.js";
import * as scenes from "./sceneDescription.js";
import * as prefab from "./prefab.js";
import * as properties from "./plans_properties.js";

const googleMaterial = "material-symbols-rounded";
const link_class = "link";

// hc.testBtn.addEventListener("click", () => {
//   startDialog("act", "0");
// });

const types = {
  act: "Comédien·ne",
  chr: "Personnage",
  prp: "Objet de scène",
  cst: "Tenue",
};

let playData;

const dialogSelectors = {
  headerHtml: document.getElementById("dialogHeader"),
  dialogHtml: document.getElementById("dialog"),
  mainHtml: document.getElementById("dialogMain"),
  footerHtml: document.getElementById("dialogFooter"),
};

let actorArray;
let characterArray;
let costumesArray;
let propsArray;
let actorsData;

let i_act;
let i_sce;
let i_pt;
let typ;

let previousPrefix;
let previousI;
let previousIndexes;

function loadPlayData() {
  playData = scenes.playData;
  i_act = scenes.index_currentAct;
  i_sce = scenes.index_currentScene;
  i_sce = scenes.index_currentPart;
  typ = scenes.currentPartType;
  console.log(playData);
}

export function launchDialogs() {
  actorArray = main.actorArray;
  characterArray = main.characterArray;
  costumesArray = main.costumesArray;
  propsArray = main.propsArray;
}

const history = {
  prefixes: [],
  indexes: [],
  ptIndexes: [],
};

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
  const el = common.createHtmlElement("a", attributes, name);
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
    const el = common.createHtmlElement("a", attributes, name);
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
    const el = common.createHtmlElement("a", attributes, name);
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
    const name = common.prefab_lookupTable(i, true);
    const el = common.createHtmlElement("a", attributes, name);
    return el;
  }
  return;
}
function createCharaLink(i) {
  if (i !== null) {
    if (i !== undefined) {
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
        const el = common.createHtmlElement("a", attributes, name);
        return el;
      } else {
        const name = "Aucun";
        const el = common.createHtmlElement("span", null, name);
        return el;
      }
    } else {
      const name = "Aucun";
      const el = common.createHtmlElement("span", null, name);
      return el;
    }
  } else {
    const name = "Aucun";
    const el = common.createHtmlElement("span", null, name);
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
  const el = common.createHtmlElement("a", attributes, name);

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
  const characterName = characterArray[i].characterName;
  const el = common.createHtmlElement("a", attributes, characterName);
  el.addEventListener("click", () => {
    const prefix = "chr";
    startDialog(prefix, i, indexes);
  });
  return el;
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
  const costumeName = propsArray[i].objectName;
  const el = common.createHtmlElement("a", attributes, costumeName);
  el.addEventListener("click", () => {
    const prefix = "prp";
    startDialog(prefix, i);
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
  const el = common.createHtmlElement("a", attributes, costumeName);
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
    console.log("clic sur lien nom");
    changeModalContent("act", playi, indexes);
  });
  if (target) {
    target.appendChild(link);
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
  i = prefab.nameToIndex.indexOf(i);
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
function compose_indexedModalContent(prefix, playi, indexes) {
  loadPlayData();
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
      console.log("passé par ptscn");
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
            console.log(indexes);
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
          } else {
            //sinon, trouve l'index max des scpts et affecte-la
            let scpt =
              playData.acts[index_currentAct].scenes[index_currentScene]
                .sceneParts;
            index_currentPart = scpt.length - 1;
          }
        }
      } else {
        //peut continuer à descendre dans parts
        index_currentPart--;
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
  //fonction qui renvoie une icône liée à la localisation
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
        ddLocal = common.createHtmlElement(
          "span",
          null,
          `<svg class="icon-plan"><use href=#${parent}></use></svg>`,
        );
        break;
      case "public":
        ddLocal = common.createHtmlElement("span", attributes, `group_eye`);
        break;
      case "coulisse":
      case "estradeCoulisse":
        ddLocal = common.createHtmlElement("span", attributes, `shades`);
        break;
      case "entree":
        ddLocal = common.createHtmlElement("span", attributes, "door_sliding");
        break;
      case "loge":
        ddLocal = common.createHtmlElement("span", attributes, `self_care`);
        break;
      case "bancPublicAvantCentre":
      case "bancPublicArriereCentre":
      case "gradinsCentre":
      case "bancPublicAvantCour":
      case "bancPublicArriereCour":
      case "gradinsCour":
        ddLocal = common.createHtmlElement(
          "span",
          attributes,
          `airline_seat_legroom_extra`,
        );
        break;

      default:
        ddLocal = common.createHtmlElement("span", null, null);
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
            console.log("Trouvé");

            break;
          }
          console.log("pas trouvé");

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
        localisation = common.translate_localisation(actorData.parentId);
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
      const div = common.addHtmlElement_fragmentLess(header, "div", attributes);
      console.log(header);
      console.log(div);
      const hgroup = common.addHtmlElement_fragmentLess(div, "hgroup");
      attributes.attType = ["class"];
      attributes.attValue = [color];
      const h1 = common.addHtmlElement_fragmentLess(
        hgroup,
        "h1",
        attributes,
        name,
      );
      common.addHtmlElement_fragmentLess(hgroup, "small", null, "Comédien·ne");
      attributes.attType = ["class"];
      attributes.attValue = ["characterIconWrapper actIcon_modal"];
      const iconwrapper = common.addHtmlElement_fragmentLess(
        div,
        "div",
        attributes,
      );
      common.addActorIcon(iconwrapper, originalIndex, "modal");

      //main
      let boolPart = playData.playMetadata.actDenominationType;
      const Actdeno = boolPart ? "Acte" : "Partie";
      const actN = boolPart ? common.intToRoman(act + 1) : act + 1;
      const partdeno = typ === "trs" ? "transition" : "section";
      const mtitle = common.createHtmlElement(
        "h5",
        null,
        `${Actdeno} ${actN} scène ${sce + 1} – ${partdeno} ${pt + 1}`,
        main,
      );
      attributes = {
        attType: ["class"],
        attValue: ["dlModal"],
      };
      const dl = common.createHtmlElement("dl", attributes, null, main);

      //essaie de récupérer l'index de la pt d'avant
      let prevData;
      const prevIndexes = prevMapIndexes(act, sce, pt, typ);
      //vérifie s'il y a une scène d'avant
      function localize(actorData, dl, booldd) {
        if (actorData.parentId !== undefined) {
          let liLocal = dl;
          if (booldd) {
            liLocal = common.createHtmlElement("li", null, null, dl);
            const dtLocal = common.createHtmlElement(
              "dt",
              null,
              `<span class="material-symbols-rounded">my_location</span> Localisation :`,
              liLocal,
            );
          }
          let localisation = common.translate_localisation(actorData.parentId);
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
              ddLocal = common.createHtmlElement(
                typHtml,
                null,
                `${localisation} <svg class="icon-plan"><use href="#${actorData.parentId}" /></svg>`,
                liLocal,
              );
              break;
            case "public":
              ddLocal = common.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">group_eye</span>`,
                liLocal,
              );
              break;
            case "coulisse":
            case "estradeCoulisse":
              ddLocal = common.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">shades</span>`,
                liLocal,
              );
              break;
            case "entree":
              ddLocal = common.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">door_sliding</span>`,
                liLocal,
              );
              break;
            case "loge":
              ddLocal = common.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">self_care</span>`,
                liLocal,
              );
              break;
            case "loge":
              ddLocal = common.createHtmlElement(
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
              ddLocal = common.createHtmlElement(
                typHtml,
                null,
                `${localisation} <span class="material-symbols-rounded">airline_seat_legroom_extra</span>`,
                liLocal,
              );
              break;

            default:
              ddLocal = common.createHtmlElement(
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
          const liChara = common.createHtmlElement("li", null, null, dl);
          const dtChara = common.createHtmlElement(
            "dt",
            null,
            `<span class="material-symbols-rounded">theater_comedy</span> Personnage :`,
            liChara,
          );
          const ddChara = common.createHtmlElement("dd", null, null, liChara);
          ddChara.appendChild(characterName);
        }
      }
      function charaChange(prevActorData, actorData, dl) {
        if (prevActorData.characterName !== actorData.characterName) {
          const liLocal = common.createHtmlElement("li", null, null, dl);
          common.createHtmlElement(
            "dt",
            null,
            `<span class="material-symbols-rounded">change_circle</span> Changement de personnage :`,
            liLocal,
          );
          const prevCh = createCharaLink(prevActorData.characterName);
          const newCh = createCharaLink(actorData.characterName);
          const dd = common.createHtmlElement("dd", null, null, liLocal);
          dd.appendChild(prevCh);
          common.createHtmlElement("span", null, " → ", dd);
          dd.appendChild(newCh);
        } else {
          if (characterName !== undefined) {
            const liChara = common.createHtmlElement("li", null, null, dl);
            const dtChara = common.createHtmlElement(
              "dt",
              null,
              `<span class="material-symbols-rounded">theater_comedy</span> Personnage :`,
              liChara,
            );
            const ddChara = common.createHtmlElement("dd", null, null, liChara);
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
              const liLocal = common.createHtmlElement("li", null, null, dl);
              common.createHtmlElement(
                "dt",
                null,
                `<span class="material-symbols-rounded">move_location</span> Déplacement : `,
                liLocal,
              );

              let prvName = common.translate_localisation(
                prevActorData.parentId,
              );
              let prevLN = iconLoc(prevActorData.parentId);
              console.log(prevLN);
              let newLN = iconLoc(actorData.parentId);
              const dd = common.createHtmlElement("dd", null, null, liLocal);
              dd.appendChild(prevLN);
              common.createHtmlElement("span", null, ` ${prvName} → `, dd);
              common.createHtmlElement("span", null, `${localisation} `, dd);
              dd.appendChild(newLN);
            } else {
              localize(actorData, dl, true);
            }
            //Si changement de personnage

            charaChange(prevActorData, actorData, dl);
            //changement de tenue
            if (prevActorData.costumeIndex !== actorData.costumeIndex) {
              const liLocal = common.createHtmlElement("li", null, null, dl);
              common.createHtmlElement(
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
                const dd = common.createHtmlElement("dd", null, null, liLocal);
                dd.appendChild(prevC);
                common.createHtmlElement("span", null, " → ", dd);
                dd.appendChild(newC);
              } else if (newC) {
                const dd = common.createHtmlElement("dd", null, null, liLocal);
                common.createHtmlElement("span", null, "Rien → ", dd);
                dd.appendChild(newC);
              } else if (prevC) {
                const dd = common.createHtmlElement("dd", null, null, liLocal);
                dd.appendChild(prevC);
                common.createHtmlElement("span", null, " → Rien", dd);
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
              common.createHtmlElement(
                "h5",
                null,
                `${partdeno} ${pt + 1}`,
                main,
              );
              attributes = {
                attType: ["class"],
                attValue: ["dlModal"],
              };
              const dlA = common.createHtmlElement(
                "dl",
                attributes,
                null,
                main,
              );
              localize(actorData, dlA, true);
              let charA = addLink_chara_inModal(
                parseInt(actorData.characterName),
                specialIndexes,
              );
              chara(charA, dlA);
              common.createHtmlElement(
                "h6",
                null,
                `Actions de ${name} :`,
                main,
              );
              createAction_Entries(actorData, main);
              function createAction_Entries(data, target) {
                let attributes = {
                  attType: [],
                  attValue: [],
                };
                const ol = common.createHtmlElement("ol", null, null, target);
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
                  const li = common.createHtmlElement(
                    "li",
                    attributes,
                    null,
                    ol,
                  );
                  attributes = {
                    attType: ["class"],
                    attValue: ["actionVerb"],
                  };
                  //verbe d'action
                  common.createHtmlElement(
                    "span",
                    attributes,
                    `${element}`,
                    li,
                  );
                  //objet

                  if (data.relatedElementId[index]) {
                    common.createHtmlElement("br", null, null, li);
                    let icon;
                    let i = data.relatedElementId[index];

                    let isPrefab = checkPrefab(i);
                    if (isPrefab) {
                      attributes = {
                        attType: ["class"],
                        attValue: ["prefabTarget"],
                      };
                      let placed = actorsData.prefab.findIndex(
                        (element) => element.objectName === i,
                      );
                      if (placed !== -1) {
                        const pfbLink = addLink_pfb_inModal(i, specialIndexes);
                        const spa = common.createHtmlElement(
                          "span",
                          attributes,
                          null,
                          li,
                        );
                        spa.appendChild(pfbLink);
                        //LOOKUP TABLE
                      } else {
                        const name = common.prefab_lookupTable(i, false);
                        common.createHtmlElement(
                          "span",
                          attributes,
                          `${name} (absent du plan)`,
                          li,
                        );
                      }
                    } else {
                      parseInt(i);
                      icon = propsArray[i].objectProperties.icon;
                      //AAAAAAA
                      console.log(i);
                      const pi = actorsData.props.findIndex(
                        (element) => element.objectContent === i,
                      );
                      const propLink = addLink_prp_inModal(
                        i,
                        pi,
                        specialIndexes,
                      );
                      common.createHtmlElement("span", attributes, icon, li);
                      li.appendChild(propLink);
                    }
                  }
                  if (data.relationType[index]) {
                    //personne
                    common.createHtmlElement("br", null, null, li);
                    attributes = {
                      attType: ["class"],
                      attValue: ["actorTarget"],
                    };
                    let name;
                    let i = data.relationType[index];
                    const spa = common.createHtmlElement(
                      "span",
                      attributes,
                      null,
                      li,
                    );
                    let isPrefab = checkActorPrefab(i);
                    if (isPrefab) {
                      name = common.actors_lookupTable(i, true); //LOOKUP TABLE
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
                        spa.innerHTML = `${name} (absent·e du plan)`;
                      }
                    }
                  }
                  if (data.bezierBend[index]) {
                    common.createHtmlElement("br", null, null, li);
                    attributes = {
                      attType: ["class"],
                      attValue: ["comment"],
                    };
                    let text = data.bezierBend[index];
                    common.createHtmlElement("span", attributes, text, li);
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
          console.log(actorsData.actors);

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
                const li = common.createHtmlElement("li", null, null);
                const orgI = actor.objectContent;
                const action = actor.relationComment[found];
                const objectI = actor.relatedElementId[found];
                const destI = actor.relationType[found];
                const aN = addLink_actor_inModal(
                  li,
                  orgI,
                  index,
                  specialIndexes,
                );
                //Tester !!

                //verbe d'action
                common.createHtmlElement("span", null, ` ${action} `, li);
                //objet
                if (objectI !== "" && objectI !== undefined) {
                  let i = parseInt(objectI);
                  const ico = propsArray[i].objectProperties.icon;
                  attributes = {
                    attType: ["class"],
                    attValue: ["material-symbols-rounded"],
                  };
                  common.createHtmlElement("span", attributes, `${ico}`, li);
                  const pi = actorsData.props.findIndex(
                    (element) => element.objectContent === i,
                  );
                  let ln;
                  if (pi !== -1) {
                    ln = addLink_prp_inModal(i, pi, specialIndexes);
                  } else {
                    ln = common.createHtmlElement(
                      "span",
                      null,
                      ` ${propsArray[i].objectName} (absent du plan) `,
                    );
                  }
                  li.appendChild(ln);
                }
                if (destI !== "" && destI !== undefined) {
                  let i = parseInt(destI);
                  const pi = actorsData.actors.findIndex(
                    (element) => element.objectContent === i,
                  );
                  attributes = {
                    attType: ["class"],
                    attValue: ["material-symbols-rounded"],
                  };
                  common.createHtmlElement(
                    "span",
                    attributes,
                    `alternate_email`,
                    li,
                  );
                  const ln = addLink_actor_inModal(li, i, pi, specialIndexes);
                }
                actionsHtml.push(li);
              }
              createSingleAction();
            }
          }
          if (actionsHtml.length > 0) {
            actionsHtml.reverse();
            common.createHtmlElement(
              "h6",
              null,
              `Actions adressées à ${name} :`,
              main,
            );
            const ol = common.createHtmlElement("ol", null, null, main);
            for (const element of actionsHtml) {
              ol.appendChild(element);
            }
          }
        }
        let ac2 = act;
        let sc2 = sce;
        let pt2 = pt;
        let ty2 = typ;
        let indexes2 = [ac2, sc2, pt2, ty2];
        let boolEndSc = false;
        let maxpt2 = playData.acts[ac2].scenes[sc2].sceneParts.length;
        maxpt2 = maxpt2 > 0 ? maxpt2 - 1 : maxpt2;
        let maxTs2 = playData.acts[ac2].scenes[sc2].sceneTransitions.length;
        maxTs2 = maxTs2 > 0 ? maxTs2 - 1 : maxTs2;
        let n = 0;
        while (boolEndSc === false) {
          console.log(maxTs2);
          console.log(indexes2[2]);
          console.log(maxpt2);

          if (maxTs2 === 0 && indexes2[2] === maxpt2) {
            //stop à max section si pas de transi
            boolEndSc = true;
          } else if (indexes2[3] === "trs" && indexes2[2] === maxTs2) {
            //stop à max transi
            console.log("true");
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
            fillActions(data, actoDat, indexes2[2]);
            if (boolEndSc === false) {
              common.createHtmlElement("hr", null, null, main);
            }
          }
          indexes2 = nextMapIndexes(
            indexes2[0],
            indexes2[1],
            indexes2[2],
            indexes2[3],
          );
        }
      }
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
        const div_chr = common.addHtmlElement_fragmentLess(
          header,
          "div",
          attributes,
        );
        const hgroup_chr = common.addHtmlElement_fragmentLess(
          div_chr,
          "hgroup",
        );
        common.addHtmlElement_fragmentLess(
          hgroup_chr,
          "h1",
          attributes,
          `${chrName}<span class="material-symbols-rounded">theater_comedy</span>`,
        );
        common.addHtmlElement_fragmentLess(
          hgroup_chr,
          "small",
          null,
          "Personnage",
        );
      }
      //Head
      headerChara();
      //Main
      let boolPart_chr = playData.playMetadata.actDenominationType;
      const Actdeno_chr = boolPart_chr ? "Acte" : "Partie";
      const actN_chr = boolPart_chr ? common.intToRoman(act + 1) : act + 1;
      function setUpMainChr() {
        common.createHtmlElement(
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
      setUpMainChr();
      const dl_chr = common.createHtmlElement("dl", attributes, null, main);
      //cherche des correspondances acteur perso dans parts
      actorsData = playData.acts[act].scenes[sce].sceneParts;
      let actIFd = [];
      let tp = [];
      let sn = [];
      let actOI = [];
      const strPlayi = playi.toString();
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
      console.log(actIFd);

      if (actIFd.length > 0) {
        const liCh = common.createHtmlElement("li", null, null, dl_chr);
        actIFd;
        // actOI = [...new Set(actOI)];
        const dt_chr = common.createHtmlElement(
          "dt",
          null,
          `Comédien·nes jouant ce personnage :`,
          liCh,
        );
        const dd_chr = common.createHtmlElement("dd", null, null, dt_chr);
        for (let index = 0; index < actIFd.length; index++) {
          const element = actIFd[index];
          if (actIFd.length > 1 && index > 0) {
            common.createHtmlElement("span", null, `</br>`, dd_chr);
          }
          // console.log(actOI);

          console.log(actIFd);
          console.log(actOI);

          const partdeno = tp[index] === "trs" ? "transition" : "section";
          const sctDen = common.createHtmlElement(
            "span",
            null,
            `${partdeno} ${sn[index] + 1} → `,
            dd_chr,
          );
          let spIndexes = {
            act: act,
            sce: sce,
            pt: sn[index],
            typ: tp[index],
          };
          const lk_chr = addLink_actor_inModal(
            dd_chr,
            actOI[index],
            actIFd[index],
            spIndexes,
          );
        }
      }

      break;
    case "prp":
      //ATTENTION playi N EST en fait pas PLAYI CAR POSSIBILITE DE METTRE DES OBJETS HORS SCENE, le vrai playi est playI
      let propsData =
        typ === "scn"
          ? playData.acts[act].scenes[sce].sceneParts[pt].props
          : playData.acts[act].scenes[sce].sceneTransitions[pt].props;
      let propPlayData;
      const playI = propsData.findIndex(
        (element) => element.objectContent === parseInt(playi),
      );
      //possible que ce soit -1 si pas trouvé
      //variable vers les données si trouvées
      propPlayData = playI !== -1 ? propsData[playI] : propPlayData;

      //pour le tableau qui regroupe toutes les apparitions
      const propData = propsArray[playi];
      const propName = propData.objectName;
      const propIcon = propData.objectProperties.icon;

      //HEADER
      function headerProp() {
        attributes = {
          attType: ["class"],
          attValue: ["descriptionModal_title"],
        };
        const div_Prop = common.addHtmlElement_fragmentLess(
          header,
          "div",
          attributes,
        );
        const hgroup_Prop = common.addHtmlElement_fragmentLess(
          div_Prop,
          "hgroup",
        );
        common.addHtmlElement_fragmentLess(
          hgroup_Prop,
          "h1",
          attributes,
          `${propName}<span class="material-symbols-rounded">${propIcon}</span>`,
        );
        common.addHtmlElement_fragmentLess(
          hgroup_Prop,
          "small",
          null,
          "Objet de scène",
        );
      }
      headerProp();

      //MAIN
      let boolPart_prop = playData.playMetadata.actDenominationType;
      const Actdeno_prop = boolPart_prop ? "Acte" : "Partie";
      const prppartdeno = typ === "scn" ? "section" : "transition";
      const actN_prop = boolPart_prop ? common.intToRoman(act + 1) : act + 1;
      function setUpMainProp() {
        common.createHtmlElement(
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
      const dl_prop = common.createHtmlElement("dl", attributes, null, main);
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
                const liLocal_prp = common.createHtmlElement(
                  "li",
                  null,
                  null,
                  dl_prop,
                );
                common.createHtmlElement(
                  "dt",
                  null,
                  `<span class="material-symbols-rounded">move_item</span> Déplacement : `,
                  liLocal_prp,
                );
                const prvName_prop = common.translate_localisation(
                  prevPrpData.parentId,
                );
                const prevLN_prp = iconLoc(prevPrpData.parentId);

                console.log(propPlayData.parentId);
                const newLN_prp = iconLoc(propPlayData.parentId);
                const dd_prp = common.createHtmlElement(
                  "dd",
                  null,
                  null,
                  liLocal_prp,
                );
                dd_prp.appendChild(prevLN_prp);
                common.createHtmlElement(
                  "span",
                  null,
                  ` ${prvName_prop} → `,
                  dd_prp,
                );
                common.createHtmlElement("span", null, `${propLocal} `, dd_prp);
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
          propLocal = common.translate_localisation(propPlayData.parentId);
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
        if (element.relatedElementId) {
          found = element.relatedElementId.findIndex(
            (element) => element === playi,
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
        const hUse_prp = common.createHtmlElement(
          "h6",
          null,
          `<span class="material-symbols-rounded">manufacturing</span> Utilisations : `,
          dl_prop,
        );
        const ul_prp = common.createHtmlElement("ul", null, null, main);
        for (let index = 0; index < actorUseI.length; index++) {
          const actorI = actorUseI[index];
          const actorP = actorsData.actors[actorI];
          const actionProp = actorP.relationComment[actionI[index]];
          const li_prp = common.createHtmlElement("li", null, null, ul_prp);
          addLink_actor_inModal(li_prp, origActI[index], actorI, indexes);
          common.createHtmlElement(
            "span",
            null,
            ` → ${actionProp} <span class="material-symbols-rounded">${propIcon}</span> ${common.minimizeFirstLetter(propName)}`,
            li_prp,
          );
        }
      }

      common.createHtmlElement("hr", null, null, main);

      //MOVES OTHERS ARRAYS
      otherScenesLoc();
      function otherScenesLoc() {
        common.createHtmlElement("h5", null, `Toutes les scènes`, main);
        attributes = {
          attType: ["class"],
          attValue: ["dlModal-2"],
        };
        const dl_prop = common.createHtmlElement("dl", attributes, null, main);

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
            const liLocal = common.createHtmlElement("li", null, null);
            const dtLocal = common.createHtmlElement(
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
                ddLocal = common.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <svg class="icon-plan"><use href="#${propPlayData.parentId}" /></svg>`,
                  liLocal,
                );
                break;
              case "public":
                ddLocal = common.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">group_eye</span>`,
                  liLocal,
                );
                break;
              case "coulisse":
              case "estradeCoulisse":
                ddLocal = common.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">shades</span>`,
                  liLocal,
                );
                break;
              case "entree":
                ddLocal = common.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">door_sliding</span>`,
                  liLocal,
                );
                break;
              case "loge":
                ddLocal = common.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">self_care</span>`,
                  liLocal,
                );
                break;
              case "loge":
                ddLocal = common.createHtmlElement(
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
                ddLocal = common.createHtmlElement(
                  "dd",
                  null,
                  `${propLocal} <span class="material-symbols-rounded">airline_seat_legroom_extra</span>`,
                  liLocal,
                );
                break;

              default:
                ddLocal = common.createHtmlElement(
                  "dd",
                  null,
                  propLocal,
                  liLocal,
                );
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
                    const liLocal_prp = common.createHtmlElement(
                      "li",
                      null,
                      null,
                      // dl_prop,
                    );
                    common.createHtmlElement(
                      "dt",
                      null,
                      `<span class="material-symbols-rounded">move_location</span> ${Actdeno_prop} ${actP + 1}, scène ${sceP + 1}, ${sectDeno} ${ptP + 1} : `,
                      liLocal_prp,
                    );
                    const prvName_prop = common.translate_localisation(
                      prevPrpData.parentId,
                    );
                    const prevLN_prp = iconLoc(prevPrpData.parentId);

                    propLocal = common.translate_localisation(
                      presPrpData.parentId,
                    );
                    const newLN_prp = iconLoc(presPrpData.parentId);
                    const dd_prp = common.createHtmlElement(
                      "dd",
                      null,
                      null,
                      liLocal_prp,
                    );
                    dd_prp.appendChild(prevLN_prp);
                    common.createHtmlElement(
                      "span",
                      null,
                      ` ${prvName_prop} → `,
                      dd_prp,
                    );
                    common.createHtmlElement(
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
                    propLocal = common.translate_localisation(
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
                // propLocal = common.translate_localisation(presPrpData.parentId);
                // const liLocal_prp = localizePropCustom(
                //   presPrpData,
                //   actP,
                //   sceP,
                //   sectDeno,
                //   ptP,
                //   propLocal,
                // );
                // let actions = giveActions(prevPropIndexes);
                // //Ranger toutes les actions dans li associé
                // console.log(actions);
                // for (const element of actions) {
                //   liLocal_prp.appendChild(element);
                // }
                // htmlArray.push(liLocal_prp);
                //IL FAUDRA TESTER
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
            if (element.relatedElementId) {
              found = element.relatedElementId.findIndex(
                (element) => element === playi,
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
              const dd = common.createHtmlElement("dd", null, null);

              addLink_actor_inModal(dd, orAI[index], i, specialIndexes);
              common.createHtmlElement(
                "span",
                null,
                ` → ${actionProp} <span class="material-symbols-rounded">${propIcon}</span> ${common.minimizeFirstLetter(propName)} `,
                dd,
              );
              if (OrADI[index] !== "") {
                console.log(orAI[index]);

                common.createHtmlElement(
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
                  common.createHtmlElement(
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
          console.log("entrée dans while");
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
                    const liLocal_prp = common.createHtmlElement(
                      "li",
                      null,
                      null,
                      // dl_prop,
                    );
                    common.createHtmlElement(
                      "dt",
                      null,
                      `<span class="material-symbols-rounded">move_location</span> ${Actdeno_prop} ${actP + 1}, scène ${sceP + 1}, ${sectDeno} ${ptP + 1} : `,
                      liLocal_prp,
                    );
                    const prvName_prop = common.translate_localisation(
                      presPrpData.parentId,
                    );
                    propLocal = common.translate_localisation(
                      prevPrpData.parentId,
                    );
                    const prevLN_prp = iconLoc(presPrpData.parentId);

                    console.log(prevPrpData.parentId);
                    const newLN_prp = iconLoc(prevPrpData.parentId);
                    const dd_prp = common.createHtmlElement(
                      "dd",
                      null,
                      null,
                      liLocal_prp,
                    );
                    dd_prp.appendChild(prevLN_prp);
                    common.createHtmlElement(
                      "span",
                      null,
                      ` ${prvName_prop} → `,
                      dd_prp,
                    );
                    common.createHtmlElement(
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
                    propLocal = common.translate_localisation(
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
                  propLocal = common.translate_localisation(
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
          const liLocal = common.createHtmlElement("li", null, null, dl_prop);
          const dtLocal = common.createHtmlElement(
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
              ddLocal = common.createHtmlElement(
                "dd",
                null,
                `${propLocal} <svg class="icon-plan"><use href="#${propPlayData.parentId}" /></svg>`,
                liLocal,
              );
              break;
            case "public":
              ddLocal = common.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">group_eye</span>`,
                liLocal,
              );
              break;
            case "coulisse":
            case "estradeCoulisse":
              ddLocal = common.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">shades</span>`,
                liLocal,
              );
              break;
            case "entree":
              ddLocal = common.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">door_sliding</span>`,
                liLocal,
              );
              break;
            case "loge":
              ddLocal = common.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">self_care</span>`,
                liLocal,
              );
              break;
            case "loge":
              ddLocal = common.createHtmlElement(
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
              ddLocal = common.createHtmlElement(
                "dd",
                null,
                `${propLocal} <span class="material-symbols-rounded">airline_seat_legroom_extra</span>`,
                liLocal,
              );
              break;

            default:
              ddLocal = common.createHtmlElement(
                "dd",
                null,
                propLocal,
                liLocal,
              );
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
        const div_cst = common.addHtmlElement_fragmentLess(
          header,
          "div",
          attributes,
        );
        const hgroup_cst = common.addHtmlElement_fragmentLess(
          div_cst,
          "hgroup",
        );
        common.addHtmlElement_fragmentLess(
          hgroup_cst,
          "h1",
          attributes,
          `${cstNam}<span class="material-symbols-rounded">styler</span>`,
        );
        common.addHtmlElement_fragmentLess(hgroup_cst, "small", null, "Tenue");
      }
      headerCst();
      generateCostumeTable(playi, main);
      function giveDefaultChr(i, indexes, target) {
        const chI = parseInt(costumesArray[i].parentId);
        if (chI !== "") {
          const l = addLink_chara_inModal(chI, indexes);
          const dlCs = common.createHtmlElement("dl", null, null, target);
          const dtCs = common.createHtmlElement(
            "dt",
            null,
            `<span class="material-symbols-rounded">theater_comedy</span> Personnage associé à cette tenue : `,
            dlCs,
          );
          const ddCs = common.createHtmlElement("dd", null, null, dlCs);
          ddCs.appendChild(l);
        }
      }
      giveDefaultChr(playi, indexes, main);
      findActorsWearing(playi, indexes, main, ActdenoCst);
      function findActorsWearing(i, indexes, target, actDeno) {
        const h6Cs = common.createHtmlElement(
          "h6",
          null,
          "Comédien·nes portant cette tenue :",
          target,
        );
        attributes = {
          attType: ["class"],
          attValue: ["dlModal"],
        };
        const adlc = common.createHtmlElement("dl", attributes, null, target);
        function liDtDD(actLink, sceneCoord) {
          const alic = common.createHtmlElement("li", null, null, adlc);
          const adt = common.createHtmlElement("dt", null, null, alic);
          adt.appendChild(actLink);
          const add = common.createHtmlElement("dd", null, sceneCoord, alic);
        }
        let actsA = [];
        let scenesA = [];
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
                playiAct.push(iA);
                origI.push(transActors[iA].objectContent);
                const newIx = {
                  act: acI,
                  sce: scI,
                  pt: stI,
                  typ: "scn",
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
            const ddC = `${actDeno} ${actsA[index]}, scène ${scenesA[index]}`;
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
      const actFab = prefab.nameToIndex[playi]; //pour trouver le pfb dans les données actor
      let pfpli = pfbsData.findIndex((element) => element.objectName === playi);
      const pfbPlayData = pfbsData[pfpli];
      const pfbOrI = pfbPlayData.objectName;
      const pfbName = common.capitalizeFirstLetter(
        prefab.prefabPseudoArray[playi],
      );

      function headerPfb() {
        attributes = {
          attType: ["class"],
          attValue: ["descriptionModal_title"],
        };
        const div_Pfb = common.addHtmlElement_fragmentLess(
          header,
          "div",
          attributes,
        );
        const hgroup_Pfb = common.addHtmlElement_fragmentLess(
          div_Pfb,
          "hgroup",
        );
        common.addHtmlElement_fragmentLess(
          hgroup_Pfb,
          "h1",
          attributes,
          `${pfbName}`,
        );
        common.addHtmlElement_fragmentLess(
          hgroup_Pfb,
          "small",
          null,
          "Objet de scène",
        );
        //HAHA
        common.addPrefab(pfbOrI, div_Pfb);
      }
      headerPfb();

      //MAIN
      let boolPart_pfb = playData.playMetadata.actDenominationType;
      const Actdeno_pfb = boolPart_pfb ? "Acte" : "Partie";
      const actN_pfb = boolPart_pfb ? common.intToRoman(act + 1) : act + 1;
      const pfbpartdeno = typ === "scn" ? "section" : "transition";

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

                const liLocal_pfb = common.createHtmlElement(
                  "li",
                  null,
                  null,
                  dl_pfb,
                );
                common.createHtmlElement(
                  "dt",
                  null,
                  `<span class="material-symbols-rounded">move_item</span> Déplacement : `,
                  liLocal_pfb,
                );
                const prvName_pfb = common.translate_localisation(
                  prevPfbData.parentId,
                );
                const prevLN_pfb = iconLoc(prevPfbData.parentId);

                console.log(pfbPlayData.parentId);
                const newLN_pfb = iconLoc(pfbPlayData.parentId);
                const dd_pfb = common.createHtmlElement(
                  "dd",
                  null,
                  null,
                  liLocal_pfb,
                );
                dd_pfb.appendChild(prevLN_pfb);
                common.createHtmlElement(
                  "span",
                  null,
                  ` ${prvName_pfb} → `,
                  dd_pfb,
                );
                common.createHtmlElement("span", null, `${pfbLoca} `, dd_pfb);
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
            common.createHtmlElement(
              "h6",
              null,
              `<span class="material-symbols-rounded">manufacturing</span> Utilisations : `,
              dl_pfb,
            );
            const ul_pfb = common.createHtmlElement("ul", null, null, main);
            for (let index = 0; index < actorUseI.length; index++) {
              const actorI = actorUseI[index];
              const actorP = actorsData[actorI];
              const actionPfb = actorP.relationComment[actionI[index]];
              const li_pfb = common.createHtmlElement("li", null, null, ul_pfb);
              addLink_actor_inModal(li_pfb, origActI[index], actorI, indexes);
              common.createHtmlElement(
                "span",
                null,
                ` → ${actionPfb} </span>  <span class="material-symbols-rounded">scene</span> ${common.minimizeFirstLetter(pfbName)}`,
                li_pfb,
              );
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
          common.createHtmlElement(
            "h5",
            null,
            `${Actdeno_pfb} ${actN_pfb} scène ${sce + 1}, ${pfbpartdeno} ${pt + 1}`,
            main,
          );
          attributes = {
            attType: ["class"],
            attValue: ["dlModal"],
          };
          const dl_pfb = common.createHtmlElement("dl", attributes, null, main);

          if (pfbPlayData !== undefined) {
            if (pfbPlayData.parentId !== undefined) {
              pfbLoca = common.translate_localisation(pfbPlayData.parentId);
              givePrevMovPfb(pfbPlayData, act, sce, pt, typ, pfbLoca, dl_pfb);
            }
          }
          if (pfbActorsData.length > 0) {
            giveActionsPfb(pfbActorsData, dl_pfb, indexes);
          }
        }
      }
      pfbscInfo(pfbPlayData, act, sce, pt, typ, pfbActorsData);
      common.createHtmlElement("hr", null, null, main);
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
      common.createHtmlElement(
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

  const article = common.createHtmlElement("article", null, null, target);
  let attributes = {
    attType: ["open"],
    attValue: ["true"],
  };
  const details = common.createHtmlElement(
    "details",
    attributes,
    null,
    article,
  );
  attributes = {
    attType: ["role", "class"],
    attValue: ["button", "outline"],
  };
  const summary = common.createHtmlElement(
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
    common.createHtmlElement("hr", null, null, details);
    const table = common.createHtmlElement("table", attributes, null, details);
    const thead = common.createHtmlElement("thead", null, null, table);
    const tr = common.createHtmlElement("tr", null, null, thead);

    common.createHtmlElement(
      "th",
      null,
      `<span class="material-symbols-rounded" title="Élément" aria-label="Élément">apparel</span>`,
      tr,
    );
    common.createHtmlElement(
      "th",
      null,
      `<span class="material-symbols-rounded" title="Partie du corps" aria-label="Partie du corps">accessibility</span>`,
      tr,
    );
    const tbody = common.createHtmlElement("tbody", null, null, table);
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
              let row = common.addTableRowHtml(target, colNumber);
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
    common.addHtmlElement(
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
      common.addHtmlElement(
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
