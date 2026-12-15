const playScreenBtn = document.getElementById("playScreenBtn");
const burgerMenu = document.querySelector(".burgerMenu");
const burgerClose = document.querySelector(".closeBurger");
const prevScn = document.getElementById("prevScn");
const nextScn = document.getElementById("nextScn");
let userName;
let actorArray;
let characterArray;
let burgerOpened = false;
const curPlayIdKey = "currentPlayId";
let idData;
let curPlay_id;
let playData;
let currentScene = parseInt(document.body.dataset.index);
const indexes = [
  {
    act: 0,
    sce: 0,
  },
  {
    act: 0,
    sce: 1,
  },
  {
    act: 0,
    sce: 2,
  },
  {
    act: 0,
    sce: 3,
  },
  {
    act: 0,
    sce: 4,
  },
  {
    act: 1,
    sce: 0,
  },
  {
    act: 1,
    sce: 1,
  },
  {
    act: 1,
    sce: 2,
  },
  {
    act: 1,
    sce: 3,
  },
  {
    act: 1,
    sce: 4,
  },
  {
    act: 2,
    sce: 0,
  },
  {
    act: 2,
    sce: 1,
  },
  {
    act: 2,
    sce: 2,
  },
  {
    act: 2,
    sce: 3,
  },
  {
    act: 3,
    sce: 0,
  },
  {
    act: 3,
    sce: 1,
  },
  {
    act: 3,
    sce: 2,
  },
  {
    act: 4,
    sce: 0,
  },
];

function loadPlayData() {}

function loadResData() {
  let data = loadFromLocalStorage(`res-${curPlay_id}`);
  if (data) {
    actorArray = data.actors;
    characterArray = data.characters;
  }
}

function loadFromLocalStorage(key) {
  let data = localStorage.getItem(key);
  if (data) {
    data = JSON.parse(data);
    return data;
  } else {
    return null;
  }
}

function launchThemeButton() {
  const thmBtn = document.querySelector(".toggleTheme");
  const thmIco = document.querySelector(".icon-theme-toggle");
  themeSwitch(thmBtn, thmIco);
  function themeSwitch(button, icon) {
    function calculateSettingAsThemeString({
      localStorageTheme,
      systemSettingDark,
    }) {
      if (localStorageTheme !== null) {
        document
          .querySelector("html")
          .setAttribute("data-theme", localStorageTheme);
        const iconLoaded =
          localStorageTheme === "dark"
            ? "icon-theme-toggle moon"
            : "icon-theme-toggle";
        icon.setAttribute("class", iconLoaded);
      }

      if (systemSettingDark.matches) {
        icon.setAttribute("class", "icon-theme-toggle moon");
        return "dark";
      }
      icon.setAttribute("class", "icon-theme-toggle");
      return "light";
    }

    //check in localstorage
    const localStorageTheme = localStorage.getItem("theme");
    const systemSettingDark = window.matchMedia("(prefers-color-scheme: dark)");

    let currentThemeSetting = calculateSettingAsThemeString({
      localStorageTheme,
      systemSettingDark,
    });

    button.addEventListener("click", () => {
      const newTheme = currentThemeSetting === "dark" ? "light" : "dark";

      // update the button text
      const newCta =
        newTheme === "dark" ? "Change to light theme" : "Change to dark theme";
      const newIcon =
        newTheme === "dark" ? "icon-theme-toggle moon" : "icon-theme-toggle";
      // use an aria-label if you are omitting text on the button
      // and using sun/moon icons, for example
      button.setAttribute("aria-label", newCta);
      icon.setAttribute("class", newIcon);

      // update theme attribute on HTML to switch theme in CSS
      document.querySelector("html").setAttribute("data-theme", newTheme);

      // update in local storage
      localStorage.setItem("theme", newTheme);

      // update the currentThemeSetting in memory
      currentThemeSetting = newTheme;
    });
  }
}

function listeners() {
  launchThemeButton();
  playnavigation();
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
}

function playnavigation() {
  const index = parseInt(document.body.dataset.index);
  function loadPage(pageIndex) {
    window.location.href = `division-${pageIndex}.html`;
    console.log("attempt to load page");
  }
  const checkUpperLimit = (index) => {
    if (index === 17) {
      nextScn.disabled = true;
    }
  };
  const checkLowerLimit = (index) => {
    if (index === 0) {
      prevScn.disabled = true;
    }
  };
  checkLowerLimit(index);
  checkUpperLimit(index);
  nextScn.addEventListener("click", () => {
    let index = parseInt(document.body.dataset.index);
    index = index < 17 ? index + 1 : index;
    loadPage(index);
  });
  prevScn.addEventListener("click", () => {
    let index = parseInt(document.body.dataset.index);
    index = index > 0 ? index - 1 : index;
    console.log(index);
    loadPage(index);
  });
}

addEventListener("load", () => {
  listeners();
  init();
});

function turnIntoClassName(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/Œ/g, "OE")
    .replace(/æ/g, "ae")
    .replace(/Æ/g, "AE")
    .replace(/\s+/g, "");
}

function updateDistrib(playData) {
  let results = [];
  if (currentScene >= 0) {
    const i = indexes[currentScene];
    console.log(playData.acts[i.act]);

    if (playData.acts[i.act] !== undefined) {
      console.log("pass");

      if (playData.acts[i.act].scenes[i.sce] !== undefined) {
        const data = playData.acts[i.act].scenes[i.sce].sceneParts;
        for (let index = 0; index < data.length; index++) {
          const actors = data[index].actors;
          for (let index = 0; index < actors.length; index++) {
            const actor = actors[index];
            if (
              actor.characterName !== undefined &&
              actor.characterName !== "" &&
              actor.characterName !== null
            ) {
              const actUnit = {
                oi: parseInt(actor.objectContent),
                chi: parseInt(actor.characterName),
              };
              results.push(actUnit);
            }
          }
        }
        const uniRes = results.reduce((acc, item) => {
          if (!acc.some((el) => el.oi === item.oi)) {
            acc.push(item);
          }
          return acc;
        }, []);
        console.log(uniRes);
        uniRes.forEach((el) => {
          const chaNam = characterArray[el.chi].characterName;
          const clsNam = turnIntoClassName(chaNam);
          const actNam = actorArray[el.oi].actorName;
          const color = actorArray[el.oi].color;
          let chaHtml = document.querySelectorAll(`.${clsNam}`);
          if (chaHtml !== undefined) {
            for (const element of chaHtml) {
              element.classList.add(color);
              if (element.localName === "dd") {
                if (!element.innerText) {
                  element.innerText = actNam;
                } else {
                  element.innerText += `, ${actNam}`;
                  if (element.classList.contains("default-color")) {
                  } else {
                    element.classList.add("default-color");
                  }
                }
              }
            }
          }
        });
      }
    }
  } else {
    return;
  }
}

async function init() {
  idData = loadFromLocalStorage(curPlayIdKey);
  curPlay_id = idData.id;
  await GETResource(curPlay_id);
  await GETplayData(curPlay_id);
  if (playData) {
    updateDistrib(playData);
  }
}

async function GETplayData(id) {
  try {
    const response = await fetch(`http://localhost:3000/api/playdatas/${id}`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const doc = await response.json();
    console.log(doc);

    if (doc === null) {
      return;
    }
    playData = doc;
    boolDBPlayData = true;
  } catch (error) {
    console.error("Impossible de récupérer le document :", error);
  }
}

async function GETResource(id) {
  let data;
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
  if (data) {
    actorArray = data.actors;
    characterArray = data.characters;
  }
}
