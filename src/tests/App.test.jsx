import { it, expect, afterEach, vi } from "vitest";
import {
  render,
  screen,
  cleanup,
  fireEvent as fire,
} from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "../App";
import { key } from "../utils/storage";
import { validate } from "../utils/validation";
afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  vi.restoreAllMocks();
});
const text = (s) => screen.getByText(s);
const click = (s) => fire.click(text(s));
const change = (el, value) => fire.change(el, { target: { value } });
const fill = (value, category = "UI") => {
  change(screen.getByRole("textbox", { name: /^Feedback/ }), value);
  change(screen.getByLabelText(/^Category/), category);
};
const cards = () => screen.queryAllByRole("article");
const search = (q) => change(screen.getByPlaceholderText(/Search/), q);
const action = (name) => fire.click(screen.getAllByLabelText(name)[0]);
function setup() {
  localStorage.setItem(key, "[]");
  render(<App />);
  fill("Alpha board");
  click("Submit Feedback");
}
it.each(["", "   ", "a".repeat(501)])(
  "rejects invalid length %#",
  (description) =>
    expect(validate({ description, category: "UI" }).description).toBeTruthy(),
);
it("requires category", () => {
  render(<App />);
  fill("Hi", "");
  click("Submit Feedback");
  expect(screen.getAllByText("Choose a category.")[0]).toBeVisible();
});
it("submits", () => {
  setup();
  expect(text("Alpha board")).toBeVisible();
  expect(text("0/500")).toBeVisible();
});
it("counts", () => {
  setup();
  expect(text("UI feedback").nextSibling).toHaveTextContent("1");
});
it("edits", () => {
  setup();
  action("Edit feedback");
  fill("Updated", "Bug");
  click("Save changes");
  expect(cards()[0]).toHaveTextContent("BugUpdated");
});
it("searches", () => {
  setup();
  search(" ALPHA  Board ");
  expect(cards()).toHaveLength(1);
  search("missing");
  expect(text("No matching feedback")).toBeVisible();
});
it("filters", () => {
  setup();
  fire.click(screen.getByRole("button",{name:"Bug 0"}));
  expect(text("No feedback in Bug")).toBeVisible();
});
it("combines", () => {
  setup();
  search("alpha");
  fire.click(screen.getByRole("button",{name:"Bug 0"}));
  expect(cards()).toHaveLength(0);
  click("Reset filters");
  expect(cards()).toHaveLength(1);
});
it("sorts", () => {
  render(<App />);
  const last = cards().at(-1);
  change(screen.getByLabelText("Sort feedback"), "Oldest first");
  expect(cards()[0]).toBe(last);
});
it("persists", () => {
  setup();
  cleanup();
  render(<App />);
  expect(text("Alpha board")).toBeVisible();
});
it.each(["Delete", "Cancel"])("%s dialog", (choice) => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  setup();
  action("Delete feedback");
  click(choice);
  cleanup();
  render(<App />);
  expect(cards()).toHaveLength(choice === "Delete" ? 0 : 1);
});
it("preserves corrupt data", () => {
  localStorage.setItem(key, "bad");
  render(<App />);
  fill("test");
  click("Submit Feedback");
  expect(localStorage.getItem(key)).toBe("bad");
});
it("empty", () => {
  localStorage.setItem(key, "[]");
  render(<App />);
  expect(text("No feedback yet")).toBeVisible();
});
