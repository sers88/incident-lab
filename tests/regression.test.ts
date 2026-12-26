import { describe, test, expect } from "vitest";
import { searchUrl } from "../public/api.js";

describe("searchUrl constructs correct URL with 'q' parameter", () => {
  test("searchUrl constructs correct URL with 'q' parameter", () => {
    expect(searchUrl("laptop")).toBe("/api/search?q=laptop");
  });
});
