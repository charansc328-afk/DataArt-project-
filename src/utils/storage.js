import { validate } from "./validation";
export const key = "feedbackhub:v1";
const samples = [
  [
    "Feature Request",
    "It would be great to have a dark mode option for working late at night.",
  ],
  [
    "UI",
    "The spacing between cards on the dashboard feels a little tight on smaller screens.",
  ],
  [
    "Performance",
    "The analytics page takes a few seconds to load when I switch date ranges.",
  ],
  ["Bug", "The export button stops responding after I clear all filters."],
  ["Feature Request", "Could we pin frequently used reports to the sidebar?"],
  ["UI", "Make the selected tab easier to spot by adding an underline."],
  [
    "Feature Request",
    "I’d love a keyboard shortcut to open search from any page.",
  ],
  ["Performance", "Large CSV uploads slow down the rest of the dashboard."],
  ["Bug", "The calendar shows yesterday’s date after switching time zones."],
  [
    "UI",
    "The empty project view could use a clearer button to invite teammates.",
  ],
  ["Feature Request", "Please add a weekly email summary for project owners."],
  ["UI", "Long project names are cut off in the navigation menu."],
];
export function createItem(fields, time = Date.now()) {
  const date = new Date(time).toISOString();
  return {
    ...fields,
    id: crypto.getRandomValues(new Uint32Array(4)).join("-"),
    createdAt: date,
    updatedAt: date,
  };
}
function valid(item) {
  return (
    item &&
    typeof item.id === "string" &&
    item.id &&
    typeof item.description === "string" &&
    !Object.values(validate(item)).some(Boolean) &&
    [item.createdAt, item.updatedAt].every(
      (d) => typeof d === "string" && Number.isFinite(Date.parse(d)),
    )
  );
}
export const warning =
  "Storage unavailable or changed. Changes stay in this tab only. Check saved data before refreshing.";
export function load() {
  let items = [];
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      items = samples.map(([category, description], i) =>
        createItem(
          { category, description },
          Date.now() - 3600000 * (1 + i * 7),
        ),
      );
      return save(items, null);
    }
    const data = JSON.parse(raw);
    items = data.filter(valid);
    if (
      items.length !== data.length ||
      new Set(items.map((i) => i.id)).size !== items.length
    )
      throw Error();
    return { items, raw };
  } catch {
    return { items, error: warning };
  }
}
// Preserve corrupt data and concurrent edits from other tabs.
export function save(items, previous) {
  try {
    if (previous === undefined || localStorage.getItem(key) !== previous)
      throw Error();
    const raw = JSON.stringify(items);
    localStorage.setItem(key, raw);
    return { items, raw };
  } catch {
    return { items, error: warning };
  }
}
