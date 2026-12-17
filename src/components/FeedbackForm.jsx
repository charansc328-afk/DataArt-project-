import { useState } from "react";
import { Send, SquarePen, ChevronDown, Check } from "lucide-react";
import { limit, validate } from "../utils/validation";
import { categories } from "../data/categories";
export default function FeedbackForm({ item, onSubmit, onCancel, notify }) {
  const [description, setText] = useState(item?.description || "");
  const [category, setCategory] = useState(item?.category || "");
  const [seen, touch] = useState({});
  const errors = validate({ description, category });
  const invalid = errors.description || errors.category;
  function clear() {
    setText("");
    setCategory("");
    touch({});
    onCancel();
  }
  function send(e) {
    e.preventDefault();
    if (invalid) {
      touch({ description: true, category: true });
      notify({ message: invalid });
      return;
    }
    onSubmit({ description: description.trim(), category }, item?.id);
    clear();
  }
  return (
    <form className="panel" onSubmit={send} noValidate>
      <h2>
        <SquarePen className="accent" />
        {item ? "Edit feedback" : "Share feedback"}
      </h2>
      <label htmlFor="description">
        Feedback <span>*</span>
      </label>
      <textarea
        id="description"
        required
        maxLength={limit}
        value={description}
        placeholder="What’s on your mind? Share an idea, report a bug, or suggest an improvement…"
        onBlur={() => touch({ ...seen, description: true })}
        onChange={(e) => {
          setText(e.target.value);
          touch({ ...seen, description: true });
        }}
        aria-describedby="textHelp"
        aria-invalid={!!(seen.description && errors.description)}
      />
      <div id="textHelp" className="flex justify-between text-xs mt-2">
        <strong>{seen.description && errors.description}</strong>
        <span>
          {description.length}/{limit}
        </span>
      </div>
      <label htmlFor="category">
        Category <span>*</span>
      </label>
      <div className="select">
        <select
          id="category"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          onBlur={() => touch({ ...seen, category: true })}
          aria-invalid={!!(seen.category && errors.category)}
          aria-describedby="categoryHelp"
        >
          <option value="">Select a category</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <ChevronDown />
      </div>
      <strong id="categoryHelp">{seen.category && errors.category}</strong>
      <button className="primary w-full mt-6" aria-disabled={!!invalid}>
        {item ? <Check /> : <Send />}
        {item ? "Save changes" : "Submit Feedback"}
      </button>
      <button type="button" className="w-full mt-2" onClick={clear}>
        {item ? "Cancel" : "Clear form"}
      </button>
    </form>
  );
}
