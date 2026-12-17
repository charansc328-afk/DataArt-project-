import { useRef, useEffect } from "react";
export default function ConfirmDialog({ cancel, confirm }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm"
      onCancel={cancel}
      className="panel"
    >
      <h2 id="confirm">Delete feedback?</h2>
      <p className="my-5">
        This will permanently remove the selected feedback.
      </p>
      <div className="flex justify-end gap-3">
        <button onClick={cancel}>Cancel</button>
        <button className="primary" onClick={confirm}>
          Delete
        </button>
      </div>
    </dialog>
  );
}
