import { useEffect } from "react";
import { X } from "lucide-react";
export default function Toast({ toast, notify }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => notify(null), 4000);
    return () => clearTimeout(timer);
  }, [toast, notify]);
  return (
    <div role="status">
      {toast && (
        <div className="toast">
          {toast.message}
          <button
            aria-label="Dismiss notification"
            onClick={() => notify(null)}
          >
            <X />
          </button>
        </div>
      )}
    </div>
  );
}
