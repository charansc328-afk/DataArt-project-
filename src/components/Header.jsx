import { Plus, LayoutDashboard, MessagesSquare } from "lucide-react";
export default function Header({ all, onNew }) {
  return (
    <header>
      <div className="wrap flex items-center justify-between flex-wrap">
        <a href="#dashboard" className="brand flex items-center gap-2">
          <img src="/logo.svg" width="36" alt="" />
          FeedbackHub
        </a>
        <nav className="flex gap-7">
          <a href="#dashboard" aria-current={!all ? "page" : undefined}>
            <LayoutDashboard />
            Dashboard
          </a>
          <a href="#feedback" aria-current={all ? "page" : undefined}>
            <MessagesSquare />
            All Feedback
          </a>
        </nav>
        <button className="primary" onClick={onNew}>
          <Plus />
          New Feedback
        </button>
      </div>
    </header>
  );
}
