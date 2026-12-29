import { useEffect } from "react";
import { X } from "lucide-react";

import styles from "./Modal.module.css";

export type ModalType = "registration" | "login" | "booking";

interface ModalProps {
  type: ModalType;
  onClose: () => void;
  children: React.ReactNode;
}

function Modal({ type, onClose, children }: ModalProps) {
  useEffect(
    function () {
      function handleKeyDown(event: KeyboardEvent) {
        if (event.key === "Escape") {
          onClose();
        }
      }

      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";

      return function () {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
      };
    },
    [onClose],
  );

  function handleBackdropClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className={styles.overlay} onMouseDown={handleBackdropClick}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${type}-title`}
      >
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {children}
      </div>
    </div>
  );
}

export default Modal;
