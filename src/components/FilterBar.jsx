import { Search, X, ArrowDownWideNarrow, ChevronDown } from "lucide-react";
import { groups } from "../data/categories";
export default function FilterBar({
  query,
  setQuery,
  group,
  setGroup,
  order,
  setOrder,
  counts,
  count,
  reset,
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2>
          Community feedback{" "}
          <span className="count" aria-live="polite">
            {count}
          </span>
        </h2>
        <div className="select sort">
          <ArrowDownWideNarrow />
          <select
            aria-label="Sort feedback"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option>Newest first</option>
            <option>Oldest first</option>
          </select>
          <ChevronDown />
        </div>
      </div>
      <div className="search">
        <Search />
        <input
          aria-label="Search feedback"
          placeholder="Search feedback…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button aria-label="Clear search" onClick={() => setQuery("")}>
            <X />
          </button>
        )}
      </div>
      <div className="filters flex gap-2 flex-wrap">
        {groups.map(({ name }) => (
          <button
            aria-pressed={group === name}
            key={name}
            onClick={() => setGroup(name)}
          >
            {name} <span>{counts[name]}</span>
          </button>
        ))}
        {(query || group !== "All") && (
          <button className="accent" onClick={reset}>
            Reset filters
          </button>
        )}
      </div>
    </>
  );
}
