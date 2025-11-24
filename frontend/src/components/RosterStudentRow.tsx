import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronRight } from "lucide-react";
import AddressTrendCta from "./AddressTrendCta";
import Tooltip from "./Tooltip";
import { getPronouns, renderHeadingWithEmphasis } from "../utils";
import type { ExplanationHeading } from "../client";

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
  columnOrder?: string[];
  explainLoading: boolean;
  explain?: ExplanationHeading;
  highlighted?: boolean;
}

export default function RosterStudentRow({
  student,
  nameFormat,
  columnOrder = ["module", "dailyCompletion", "errorTrend"],
  explainLoading,
  explain,
  highlighted = false
}: RosterStudentRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddressTrendCta, setShowAddressTrendCta] = useState(false);
  const [ctaPosition, setCtaPosition] = useState({ top: 0, left: 0, isAbove: false });
  const [showModuleTooltip, setShowModuleTooltip] = useState(false);
  const [moduleTooltipPosition, setModuleTooltipPosition] = useState({ top: 0, left: 0 });
  const [showCompletionTooltip, setShowCompletionTooltip] = useState(false);
  const [completionTooltipPosition, setCompletionTooltipPosition] = useState({
    top: 0,
    left: 0,
    arrowOffsetPx: undefined as number | undefined,
    arrowDirection: "down" as "up" | "down"
  });
  const trendCellRef = useRef<HTMLDivElement>(null);
  const moduleTooltipRef = useRef<HTMLDivElement>(null);
  const completionTooltipRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLTableRowElement>(null);

  // Scroll to row when highlighted
  useEffect(() => {
    if (highlighted && rowRef.current) {
      rowRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }, [highlighted]);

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

  const handleModuleMouseEnter = () => {
    if (moduleTooltipRef.current) {
      const cellRect = moduleTooltipRef.current.getBoundingClientRect();
      const tooltipWidth = 120; // Approximate width for "Lesson XX/YY"
      const viewportWidth = window.innerWidth;
      const spaceRight = viewportWidth - cellRect.left;

      // Adjust horizontal position if it would go off-screen
      let leftPosition = cellRect.left + cellRect.width / 2 - tooltipWidth / 2;
      if (spaceRight < tooltipWidth) {
        leftPosition = Math.max(8, viewportWidth - tooltipWidth - 8);
      } else if (leftPosition < 8) {
        leftPosition = 8;
      }

      setModuleTooltipPosition({
        top: cellRect.top - 8, // Position above the cell
        left: leftPosition
      });
      setShowModuleTooltip(true);
    }
  };

  const handleModuleMouseLeave = () => {
    setShowModuleTooltip(false);
  };

  const handleCompletionMouseEnter = () => {
    if (completionTooltipRef.current) {
      const circleRect = completionTooltipRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // Calculate the circle's center position (ref is now directly on the circle)
      const circleCenterX = circleRect.left + circleRect.width / 2;

      // Determine if tooltip should appear above or below
      const tooltipHeight = 120; // Approximate height for tooltip content
      const spaceAbove = circleRect.top;
      const spaceBelow = viewportHeight - circleRect.bottom;
      const shouldFlip = spaceAbove < tooltipHeight + 16 && spaceBelow > spaceAbove;

      // Position tooltip to the left of circle center, calculate where arrow should point
      const tooltipWidth = 400; // Approximate width
      let leftPosition = circleCenterX - tooltipWidth / 2;
      let arrowOffsetPx = tooltipWidth / 2; // Arrow should be at center of tooltip

      // Adjust if tooltip would go off-screen horizontally
      const padding = 8;
      if (leftPosition < padding) {
        // Tooltip is constrained to left edge, arrow needs to move right
        arrowOffsetPx = circleCenterX - padding;
        leftPosition = padding;
      } else if (leftPosition + tooltipWidth > viewportWidth - padding) {
        // Tooltip is constrained to right edge, arrow needs to move left
        leftPosition = viewportWidth - tooltipWidth - padding;
        arrowOffsetPx = circleCenterX - leftPosition;
      }

      // Calculate vertical position based on orientation
      const topPosition = shouldFlip
        ? circleRect.bottom + 8 // Position below the circle
        : circleRect.top - 8; // Position above the circle

      setCompletionTooltipPosition({
        top: topPosition,
        left: leftPosition,
        arrowOffsetPx: arrowOffsetPx,
        arrowDirection: shouldFlip ? "up" : "down"
      });
      setShowCompletionTooltip(true);
    }
  };

  const handleCompletionMouseLeave = () => {
    setShowCompletionTooltip(false);
  };

  const getCompletionTooltipContent = () => {
    const firstName = student.first_name;
    const pronouns = getPronouns(student.gender);

    if (student.daily_lesson_completion.at_risk) {
      return (
        <div className="max-w-sm">
          <div className="font-semibold mb-2 text-lg" style={{ color: "rgb(255, 183, 77)" }}>
            At Risk
          </div>
          <div className="mb-3">
            Because {firstName} has not been completing three lessons daily, {pronouns.subjective}{" "}
            {pronouns.subjective === "they" ? "are" : "is"} at risk of falling behind and may not complete enough lessons to meet grade
            level standards by the end of the year.
          </div>
          <div>
            Allocate 15 minutes for {firstName} to use Bloom every school day, and monitor {pronouns.possessive} use to ensure{" "}
            {pronouns.subjective} {pronouns.subjective === "they" ? "are" : "is"} completing three lessons each day.
          </div>
        </div>
      );
    }

    if (student.daily_lesson_completion.off_track) {
      return (
        <div className="max-w-sm">
          <div className="font-semibold mb-2 text-lg" style={{ color: "rgb(239, 83, 80)" }}>
            Off Track
          </div>
          <div className="mb-3">
            Because {firstName} has not been completing three lessons daily, {pronouns.subjective}{" "}
            {pronouns.subjective === "they" ? "are" : "is"} not on track to complete enough lessons to meet grade level standards by the end
            of the year.
          </div>
          <div>
            Allocate 15 minutes for {firstName} to use Bloom every school day, and actively monitor {pronouns.possessive} use to ensure{" "}
            {pronouns.subjective} {pronouns.subjective === "they" ? "are" : "is"} completing three lessons each day.
          </div>
        </div>
      );
    }

    if (student.daily_lesson_completion.on_track) {
      return (
        <div className="max-w-sm">
          <div className="font-semibold mb-2 text-lg" style={{ color: "rgb(0, 184, 148)" }}>
            On Track
          </div>
          <div>
            {firstName} is completing lessons at a pace that will allow {pronouns.objective} to meet or exceed grade level standards!
          </div>
        </div>
      );
    }

    return null;
  };

  const renderTopErrTrendCol = () => {
    return (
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
                      {explainLoading
                        ? "Loading insights..."
                        : explain
                          ? renderHeadingWithEmphasis(explain.text, explain.emphasis)
                          : "No insights available at this time."}
                    </>
                  }
                />
              </div>
            </>,
            document.body
          )}
      </td>
    );
  };

  // Function to render cell by column type
  const renderCellByType = (columnId: string) => {
    switch (columnId) {
      case "module":
        return renderModuleCell();
      case "dailyCompletion":
        return renderDailyCompletionCell();
      case "errorTrend":
        return renderTopErrTrendCol();
      default:
        return null;
    }
  };

  const renderDailyCompletionCell = () => {
    return (
      <td className="py-4 px-2 text-center">
        <div
          className="flex items-center justify-center"
          data-state="closed"
          data-slot="tooltip-trigger"
          onMouseEnter={handleCompletionMouseEnter}
          onMouseLeave={handleCompletionMouseLeave}
        >
          <div
            ref={completionTooltipRef}
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
            style={{ backgroundColor: getCompletionScoreColor(student.daily_lesson_completion) }}
          >
            <span className="text-white text-sm" style={{ fontWeight: 600 }}>
              {student.daily_lesson_completion.score}
            </span>
          </div>
        </div>
      </td>
    );
  };

  const renderModuleCell = () => {
    return (
      <td className="py-4 px-6">
        <div
          ref={moduleTooltipRef}
          className="cursor-pointer"
          data-state="closed"
          data-slot="tooltip-trigger"
          onMouseEnter={handleModuleMouseEnter}
          onMouseLeave={handleModuleMouseLeave}
        >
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
    );
  };

  return (
    <>
      <tr ref={rowRef} className={`border-b border-gray-200 hover:bg-gray-50 ${highlighted ? "bg-[#B3E5FC]" : ""}`}>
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

        {/* Dynamic columns based on columnOrder */}
        {columnOrder.map((columnId) => renderCellByType(columnId))}
      </tr>

      {/* Module Tooltip */}
      <Tooltip
        show={showModuleTooltip && Boolean(student.module.lesson_no && student.module.total_lesson)}
        position={moduleTooltipPosition}
      >
        Lesson {student.module.lesson_no}/{student.module.total_lesson}
      </Tooltip>

      {/* Completion Tooltip */}
      <Tooltip
        show={showCompletionTooltip}
        position={completionTooltipPosition}
        className="px-4 py-3 text-sm text-white bg-black rounded-lg shadow-lg pointer-events-none max-w-md"
        arrowOffsetPx={completionTooltipPosition.arrowOffsetPx}
        arrowDirection={completionTooltipPosition.arrowDirection}
      >
        {getCompletionTooltipContent()}
      </Tooltip>

      {isExpanded && (
        <tr className="bg-blue-50 border-b border-gray-200">
          <td colSpan={columnOrder.length + 1} className="px-6 py-4">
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
