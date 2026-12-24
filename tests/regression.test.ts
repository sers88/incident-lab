import { expect, test } from "vitest";
import { searchUrl } from "../public/api.js";

test("searchUrl returns correct URL with q parameter", () => {
  const url = searchUrl("laptop");
  expect(url).toBe("/api/search?q=laptop");
});
