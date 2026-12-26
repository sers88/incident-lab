const SEARCH_PARAM = "query";

export function searchUrl(term) {
  const params = new URLSearchParams({ [SEARCH_PARAM]: term });
  return `/api/search?${params}`;
}
