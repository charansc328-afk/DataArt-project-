import { categories } from "../data/categories";
export const limit = 500;
export function validate({ description, category }) {
  return {
    description: !description.trim()
      ? "Enter a feedback description."
      : description.length > limit
        ? "Use 500 characters or fewer."
        : "",
    category: categories.includes(category) ? "" : "Choose a category.",
  };
}
export const normalize = (text) =>
  text.trim().replace(/\s+/g, " ").toLowerCase();
