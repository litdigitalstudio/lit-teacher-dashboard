import type { ReactNode } from "react";
import { createPortal } from "react-dom";

interface TooltipProps {
  show: boolean;
  position: { top: number; left: number };
  children: ReactNode;
  className?: string;
  arrowDirection?: "up" | "down";
  arrowOffsetPx?: number; // Pixels from left edge of tooltip where arrow should point
}

export default function Tooltip({
  show,
  position,
  children,
  className = "px-3 py-2 text-sm text-white bg-black rounded-lg shadow-lg pointer-events-none",
  arrowDirection = "down",
  arrowOffsetPx
}: TooltipProps) {
  if (!show) return null;

  return createPortal(
    <div
      className={`fixed z-50 ${className}`}
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        transform: arrowDirection === "down" ? "translateY(-100%)" : "none"
      }}
    >
      {children}
      {/* Arrow */}
      <div
        className={`absolute ${arrowDirection === "down" ? "top-full" : "bottom-full"}`}
        style={{
          left: arrowOffsetPx !== undefined ? `${arrowOffsetPx}px` : "50%",
          transform: arrowOffsetPx !== undefined ? "translateX(-50%)" : "translateX(-50%)"
        }}
      >
        {arrowDirection === "down" ? (
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black"></div>
        ) : (
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-black"></div>
        )}
      </div>
    </div>,
    document.body
  );
}
