import * as scenes from "./sceneDescription.js";

export const sceneObjectPrefix = "scn";
export const transitionObjectPrefix = "trs";

let userName = "Jérémie";

let currentMetaData;
let sceneCount = scenes.currentSceneNumber;
let subsceneCount = scenes.currentSubSceneNumber;
let boolIsTransition = scenes.boolIsTransition;

class metaData {
  constructor(
    type,
    sceneCount,
    subsceneCount,
    creationDate,
    lastEditionDate,
    authors,
    lastAuthor,
  ) {
    this.type = type;
    this.sceneCount = sceneCount;
    this.subsceneCount = subsceneCount;
    this.creationDate = creationDate;
    this.lastEditionDate = lastEditionDate;
    this.authors = authors;
    this.lastAuthor = lastAuthor;
  }
}

class resourceObject {
  constructor(metaData, characters, actors, costumes, props) {
    this.metaData = metaData;
    this.characters = characters;
    this.actors = actors;
    this.costumes = costumes;
    this.props = props;
  }
}

export const loadLocalStorageData = (filename) => {
  let retrievedData = localStorage.getItem(filename);
  if (retrievedData) {
    const data = JSON.parse(retrievedData);
    return data;
  } else {
    console.log(`${filename} n'existe pas`);
  }
};

export function initMetaData(boolIsTransition) {
  const today = fetchNewDate();
  let authors = [];
  const currentAuthor = userName;
  authors.push(userName);
  const type = "pln";
  const newMetaData = new metaData(
    type,
    sceneCount,
    subsceneCount,
    today,
    today,
    authors,
    currentAuthor,
  );
  console.log(newMetaData);
  return newMetaData;
}

export function saveNewFile(boolIsResourceFile) {
  //new meta
  currentMetaData = initMetaData(boolIsTransition);
  const newResourceFile = new resourceObject(
    currentMetaData,
    character.characterArray,
    character.actorArray,
    costumes.costumesArray,
    props.propsArray,
  );
  return newResourceFile;
}

export function overwriteFile(file) {
  // metaData
  let metaData = file.metaData;
  const today = fetchNewDate();
  //update sceneCount
  metaData.sceneCount =
    metaData.sceneCount === sceneCount ? metaData.sceneCount : sceneCount;
  metaData.sceneCount =
    metaData.subsceneCount === subsceneCount
      ? metaData.subsceneCount
      : subsceneCount;
  const currentAuthor = userName;
  metaData.lastEditionDate = today;
  const boolExistingName = metaData.authors.find(
    (element) => element === currentAuthor,
  );
  console.log(boolExistingName);
  if (!boolExistingName) {
    metaData.authors.push(currentAuthor);
  }
  metaData.lastAuthor =
    metaData.lastAuthor === currentAuthor ? metaData.lastAuthor : currentAuthor;
}

//JSON SAVE
const downloadJSONFile = (fileObject) => {
  const link = document.createElement("a");
  const jsonElement = JSON.stringify(fileObject);
  const file = new Blob([jsonElement], { type: "application/json" });
  link.href = URL.createObjectURL(file);
  link.download = "testDeck";
  link.click();
  URL.revokeObjectURL(link.href);
};

const deleteLocalStorageData = (filename) => {
  localStorage.removeItem(filename);
};

export function fetchNewDate() {
  return new Date();
}
