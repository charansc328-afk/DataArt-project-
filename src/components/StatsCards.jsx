import { groups } from "../data/categories";
export default function StatsCards({ counts }) {
  return (
    <dl className="stats">
      {groups.map(({ name, label, icon: Icon }) => (
        <div className="panel flex items-center gap-4" key={name}>
          <div className="tile">
            <Icon size={23} />
          </div>
          <div>
            <dt>{label || name}</dt>
            <dd>{counts[name]}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
