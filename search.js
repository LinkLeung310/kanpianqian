function normalizedTitle(text) {
  return text.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

export function selectFilms(films, searchText, filterId) {
  const needle = normalizedTitle(searchText);
  const result = films.filter((film) => {
    if (filterId && !film.notes[filterId]) {
      return false;
    }
    if (!needle) {
      return true;
    }
    const titles = [film.title, film.original, ...film.aliases];
    return titles.some((title) => (
      normalizedTitle(title).includes(needle) || (film.year && normalizedTitle(`${title} ${film.year}`).includes(needle))
    ));
  });
  if (!needle) {
    return result;
  }
  function score(film) {
    const titles = [film.title, film.original, ...film.aliases].filter(Boolean).map(normalizedTitle);
    if (titles.includes(needle)) return 2;
    return titles.some((title) => title.startsWith(needle)) ? 1 : 0;
  }
  return result.sort((a, b) => score(b) - score(a));
}

export function readFilmId(address) {
  return new URL(address).searchParams.get("film") || "";
}

export function urlForFilm(address, filmId) {
  const url = new URL(address);
  if (filmId) {
    url.searchParams.set("film", filmId);
  } else {
    url.searchParams.delete("film");
  }
  url.hash = "";
  return url.href;
}
