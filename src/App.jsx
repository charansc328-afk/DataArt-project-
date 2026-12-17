import { useEffect, useState } from "react";
import useFeedback from "./hooks/useFeedback";
import Header from "./components/Header";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import FilterBar from "./components/FilterBar";
import StatsCards from "./components/StatsCards";
import Toast from "./components/Toast";
import ConfirmDialog from "./components/ConfirmDialog";
import { normalize } from "./utils/validation";
import { groups } from "./data/categories";
export default function App() {
  const { items, error, submit, remove, toast, notify } = useFeedback();
  const [all, setAll] = useState(location.hash === "#feedback");
  const [editing, edit] = useState(null);
  const [target, select] = useState(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const [order, setOrder] = useState(() => {
    try {
      return sessionStorage.getItem("feedback-order") || "Newest first";
    } catch {
      return "Newest first";
    }
  });
  const [version, bump] = useState(0);
  useEffect(() => {
    function navigate() {
      setAll(location.hash === "#feedback");
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  function reset() {
    setQuery("");
    setGroup("All");
  }
  function open(item = null) {
    edit(item);
    if (all) location.hash = "dashboard";
    setAll(false);
    requestAnimationFrame(() =>
      document.getElementById("description")?.focus(),
    );
  }
  const search = normalize(query);
  const matches = items.filter((i) =>
    normalize(i.description).includes(search),
  );
  const inGroup = (name) => (i) => name === "All" || name === i.category;
  const counts = (list) =>
    Object.fromEntries(
      groups.map(({ name }) => [name, list.filter(inGroup(name)).length]),
    );
  const results = matches
    .filter(inGroup(group))
    .sort(
      (a, b) =>
        (Date.parse(b.createdAt) - Date.parse(a.createdAt)) *
        (order === "Newest first" ? 1 : -1),
    );
  const onNew = () => open();
  return (
    <>
      <Header all={all} onNew={onNew} />
      <main className="wrap">
        <div className="hero">
          <div>
            <h1>{all ? "All Feedback" : "Product Feedback Board"}</h1>
            <p>
              {all
                ? "Search and manage feedback across all categories."
                : "Share ideas, report bugs, and help shape the future of our product."}
            </p>
          </div>
          <img alt="" src="/conversation.svg" />
        </div>
        {!all && <StatsCards counts={counts(items)} />}
        {error && <p className="mb-5">{error}</p>}
        <div className={all ? "" : "columns"}>
          <div hidden={all}>
            <FeedbackForm
              key={editing?.id || version}
              item={editing}
              onCancel={() => edit(null)}
              notify={notify}
              onSubmit={(fields, id) => {
                submit(fields, id);
                reset();
                bump((v) => v + 1);
              }}
            />
          </div>
          <section aria-label="Community feedback">
            <FilterBar
              {...{ query, setQuery, group, setGroup, order, reset }}
              setOrder={(value) => {
                setOrder(value);
                try {
                  sessionStorage.setItem("feedback-order", value);
                } catch {
                  notify({ message: "Sort preference will reset on refresh." });
                }
              }}
              count={results.length}
              counts={counts(matches)}
            />
            <FeedbackList
              {...{ results, group, reset, onNew }}
              total={items.length}
              query={search}
              edit={open}
              remove={select}
            />
          </section>
        </div>
      </main>
      {target && (
        <ConfirmDialog
          cancel={() => select(null)}
          confirm={() => {
            remove(target.id);
            if (target.id === editing?.id) edit(null);
            select(null);
            requestAnimationFrame(() =>
              document.querySelector("input")?.focus(),
            );
          }}
        />
      )}
      <Toast {...{ toast, notify }} />
    </>
  );
}
