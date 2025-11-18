import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import { FocusTrap } from "focus-trap-react";

export interface ModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Callback function to close the modal */
  onClose: () => void;
  /** Modal content */
  children: ReactNode;
  /** Optional title for accessibility */
  title?: string;
  /** Optional description for accessibility */
  description?: string;
  /** Whether clicking outside closes the modal (default: true) */
  closeOnClickOutside?: boolean;
  /** Whether pressing Escape closes the modal (default: true) */
  closeOnEscape?: boolean;
}

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  description,
  closeOnClickOutside = true,
  closeOnEscape = true
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (closeOnClickOutside && e.target === overlayRef.current) {
      onClose();
    }
  };

  // Handle escape key to close
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, closeOnEscape, onClose]);

  // Focus management
  useEffect(() => {
    if (isOpen && contentRef.current) {
      // Focus the modal content when it opens
      contentRef.current.focus();
    }
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        data-state="open"
        data-slot="dialog-overlay"
        className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50"
        style={{ pointerEvents: "auto" }}
        onClick={handleOverlayClick}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <FocusTrap>
        <div
          ref={contentRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? "modal-title" : undefined}
          aria-describedby={description ? "modal-description" : undefined}
          data-state="open"
          data-slot="dialog-content"
          className={`bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg p-6 shadow-lg duration-200 sm:max-w-lg max-w-2xl`}
          tabIndex={-1}
          style={{ pointerEvents: "auto" }}
        >
          {/* Hidden title for screen readers */}
          {title && (
            <h2 id="modal-title" className="sr-only">
              {title}
            </h2>
          )}

          {/* Hidden description for screen readers */}
          {description && (
            <p id="modal-description" className="sr-only">
              {description}
            </p>
          )}

          {children}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            data-state="open"
            data-slot="dialog-close"
            className="ring-offset-background focus:ring-ring absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <X size={24} />
            <span className="sr-only">Close</span>
          </button>
        </div>
      </FocusTrap>
    </>,
    document.body
  );
}
