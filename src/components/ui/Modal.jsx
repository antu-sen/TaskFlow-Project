import { useEffect } from "react";
import { X } from "lucide-react";

const SIZES = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
};

const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 dark:bg-black/70 animate-overlay-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`relative bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800
          rounded-xl shadow-2xl w-full ${SIZES[size]} z-10 animate-modal-in`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-zinc-800">
          <h2 className="text-base font-semibold text-gray-900 dark:text-zinc-50">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 dark:text-zinc-400
              hover:text-gray-900 dark:hover:text-zinc-100
              hover:bg-gray-100 dark:hover:bg-zinc-800
              transition-colors duration-200 cursor-pointer"
            aria-label="Close modal"
          >
            <X size={17} />
          </button>
        </div>

        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
