import { useState } from "react";
import { load, save, createItem } from "../utils/storage";
export default function useFeedback() {
  const [state, setState] = useState(load);
  const [toast, notify] = useState(() =>
    state.error ? { message: state.error } : null,
  );
  function commit(items, message) {
    const next = save(items, state.raw);
    setState(next);
    notify({ message: next.error || message });
  }
  function submit(fields, id) {
    if (id)
      commit(
        state.items.map((item) =>
          item.id === id
            ? { ...item, ...fields, updatedAt: new Date().toISOString() }
            : item,
        ),
        "Feedback updated successfully.",
      );
    else
      commit(
        [createItem(fields), ...state.items],
        "Feedback submitted successfully.",
      );
  }
  function remove(id) {
    commit(
      state.items.filter((i) => i.id !== id),
      "Feedback deleted successfully.",
    );
  }
  return { ...state, toast, notify, submit, remove };
}
