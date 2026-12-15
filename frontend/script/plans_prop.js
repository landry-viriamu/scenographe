import * as main from "./main_plans.js";
import * as common from "./plans_common.js";

export let cat_prp_export;
export const cat_propSlot_html = document.getElementById("cat_propSlot");

const propPref = "prp";
const weightConfig = {
  minSize: 1,
  maxSize: 4,
  maxWeight: 325,
  minWeight: 100,
};

let propsArray;

export function launchProp() {
  if (main.actorArray !== undefined) {
    propsArray = main.propsArray.slice(); //copie séparée
    prop_fillCatalog();
  }
}

function prop_fillCatalog() {
  for (let index = 0; index < propsArray.length; index++) {
    const element = propsArray[index];
    if (element.deleteFlag === false) {
      const catPref = "cat_";
      const iconName = element.objectProperties.icon;
      const size = element.objectProperties.size;
      const name = element.objectName;
      const id = `${catPref}${propPref}${index}`;
      const attributes = {
        attType: [
          "class",
          "id",
          "title",
          "aria-label",
          "data-index",
          "data-type",
        ],
        attValue: ["cat_objectSlot prop outline", id, name, name, index, "prp"],
      };
      const btn = common.createHtmlElement("button", attributes);
      addNewIcon(iconName, size, btn, id);
      cat_propSlot_html.appendChild(btn);
      attributes.attType = ["for"];
      attributes.attValue = [id];
      const label = common.createHtmlElement(
        "label",
        attributes,
        `<small>${name}</small>`,
      );
      btn.appendChild(label);
    }
  }
  cat_prp_export = cat_propSlot_html;
}

function addNewIcon(content, size, target, id) {
  const attributes = {
    attType: ["class", "id"],
    attValue: ["props propsEditorMenu", `${id}-icon`],
  };
  const icon = common.createHtmlElement("div", attributes, content, target);
  icon.style.setProperty("--icon-font-size", `${size}rem`);
  icon.style.fontSize = `${size}rem`;
  icon.style.fontWeight = adaptFontWeight(weightConfig, size);
}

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
