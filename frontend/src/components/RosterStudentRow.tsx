import { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronRight } from "lucide-react";
import AddressTrendCta from "./AddressTrendCta";

export interface Student {
  id: string;
  first_name: string;
  last_name: string;
  color: string;
  ethnicity?: string;
  gender?: string;
  mll_status?: string;
  exceptional_learner_status?: string;
  module: {
    name: string;
    module_number: number;
    progress_pct: number;
    lesson_no?: number;
    total_lesson?: number;
  };
  daily_lesson_completion: {
    score: number;
    at_risk: boolean;
    off_track: boolean;
    on_track: boolean;
  };
  top_err_trend: {
    text: string;
    is_top_trend: boolean;
  };
}

const getCompletionScoreColor = (completion: { score: number; at_risk: boolean; off_track: boolean; on_track: boolean }): string => {
  if (completion.on_track) return "rgb(0, 184, 148)"; // Green
  if (completion.at_risk) return "rgb(255, 183, 77)"; // Orange
  return "rgb(239, 83, 80)"; // Red
};

interface RosterStudentRowProps {
  student: Student;
  nameFormat: "first_last" | "last_first";
}

export default function RosterStudentRow({ student, nameFormat }: RosterStudentRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddressTrendCta, setShowAddressTrendCta] = useState(false);
  const [ctaPosition, setCtaPosition] = useState({ top: 0, left: 0, isAbove: false });
  const trendCellRef = useRef<HTMLDivElement>(null);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleMouseEnter = () => {
    if (trendCellRef.current) {
      const cellRect = trendCellRef.current.getBoundingClientRect();
      // Get the table row element to position above the entire row, not just the cell content
      const rowElement = trendCellRef.current.closest("tr");
      const rowRect = rowElement ? rowElement.getBoundingClientRect() : cellRect;

      const ctaWidth = 320; // w-80 = 320px
      const ctaHeight = 200; // Conservative height estimate to ensure clearance
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const spaceBelow = viewportHeight - rowRect.bottom;
      const spaceAbove = rowRect.top;
      const spaceRight = viewportWidth - cellRect.left;

      // Position above if there's not enough space below and there's more space above
      const shouldPositionAbove = spaceBelow < ctaHeight && spaceAbove > spaceBelow;

      // Adjust horizontal position if it would go off-screen
      let leftPosition = cellRect.left;
      if (spaceRight < ctaWidth) {
        leftPosition = Math.max(8, viewportWidth - ctaWidth - 8); // 8px margin from edge
      }

      setCtaPosition({
        // When above: Position slightly into the row (4px overlap), transform will move it up
        // When below: Position slightly into the row (4px overlap)
        top: shouldPositionAbove ? rowRect.top + 4 : rowRect.bottom - 4,
        left: leftPosition,
        isAbove: shouldPositionAbove
      });
      setShowAddressTrendCta(true);
    }
  };

  const handleMouseLeave = () => {
    setShowAddressTrendCta(false);
  };

  return (
    <>
      <tr className="border-b border-gray-200 hover:bg-gray-50">
        <td className="px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              className="text-gray-500 hover:text-gray-700 transition-transform duration-200"
              onClick={toggleExpanded}
              aria-label={isExpanded ? "Collapse row" : "Expand row"}
            >
              <ChevronRight size={16} className={`transform ${isExpanded ? "rotate-90" : ""}`} />
            </button>
            <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: student.color }} />
            <span className="text-sm">
              {nameFormat === "first_last" ? `${student.first_name} ${student.last_name}` : `${student.last_name}, ${student.first_name}`}
            </span>
          </div>
        </td>
        <td className="py-4 px-6">
          <div className="cursor-pointer" data-state="closed" data-slot="tooltip-trigger">
            <div className="text-sm mb-1">
              Module {student.module.module_number}: {student.module.name}
            </div>
            <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${student.module.progress_pct}%`,
                  backgroundColor: "rgb(0, 145, 218)"
                }}
              />
            </div>
          </div>
        </td>
        <td className="py-4 px-2 text-center">
          <div className="flex items-center justify-center" data-state="closed" data-slot="tooltip-trigger">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: getCompletionScoreColor(student.daily_lesson_completion) }}
            >
              <span className="text-white text-sm" style={{ fontWeight: 600 }}>
                {student.daily_lesson_completion.score}
              </span>
            </div>
          </div>
        </td>
        <td
          className="py-4 px-6 relative"
          onMouseEnter={student.top_err_trend.is_top_trend ? handleMouseEnter : undefined}
          onMouseLeave={student.top_err_trend.is_top_trend ? handleMouseLeave : undefined}
        >
          {student.top_err_trend.is_top_trend ? (
            <div
              ref={trendCellRef}
              className="cursor-pointer"
              aria-haspopup="dialog"
              aria-expanded="false"
              data-state="closed"
              data-slot="popover-trigger"
            >
              <span className="text-sm capitalize" style={{ fontWeight: 700 }}>
                {student.top_err_trend.text}
              </span>
              <div className="text-xs text-gray-500 mt-0.5 italic">Top Trend Across All Students</div>
            </div>
          ) : (
            <div>
              <span className="text-sm capitalize">{student.top_err_trend.text}</span>
            </div>
          )}
          {showAddressTrendCta &&
            student.top_err_trend.is_top_trend &&
            createPortal(
              <>
                {/* Invisible hover bridge that connects cell to popover */}
                <div
                  className="fixed z-40"
                  style={{
                    top: `${ctaPosition.isAbove ? ctaPosition.top - 20 : ctaPosition.top - 20}px`,
                    left: `${ctaPosition.left}px`,
                    width: "320px",
                    height: ctaPosition.isAbove ? "60px" : "40px",
                    transform: ctaPosition.isAbove ? "translateY(-100%)" : "none"
                  }}
                  onMouseEnter={() => setShowAddressTrendCta(true)}
                  onMouseLeave={handleMouseLeave}
                />
                {/* Main popover content */}
                <div
                  className="fixed z-50 w-80 shadow-lg"
                  style={{
                    top: `${ctaPosition.top}px`,
                    left: `${ctaPosition.left}px`,
                    transform: ctaPosition.isAbove ? "translateY(-100%)" : "none"
                  }}
                  onMouseEnter={() => setShowAddressTrendCta(true)}
                  onMouseLeave={handleMouseLeave}
                >
                  <AddressTrendCta
                    trendErrId={"E002"}
                    addressInstructions={
                      <>
                        This error trend is appearing across multiple students in your class. Click below to get targeted instructional
                        strategies to address this pattern.
                      </>
                    }
                  />
                </div>
              </>,
              document.body
            )}
        </td>
      </tr>

      {isExpanded && (
        <tr className="bg-blue-50 border-b border-gray-200">
          <td colSpan={4} className="px-6 py-4">
            <div className="grid grid-cols-4 gap-6 ml-8">
              <div>
                <div className="text-xs text-gray-600 mb-1" style={{ fontWeight: 600 }}>
                  Ethnicity
                </div>
                <div className="text-sm">{student.ethnicity || "Not specified"}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-1" style={{ fontWeight: 600 }}>
                  Gender
                </div>
                <div className="text-sm">{student.gender || "Not specified"}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-1" style={{ fontWeight: 600 }}>
                  MLL Status
                </div>
                <div className="text-sm">{student.mll_status || "Not specified"}</div>
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-1" style={{ fontWeight: 600 }}>
                  Exceptional Learner Status
                </div>
                <div className="text-sm">{student.exceptional_learner_status || "Not specified"}</div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
