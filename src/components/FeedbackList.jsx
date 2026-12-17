import {
  Pencil,
  Trash2,
  MessageSquarePlus,
  SearchX,
  CalendarDays,
} from "lucide-react";
import { groups } from "../data/categories";
const format = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});
function FeedbackCard({ item, edit, remove }) {
  const { icon: Icon } = groups.find((g) => g.name === item.category);
  return (
    <article className="panel">
      <div className="flex justify-between items-center gap-1">
        <span className="badge">
          <Icon />
          {item.category}
        </span>
        <div className="flex">
          <button aria-label="Edit feedback" onClick={() => edit(item)}>
            <Pencil />
          </button>
          <button aria-label="Delete feedback" onClick={() => remove(item)}>
            <Trash2 />
          </button>
        </div>
      </div>
      <p>{item.description}</p>
      <time dateTime={item.createdAt}>
        <CalendarDays />
        {format.format(new Date(item.createdAt))}
      </time>
    </article>
  );
}
export default function FeedbackList({
  results,
  total,
  query,
  group,
  reset,
  onNew,
  ...actions
}) {
  if (!results.length)
    return (
      <div className="panel empty">
        {total ? <SearchX /> : <MessageSquarePlus />}
        <h2>
          {!total
            ? "No feedback yet"
            : query
              ? "No matching feedback"
              : "No feedback in " + group}
        </h2>
        <button className="primary" onClick={total ? reset : onNew}>
          {total ? "Clear filters" : "Add feedback"}
        </button>
      </div>
    );
  return results.map((item) => (
    <FeedbackCard key={item.id} item={item} {...actions} />
  ));
}
