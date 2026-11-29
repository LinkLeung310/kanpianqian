import { films as originalFilms } from "./films.js";
import { featuredFilms } from "./featured.js?v=5";
import { importedFilms } from "./imda.js";
import { posterFor } from "./posters.js";
import { readFilmId, selectFilms, urlForFilm } from "./search.js?v=4";
import { verdicts } from "./verdicts.js?v=5";

const verdictLabels = {
  yes: "有刀子",
  no: "没有明显刀子",
  pending: "待核对",
};

const chineseFilms = [
  ...featuredFilms.filter((film) => film.region === "chinese"),
  ...originalFilms.filter((film) => film.id === "hachiko-china").map((film) => ({ ...film, region: "chinese" })),
];
const internationalFilms = [
  ...featuredFilms.filter((film) => film.region === "international"),
  ...originalFilms.filter((film) => film.id !== "hachiko-china").map((film) => ({ ...film, region: "international" })),
];
const films = [];
for (let i = 0; i < Math.max(chineseFilms.length, internationalFilms.length); i++) {
  if (chineseFilms[i]) films.push(chineseFilms[i]);
  if (internationalFilms[i]) films.push(internationalFilms[i]);
}
films.push(...importedFilms);
films.sort((a, b) => Number(verdicts.has(b.id)) - Number(verdicts.has(a.id)));

const byId = (id) => document.getElementById(id);
const search = byId("title-search");
const clear = byId("clear-search");
const filterList = byId("filters");
const collectionList = byId("collections");
const grid = byId("film-grid");
const empty = byId("empty-state");
const more = byId("load-more");
const dialog = byId("film-dialog");
const shareAddress = byId("share-address");
const copyStatus = byId("copy-status");
const filmMap = new Map(films.map((film) => [film.id, film]));
const pageSize = 24;
let selectedFilter = "";
let selectedCollection = "";
let activeFilm = null;
let limit = pageSize;

function filmSubtitle(film) {
  const date = film.year ? String(film.year) : `${film.editionDate.slice(0, 4)} 年分级`;
  return [film.original, date].filter(Boolean).join(" · ");
}

function element(name, className, value) {
  const node = document.createElement(name);
  node.className = className;
  node.textContent = value;
  return node;
}

function verdictFor(film) {
  return verdicts.get(film.id)?.status ?? "pending";
}

function renderPoster(film) {
  const frame = byId("poster-frame");
  const credit = byId("poster-credit");
  const artwork = posterFor(film.id);
  const fallback = element("div", "title-card", "");
  const shade = Array.from(film.id).reduce((total, char) => total + char.codePointAt(0), 0) % 4;
  fallback.dataset.tone = String(shade);
  fallback.setAttribute("aria-hidden", "true");
  fallback.append(element("span", "cover-title", film.title));
  if (film.year) {
    fallback.append(element("span", "cover-year", String(film.year)));
  }
  frame.classList.remove("poster-loaded");
  frame.replaceChildren(fallback);
  credit.textContent = "影片字卡";
  if (!artwork) {
    return;
  }

  const source = element("a", "poster-source", "MoviePosterDB");
  source.href = artwork.source;
  source.target = "_blank";
  source.rel = "noopener noreferrer";
  source.setAttribute("aria-label", "在 MoviePosterDB 查看海报来源");
  const image = document.createElement("img");
  image.alt = `《${film.title}》电影海报`;
  image.decoding = "async";
  image.referrerPolicy = "origin";
  image.hidden = true;
  image.addEventListener("load", () => {
    if (!frame.contains(image)) return;
    frame.classList.add("poster-loaded");
    image.hidden = false;
    fallback.hidden = true;
    credit.replaceChildren(source);
  }, { once: true });
  image.addEventListener("error", () => {
    if (!frame.contains(image)) return;
    image.remove();
    source.textContent = "查看海报来源";
    credit.replaceChildren("影片字卡 · ", source);
  }, { once: true });
  frame.append(image);
  image.src = artwork.image;
}

function searchResults(resetLimit = true) {
  if (resetLimit) limit = pageSize;
  const collection = films.filter((film) =>
    (!selectedCollection || film.region === selectedCollection) &&
    (!selectedFilter || verdictFor(film) === selectedFilter)
  );
  const shown = selectFilms(collection, search.value);
  const visible = shown.slice(0, limit);
  clear.hidden = !search.value;
  const count = shown.length > visible.length ? `显示 ${visible.length} / ${shown.length} 部` : `显示 ${shown.length} 部`;
  byId("result-count").textContent = `${count} · 已核对 ${verdicts.size} / ${films.length} 部`;
  empty.hidden = shown.length !== 0;
  more.hidden = shown.length <= visible.length;
  for (const filter of filterList.children) {
    filter.setAttribute("aria-pressed", String(filter.dataset.filter === selectedFilter));
  }
  for (const button of collectionList.children) {
    button.setAttribute("aria-pressed", String(button.dataset.collection === selectedCollection));
  }
  grid.replaceChildren(...visible.map((film) => {
    const card = element("button", "film-card", "");
    card.type = "button";
    const status = verdictFor(film);
    const verdict = element("span", "verdict", verdictLabels[status]);
    verdict.dataset.status = status;
    card.append(
      element("span", "film-title", film.title),
      element("span", "film-original", filmSubtitle(film)),
      verdict,
    );
    card.addEventListener("click", () => showFilm(film, true));
    return card;
  }));
}

function showFilm(film, updateAddress) {
  activeFilm = film;
  byId("film-title").textContent = film.title;
  byId("film-meta").textContent = filmSubtitle(film);
  renderPoster(film);
  const status = verdictFor(film);
  const verdict = byId("film-verdict");
  verdict.textContent = verdictLabels[status];
  verdict.dataset.status = status;
  shareAddress.hidden = true;
  copyStatus.textContent = "";
  if (updateAddress) {
    history.pushState({ film: film.id }, "", urlForFilm(location.href, film.id));
  }
  if (!dialog.open) {
    dialog.showModal();
  }
}

for (const [id, label] of [["", "全部电影"], ["chinese", "华语热门"], ["international", "海外热门"]]) {
  const button = element("button", "collection", label);
  button.type = "button";
  button.dataset.collection = id;
  button.addEventListener("click", () => {
    selectedCollection = id;
    searchResults();
  });
  collectionList.append(button);
}

for (const [id, label] of [["", "全部"], ["yes", verdictLabels.yes], ["no", verdictLabels.no]]) {
  const filter = element("button", "filter", label);
  filter.type = "button";
  filter.dataset.filter = id;
  filter.addEventListener("click", () => {
    selectedFilter = id;
    searchResults();
  });
  filterList.append(filter);
}

search.addEventListener("input", () => searchResults());
clear.addEventListener("click", () => {
  search.value = "";
  searchResults();
  search.focus();
});
for (const example of document.querySelectorAll("button[data-example]")) {
  example.addEventListener("click", () => {
    search.value = example.dataset.example;
    selectedFilter = "";
    selectedCollection = "";
    searchResults();
    search.focus();
  });
}
byId("reset-search").addEventListener("click", () => {
  search.value = "";
  selectedFilter = "";
  selectedCollection = "";
  searchResults();
  search.focus();
});
more.addEventListener("click", () => {
  const firstNew = limit;
  limit += pageSize;
  searchResults(false);
  grid.children[firstNew]?.focus();
});

byId("copy-link").addEventListener("click", async () => {
  if (!activeFilm) {
    return;
  }
  const address = urlForFilm(location.href, activeFilm.id);
  try {
    await navigator.clipboard.writeText(address);
    copyStatus.textContent = "已复制链接";
  } catch {
    shareAddress.value = address;
    shareAddress.hidden = false;
    shareAddress.select();
    copyStatus.textContent = "请选择并复制下方链接";
  }
});

dialog.addEventListener("close", () => {
  if (dialog.open) {
    return;
  }
  if (activeFilm && readFilmId(location.href) === activeFilm.id) {
    history.replaceState(null, "", urlForFilm(location.href, ""));
  }
  activeFilm = null;
});

function openLinkedFilm() {
  const film = filmMap.get(readFilmId(location.href));
  if (film) {
    showFilm(film, false);
  } else if (dialog.open) {
    dialog.close();
  }
}
window.addEventListener("popstate", openLinkedFilm);

searchResults();
openLinkedFilm();
