import { useEffect, useRef } from "react";
export function Modal({ close, children }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close}>
      <div className="box">
        <button
          aria-label="Close"
          className="float-right material-symbols-outlined"
          onClick={close}
        >
          close
        </button>
        {children}
      </div>
    </dialog>
  );
}
