import * as main from "./main_plans.js";
import * as common from "./plans_common.js";

export const cat_actorSlot_html = document.getElementById("cat_actorSlot");
const actorPrefix = "act";

export let cat_act_export;

export let actorArray;

export function launchActor() {
  console.log(main.actorArray);
  if (main.actorArray !== undefined) {
    let actorArray = main.actorArray.slice(); //copie indépendante
    console.log("HERE");
    cat_actorSlot_html.innerHTML = "";
    for (let index = 0; index < actorArray.length; index++) {
      const element = actorArray[index];
      if (element.deleteFlag === false) {
        const catPrefix = "cat";
        const id = `${catPrefix}${actorPrefix}${index}`;
        const name = element.actorName;
        const color = element.color;
        const attributes = {
          attType: ["class", "id", "title", "aria-label", "data-index"],
          attValue: ["cat_objectSlot actB outline", id, name, name, index],
        };
        const btn = common.createHtmlElement("button", attributes);
        cat_actorSlot_html.appendChild(btn);
        // console.log(cat_actorSlot_html);

        common.addActorIcon(btn, index, catPrefix);
        attributes.attType = ["for", "class", "data-index"];
        attributes.attValue = [id, `${color} cat_actorLabel`, index];
        const label = common.createHtmlElement(
          "label",
          attributes,
          `<small>${name}</small>`,
        );
        btn.appendChild(label);
      }
    }
    cat_act_export = cat_actorSlot_html;
    console.log("EXPORT");
  } else {
    console.log("NO ACTOR DATA TO PROCESS");
  }
}
