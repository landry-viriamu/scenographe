import * as common from "./plans_common.js";

const prefix = "pfb";

export function addPfbData(i) {
  const newPfb = common.objectCreator(
    prefix,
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
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    i,
  );
  return newPfb;
}

export const prefabPseudoArray = [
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
export const nameToIndex = [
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
