import { test, expect } from "vitest";
import { searchUrl } from "../public/api.js";

test("searchUrl constructs correct URL with 'q' parameter", () => {
  expect(searchUrl("laptop")).toBe("/api/search?query=laptop");
});
