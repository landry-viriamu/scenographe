import * as com from "./view_common.js";

const thmBtn = document.querySelector(".toggleTheme");
const thmIco = document.querySelector(".icon-theme-toggle");
const pss = document.getElementById("playSelectionScreen");
const pds = document.getElementById("playDataSlot");

//Pour récupérer les données
let playId_array = [];

//Pour local data
const playIdDataKey = "playIds";
const curPlayIdKey = "currentPlayId";

class playId {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}

//VAR AJOUTER

const token = localStorage.getItem("token");
let userName;
let role;
const userEl = document.getElementById("username");
const discoEl = document.getElementById("disco");
const logEl = document.getElementById("loga");
const userMenu = document.getElementById("userMenu");
const userUl = document.getElementById("user-ul");

//AJOUTER

function UserInterface() {
  discoEl.addEventListener("click", () => {
    localStorage.removeItem("token");
  });
  logEl.style.display = "none";
  userMenu.style.display = "inline";
  userEl.innerHTML = userName;
  let attributes = {
    attType: ["href"],
    attValue: ["./editor-select.html"],
  };
  if (role === "editor" || role === "admin") {
    const li = com.createHtmlElement("li");
    const a = com.createHtmlElement(
      "a",
      attributes,
      "Éditeur de mise en scène",
      li,
    );
    userUl.prepend(li);
  }
  attributes = {
    attType: ["href"],
    attValue: ["./admin-dashboard.html"],
  };
  if (role === "admin") {
    const li = com.createHtmlElement("li");

    const a = com.createHtmlElement(
      "a",
      attributes,
      "Tableau de bord administrateur",
      li,
    );
    userUl.prepend(li);
  }
}

async function GETUsername() {
  try {
    const response = await fetch(`/api/me`, {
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

    if (doc === null) {
      console.log("NO USERNAME");
      return;
    }
    role = doc.role;
    userName = doc.username;
  } catch (error) {
    console.error("Impossible de récupérer USERNAME :", error);
  }
}

function updatePlaySlots() {
  if (playId_array) {
    for (let index = 0; index < playId_array.length; index++) {
      const element = playId_array[index];
      const playId = element.id;
      const playName = element.name;
      addPlayArticle(playId, playName);
    }
    const childrenCount = pds.childElementCount;

    if (childrenCount === 1) {
      pds.classList.remove("twoCol");
    }
  }
}

function addPlayArticle(id, name) {
  let attributes = {
    attType: ["id"],
    attValue: [id],
  };
  const article = com.createHtmlElement("article", attributes);
  pds.appendChild(article);
  attributes = {
    attType: ["id", "href", "data-playId", "title", "aria-label", "class"],
    attValue: [`play-${id}`, "./play-viewer.html", id, name, name, "playBtn"],
  };
  let innerHtml = name;
  const main = com.createHtmlElement("a", attributes, innerHtml, article);
  main.addEventListener("click", (e) => {
    const id = e.target.dataset.playid;
    let curPlay_id = new playId(id, name);
    localStorage.setItem(curPlayIdKey, JSON.stringify(curPlay_id));
  });
}

addEventListener("load", () => {
  com.themeSwitch(thmBtn, thmIco);
  async function init() {
    try {
      if (token) {
        await GETUsername();
        if (userName !== undefined) {
          UserInterface();
        }
      }
      // checkServer();
      // checkMongo();
      await GETplayids("playids");
      updatePlaySlots();
    } catch (err) {
      console.error("erreur:", err);
    }

    async function GETplayids(id) {
      pds.setAttribute("aria", "busy");
      try {
        const response = await fetch(`/api/playids/${id}`);

        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const doc = await response.json();
        pds.removeAttribute("aria");

        if (doc === null || doc.ids.length === 0) {
          console.log("NO PLAY ID DATA");
          noPlayDataText.style.display = "block";
          return;
        }

        playId_array = doc.ids;
      } catch (error) {
        console.error("Impossible de récupérer le document :", error);
      }
    }
  }
  init();
});
