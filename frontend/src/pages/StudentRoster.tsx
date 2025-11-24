import { useState, useMemo, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { ChevronDown, ArrowUpDown, GripVertical, Info, Check } from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay
} from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, horizontalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Student } from "../components/RosterStudentRow";
import RosterStudentRow from "../components/RosterStudentRow";
import RosterFilters, { type FilterState } from "../components/RosterFilters";
import Tooltip from "../components/Tooltip";
import { getExplain, type ExplanationResponse } from "../client";

type SortField = "student" | "module" | "dailyCompletion" | "errorTrend";
type SortOrder = "asc" | "desc";
type StudentSortOption = "first_name_asc" | "first_name_desc" | "last_name_asc" | "last_name_desc";
type NameFormat = "first_last" | "last_first";

interface SortableHeaderProps {
  column: {
    id: string;
    title: string;
    subtitle?: string;
    width: string;
    sortField: SortField;
    hasTooltip?: boolean;
    xpadding?: string;
  };
  onSort: (field: SortField) => void;
  onTooltipMouseEnter?: () => void;
  onTooltipMouseLeave?: () => void;
  tooltipRef?: React.RefObject<HTMLButtonElement | null>;
}

function SortableHeader({ column, onSort, onTooltipMouseEnter, onTooltipMouseLeave, tooltipRef }: SortableHeaderProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging, isOver } = useSortable({ id: column.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  // Dynamic classes based on drag state
  const baseClasses = "text-left py-3 text-sm";
  const paddingClass = column.xpadding || "px-6";

  let dragStateClasses = "";
  if (isDragging) {
    // Hide the original item while dragging (DragOverlay will show the dragged item)
    dragStateClasses = "opacity-40";
  } else if (isOver) {
    // The drop target should show it's ready to receive
    dragStateClasses = "bg-blue-100 opacity-50 border-2 border-blue-300 border-dashed";
  }

  const className = `${baseClasses} ${paddingClass} ${dragStateClasses}`.trim();

  return (
    <th ref={setNodeRef} style={{ fontWeight: 600, width: column.width, ...style }} className={className}>
      <div className="flex items-center gap-2">
        <button className="cursor-move text-gray-400 hover:text-gray-600" {...attributes} {...listeners}>
          <GripVertical size={16} />
        </button>
        <button className="flex items-center gap-1 hover:text-filter-blue" onClick={() => onSort(column.sortField)}>
          <div className="flex flex-col items-start">
            <span>{column.title}</span>
            {column.subtitle && (
              <span className="text-xs text-gray-500" style={{ fontWeight: 400 }}>
                {column.subtitle}
              </span>
            )}
          </div>
          <ArrowUpDown size={14} />
        </button>
        {column.hasTooltip && (
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600"
            ref={tooltipRef}
            onMouseEnter={onTooltipMouseEnter}
            onMouseLeave={onTooltipMouseLeave}
          >
            <Info size={14} />
          </button>
        )}
      </div>
    </th>
  );
}

const studentData: Student[] = [
  {
    id: "S02",
    first_name: "Aaliyah",
    last_name: "Peterson",
    color: "rgb(236, 64, 122)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 62, lesson_no: 37, total_lesson: 60 },
    daily_lesson_completion: { score: 2.1, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Female",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S13",
    first_name: "Andre",
    last_name: "Brooks",
    color: "rgb(239, 83, 80)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 70, lesson_no: 42, total_lesson: 60 },
    daily_lesson_completion: { score: 2.4, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Male",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S16",
    first_name: "Carie",
    last_name: "Williams",
    color: "rgb(0, 172, 193)",
    module: { name: "Blends & Digraphs", module_number: 3, progress_pct: 42, lesson_no: 25, total_lesson: 60 },
    daily_lesson_completion: { score: 1.2, at_risk: false, off_track: true, on_track: false },
    top_err_trend: { text: "outer consonant deletion, final blend", is_top_trend: false },
    gender: "Female",
    ethnicity: "White",
    mll_status: "No",
    exceptional_learner_status: "IEP"
  },
  {
    id: "S05",
    first_name: "Darius",
    last_name: "Thompson",
    color: "rgb(230, 126, 34)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 60, lesson_no: 36, total_lesson: 60 },
    daily_lesson_completion: { score: 2, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Male",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S08",
    first_name: "Elena",
    last_name: "Vasquez",
    color: "rgb(155, 89, 182)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 38, lesson_no: 22, total_lesson: 60 },
    daily_lesson_completion: { score: 1.2, at_risk: false, off_track: true, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Female",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S17",
    first_name: "Eliana",
    last_name: "Cruz",
    color: "rgb(126, 87, 194)",
    module: { name: "Blends & Digraphs", module_number: 3, progress_pct: 80, lesson_no: 48, total_lesson: 60 },
    daily_lesson_completion: { score: 2.9, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "outer consonant deletion, final blend", is_top_trend: false },
    gender: "Female",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S18",
    first_name: "Emily",
    last_name: "Chen",
    color: "rgb(243, 156, 18)",
    module: { name: "Blends & Digraphs", module_number: 3, progress_pct: 78, lesson_no: 46, total_lesson: 60 },
    daily_lesson_completion: { score: 2.8, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "inner consonant deletion, initial blend", is_top_trend: false },
    gender: "Female",
    ethnicity: "Asian",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S19",
    first_name: "Emma",
    last_name: "Nelson",
    color: "rgb(102, 187, 106)",
    module: { name: "Vowel-Consonant-e", module_number: 4, progress_pct: 78, lesson_no: 46, total_lesson: 60 },
    daily_lesson_completion: { score: 2.7, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "short/long vowel confusion", is_top_trend: false },
    gender: "Female",
    ethnicity: "White",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S20",
    first_name: "Farah",
    last_name: "Ali",
    color: "rgb(239, 83, 80)",
    module: { name: "Blends & Digraphs", module_number: 3, progress_pct: 75, lesson_no: 45, total_lesson: 60 },
    daily_lesson_completion: { score: 2.6, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "outer consonant deletion, final blend", is_top_trend: false },
    gender: "Female",
    ethnicity: "Black/African American",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S21",
    first_name: "Gabriela",
    last_name: "Torres",
    color: "rgb(120, 144, 156)",
    module: { name: "Vowel-Consonant-e", module_number: 4, progress_pct: 45, lesson_no: 27, total_lesson: 60 },
    daily_lesson_completion: { score: 1.8, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "short/long vowel confusion", is_top_trend: false },
    gender: "Female",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "IEP"
  },
  {
    id: "S22",
    first_name: "Hana",
    last_name: "Park",
    color: "rgb(220, 231, 117)",
    module: { name: "Vowel-Consonant-e", module_number: 4, progress_pct: 75, lesson_no: 45, total_lesson: 60 },
    daily_lesson_completion: { score: 2.7, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "short/long vowel confusion", is_top_trend: false },
    gender: "Female",
    ethnicity: "Asian",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S04",
    first_name: "Imani",
    last_name: "Washington",
    color: "rgb(255, 138, 101)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 35, lesson_no: 21, total_lesson: 60 },
    daily_lesson_completion: { score: 1, at_risk: false, off_track: true, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Female",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "IEP"
  },
  {
    id: "S09",
    first_name: "Isaiah",
    last_name: "Carter",
    color: "rgb(126, 87, 194)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 82, lesson_no: 49, total_lesson: 60 },
    daily_lesson_completion: { score: 2.8, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Male",
    ethnicity: "White",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S01",
    first_name: "Jayden",
    last_name: "Miller",
    color: "rgb(102, 187, 106)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 88, lesson_no: 52, total_lesson: 60 },
    daily_lesson_completion: { score: 3, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Male",
    ethnicity: "White",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S23",
    first_name: "Jorge",
    last_name: "Rodriguez",
    color: "rgb(255, 112, 67)",
    module: { name: "Blends & Digraphs", module_number: 3, progress_pct: 82, lesson_no: 49, total_lesson: 60 },
    daily_lesson_completion: { score: 2.9, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "outer consonant deletion, final blend", is_top_trend: false },
    gender: "Male",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S24",
    first_name: "Layla",
    last_name: "Miller",
    color: "rgb(38, 166, 154)",
    module: { name: "Blends & Digraphs", module_number: 3, progress_pct: 70, lesson_no: 42, total_lesson: 60 },
    daily_lesson_completion: { score: 2.5, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "outer consonant deletion, final blend", is_top_trend: false },
    gender: "Female",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S12",
    first_name: "Luna",
    last_name: "Hernandez",
    color: "rgb(0, 172, 193)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 80, lesson_no: 48, total_lesson: 60 },
    daily_lesson_completion: { score: 2.7, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Female",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S11",
    first_name: "Malik",
    last_name: "Reed",
    color: "rgb(255, 87, 34)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 40, lesson_no: 24, total_lesson: 60 },
    daily_lesson_completion: { score: 1.3, at_risk: false, off_track: true, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Male",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S07",
    first_name: "Marcus",
    last_name: "King",
    color: "rgb(0, 150, 136)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 65, lesson_no: 39, total_lesson: 60 },
    daily_lesson_completion: { score: 2.2, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Male",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S03",
    first_name: "Mateo",
    last_name: "Garcia",
    color: "rgb(231, 76, 60)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 52, lesson_no: 31, total_lesson: 60 },
    daily_lesson_completion: { score: 1.8, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Male",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S14",
    first_name: "Maya",
    last_name: "Smith",
    color: "rgb(121, 134, 203)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 45, lesson_no: 27, total_lesson: 60 },
    daily_lesson_completion: { score: 1.4, at_risk: false, off_track: true, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Female",
    ethnicity: "Asian",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S25",
    first_name: "Mia",
    last_name: "Taylor",
    color: "rgb(77, 182, 172)",
    module: { name: "Vowel-Consonant-e", module_number: 4, progress_pct: 82, lesson_no: 49, total_lesson: 60 },
    daily_lesson_completion: { score: 2.9, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "short/long vowel confusion", is_top_trend: false },
    gender: "Female",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "No"
  },
  {
    id: "S26",
    first_name: "Rhea",
    last_name: "Patel",
    color: "rgb(22, 160, 133)",
    module: { name: "Vowel-Consonant-e", module_number: 4, progress_pct: 76, lesson_no: 45, total_lesson: 60 },
    daily_lesson_completion: { score: 2.8, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "short/long vowel confusion", is_top_trend: false },
    gender: "Female",
    ethnicity: "Asian",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S27",
    first_name: "Rico",
    last_name: "Lopez",
    color: "rgb(0, 137, 123)",
    module: { name: "Blends & Digraphs", module_number: 3, progress_pct: 55, lesson_no: 33, total_lesson: 60 },
    daily_lesson_completion: { score: 2.1, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "inner consonant deletion, initial blend", is_top_trend: false },
    gender: "Male",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S28",
    first_name: "Sara",
    last_name: "Lee",
    color: "rgb(253, 216, 53)",
    module: { name: "Blends & Digraphs", module_number: 3, progress_pct: 68, lesson_no: 40, total_lesson: 60 },
    daily_lesson_completion: { score: 2.6, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "inner consonant deletion, initial blend", is_top_trend: false },
    gender: "Female",
    ethnicity: "Asian",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S29",
    first_name: "Selena",
    last_name: "Morales",
    color: "rgb(255, 183, 77)",
    module: { name: "Vowel-Consonant-e", module_number: 4, progress_pct: 64, lesson_no: 38, total_lesson: 60 },
    daily_lesson_completion: { score: 2.4, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "short/long vowel confusion", is_top_trend: false },
    gender: "Female",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S06",
    first_name: "Sophia",
    last_name: "Lopez",
    color: "rgb(255, 112, 67)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 85, lesson_no: 51, total_lesson: 60 },
    daily_lesson_completion: { score: 2.9, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Female",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S15",
    first_name: "Xavier",
    last_name: "Johnson",
    color: "rgb(94, 53, 177)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 58, lesson_no: 34, total_lesson: 60 },
    daily_lesson_completion: { score: 1.9, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Male",
    ethnicity: "Hispanic/Latino",
    mll_status: "Yes",
    exceptional_learner_status: "Gifted"
  },
  {
    id: "S10",
    first_name: "Zara",
    last_name: "Nelson",
    color: "rgb(240, 98, 146)",
    module: { name: "Using Letter Sounds", module_number: 2, progress_pct: 68, lesson_no: 40, total_lesson: 60 },
    daily_lesson_completion: { score: 2.3, at_risk: true, off_track: false, on_track: false },
    top_err_trend: { text: "consonant substitution", is_top_trend: true },
    gender: "Female",
    ethnicity: "Asian",
    mll_status: "Yes",
    exceptional_learner_status: "No"
  },
  {
    id: "S30",
    first_name: "Zayden",
    last_name: "Jackson",
    color: "rgb(66, 165, 245)",
    module: { name: "Vowel-Consonant-e", module_number: 4, progress_pct: 72, lesson_no: 43, total_lesson: 60 },
    daily_lesson_completion: { score: 2.6, at_risk: false, off_track: false, on_track: true },
    top_err_trend: { text: "short/long vowel confusion", is_top_trend: false },
    gender: "Male",
    ethnicity: "Black/African American",
    mll_status: "No",
    exceptional_learner_status: "No"
  }
];

export default function StudentRoster() {
  const { student_id } = useParams<{ student_id?: string }>();
  const [filtersExpanded, setFiltersExpanded] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    module: "",
    dailyCompletion: "",
    errorTrend: "",
    gender: "",
    ethnicity: "",
    mllStatus: "",
    exceptionalLearnerStatus: ""
  });
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [studentSortOption, setStudentSortOption] = useState<StudentSortOption | null>(null);
  const [nameFormat, setNameFormat] = useState<NameFormat>("first_last");
  const [isStudentDropdownOpen, setIsStudentDropdownOpen] = useState(false);
  const [showDailyCompletionTooltip, setShowDailyCompletionTooltip] = useState(false);
  const [dailyCompletionTooltipPosition, setDailyCompletionTooltipPosition] = useState({
    top: 0,
    left: 0,
    arrowOffsetPx: 0
  });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dailyCompletionTooltipRef = useRef<HTMLButtonElement>(null);

  // Define column order state (excluding student column which is fixed)
  const [activeId, setActiveId] = useState<string | null>(null);
  const [columnOrder, setColumnOrder] = useState(["module", "dailyCompletion", "errorTrend"]);

  // DnD Kit sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  // Column configuration
  const columns = {
    module: {
      id: "module",
      title: "Module",
      width: "200px",
      sortField: "module" as SortField
    },
    dailyCompletion: {
      id: "dailyCompletion",
      title: "Daily Lesson Completion",
      subtitle: "Average over five days",
      width: "180px",
      sortField: "dailyCompletion" as SortField,
      hasTooltip: true,
      xpadding: "px-3"
    },
    errorTrend: {
      id: "errorTrend",
      title: "Top Error Trend",
      width: "200px",
      sortField: "errorTrend" as SortField
    }
  };

  const [results, setResults] = useState<ExplanationResponse | null>(null);
  const [explainLoading, setExplainLoading] = useState(true);
  const [explainError, setExplainError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch explain data
    async function fetchExplain() {
      setExplainLoading(true);
      setExplainError(null);
      try {
        const response = await getExplain({ path: { class_id: "CVC_DEMO_001", error_type_id: "E002" } });
        if (response && response.data) {
          setResults(response.data as ExplanationResponse);
        } else {
          setExplainError("No insights data available.");
        }
      } catch (error) {
        setExplainError(`Failed to fetch insights: ${error instanceof Error ? error.message : "Unknown error"}`);
      } finally {
        setExplainLoading(false);
      }
    }

    // Fire any calls in parallel
    fetchExplain();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsStudentDropdownOpen(false);
      }
    };

    if (isStudentDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isStudentDropdownOpen]);

  const toggleFilters = () => {
    setFiltersExpanded(!filtersExpanded);
  };

  const handleFilterChange = (filterType: keyof FilterState, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      module: "",
      dailyCompletion: "",
      errorTrend: "",
      gender: "",
      ethnicity: "",
      mllStatus: "",
      exceptionalLearnerStatus: ""
    });
  };

  const handleSort = (field: SortField) => {
    if (field === "student") {
      // For student field, open dropdown instead of direct sorting
      setIsStudentDropdownOpen(!isStudentDropdownOpen);
      return;
    }

    if (sortField === field) {
      // If clicking the same field, toggle between asc/desc
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      // If clicking a new field, set it as the sort field and default to asc
      setSortField(field);
      setSortOrder("asc");
    }
    // Clear student sort when sorting by other fields
    setStudentSortOption(null);
  };

  const handleStudentSort = (option: StudentSortOption) => {
    setStudentSortOption(option);
    setSortField("student");
    // Clear other sorting when using student dropdown
    setIsStudentDropdownOpen(false);
  };

  const handleDailyCompletionTooltipMouseEnter = () => {
    if (dailyCompletionTooltipRef.current) {
      const buttonRect = dailyCompletionTooltipRef.current.getBoundingClientRect();
      const tooltipWidth = 240; // Approximate width for tooltip content
      const viewportWidth = window.innerWidth;

      // Calculate the button's center position
      const buttonCenterX = buttonRect.left + buttonRect.width / 2;

      // Position tooltip centered on button
      let leftPosition = buttonCenterX - tooltipWidth / 2;
      let arrowOffsetPx = tooltipWidth / 2; // Arrow should be at center of tooltip

      // Adjust if tooltip would go off-screen horizontally
      const padding = 8;
      if (leftPosition < padding) {
        // Tooltip is constrained to left edge, arrow needs to move right
        arrowOffsetPx = buttonCenterX - padding;
        leftPosition = padding;
      } else if (leftPosition + tooltipWidth > viewportWidth - padding) {
        // Tooltip is constrained to right edge, arrow needs to move left
        leftPosition = viewportWidth - tooltipWidth - padding;
        arrowOffsetPx = buttonCenterX - leftPosition;
      }

      setDailyCompletionTooltipPosition({
        top: buttonRect.top - 8, // Position above the button
        left: leftPosition,
        arrowOffsetPx: arrowOffsetPx
      });
      setShowDailyCompletionTooltip(true);
    }
  };

  const handleDailyCompletionTooltipMouseLeave = () => {
    setShowDailyCompletionTooltip(false);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setColumnOrder((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over?.id as string);

        return arrayMove(items, oldIndex, newIndex);
      });
    }

    setActiveId(null);
  };

  const filteredStudents = useMemo(() => {
    let filtered = studentData.filter((student) => {
      // Module filter
      if (filters.module && student.module.module_number.toString() !== filters.module) {
        return false;
      }

      // Daily completion filter
      if (filters.dailyCompletion && Math.floor(student.daily_lesson_completion.score).toString() !== filters.dailyCompletion) {
        return false;
      }

      // Error trend filter
      if (filters.errorTrend && student.top_err_trend.text !== filters.errorTrend) {
        return false;
      }

      // Gender filter
      if (filters.gender && student.gender !== filters.gender) {
        return false;
      }

      // Ethnicity filter
      if (filters.ethnicity && student.ethnicity !== filters.ethnicity) {
        return false;
      }

      // MLL Status filter
      if (filters.mllStatus && student.mll_status !== filters.mllStatus) {
        return false;
      }

      // Exceptional Learner Status filter
      if (filters.exceptionalLearnerStatus && student.exceptional_learner_status !== filters.exceptionalLearnerStatus) {
        return false;
      }

      return true;
    });

    // Apply sorting
    if (sortField === "student" && studentSortOption) {
      // Handle specific student sorting options
      filtered = filtered.sort((a, b) => {
        let aValue: string;
        let bValue: string;

        switch (studentSortOption) {
          case "first_name_asc":
            aValue = a.first_name.toLowerCase();
            bValue = b.first_name.toLowerCase();
            return aValue.localeCompare(bValue);
          case "first_name_desc":
            aValue = a.first_name.toLowerCase();
            bValue = b.first_name.toLowerCase();
            return bValue.localeCompare(aValue);
          case "last_name_asc":
            aValue = a.last_name.toLowerCase();
            bValue = b.last_name.toLowerCase();
            return aValue.localeCompare(bValue);
          case "last_name_desc":
            aValue = a.last_name.toLowerCase();
            bValue = b.last_name.toLowerCase();
            return bValue.localeCompare(aValue);
          default:
            return 0;
        }
      });
    } else if (sortField && sortField !== "student") {
      // Handle other field sorting
      filtered = filtered.sort((a, b) => {
        let aValue: string | number;
        let bValue: string | number;

        switch (sortField) {
          case "module":
            aValue = a.module.module_number;
            bValue = b.module.module_number;
            break;
          case "dailyCompletion":
            aValue = a.daily_lesson_completion.score;
            bValue = b.daily_lesson_completion.score;
            break;
          case "errorTrend":
            aValue = a.top_err_trend.text.toLowerCase();
            bValue = b.top_err_trend.text.toLowerCase();
            break;
          default:
            return 0;
        }

        if (typeof aValue === "string" && typeof bValue === "string") {
          const comparison = aValue.localeCompare(bValue);
          return sortOrder === "asc" ? comparison : -comparison;
        } else {
          const comparison = (aValue as number) - (bValue as number);
          return sortOrder === "asc" ? comparison : -comparison;
        }
      });
    }

    return filtered;
  }, [filters, sortField, sortOrder, studentSortOption]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 pt-24">
      <div className="mb-8">
        <h1 className="mb-2" style={{ fontSize: "28px", fontWeight: 700 }}>
          Student Roster
        </h1>
        <p className="text-gray-600">{studentData.length} students</p>
      </div>

      {explainError && <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded">{explainError}</div>}

      <div
        data-slot="card"
        className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl mb-6 border border-gray-300 overflow-hidden"
      >
        <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50" onClick={toggleFilters}>
          <div className="flex items-center gap-2">
            <h2 style={{ fontSize: "18px", fontWeight: 600 }}>Filters</h2>
          </div>
          <ChevronDown size={20} className={`transition-transform duration-200 ${filtersExpanded ? "" : "-rotate-90"}`} />
        </button>
        {filtersExpanded && (
          <div className="px-4 pb-4 border-t border-gray-200">
            <RosterFilters
              students={studentData}
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />
          </div>
        )}
      </div>

      <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 border border-gray-300 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-300">
                <tr>
                  {/* Fixed Student Column */}
                  <th className="text-left px-6 py-3 text-sm relative" style={{ fontWeight: 600, width: "280px" }}>
                    <div ref={dropdownRef}>
                      <button
                        className="flex items-center gap-1 hover:text-filter-blue"
                        type="button"
                        onClick={() => handleSort("student")}
                      >
                        Student
                        <ArrowUpDown size={14} />
                      </button>
                      {isStudentDropdownOpen && (
                        <div className="absolute font-normal top-full left-4 -mt-4 bg-white z-50 min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border border-gray-200 p-1 shadow-md w-56">
                          <div className="px-2 py-1.5 font-medium text-xs text-gray-500">Name Format</div>
                          <div
                            role="menuitem"
                            className="focus:bg-accent focus:text-accent-foreground relative cursor-default gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none flex items-center justify-between hover:bg-gray-100"
                            tabIndex={-1}
                            onClick={() => setNameFormat("first_last")}
                          >
                            <span>First Name Last Name</span>
                            {nameFormat === "first_last" && <Check size={16} aria-hidden="true" />}
                          </div>
                          <div
                            role="menuitem"
                            className="focus:bg-accent focus:text-accent-foreground relative cursor-default gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none flex items-center justify-between hover:bg-gray-100"
                            tabIndex={-1}
                            onClick={() => setNameFormat("last_first")}
                          >
                            <span>Last Name, First Name</span>
                            {nameFormat === "last_first" && <Check size={16} aria-hidden="true" />}
                          </div>
                          <div role="separator" aria-orientation="horizontal" className="-mx-1 my-1 h-px bg-gray-200"></div>
                          <div className="px-2 py-1.5 font-medium text-xs text-gray-500">Sort By</div>
                          <div
                            role="menuitem"
                            className="focus:bg-accent focus:text-accent-foreground relative cursor-default gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none flex items-center justify-between hover:bg-gray-100"
                            tabIndex={-1}
                            onClick={() => handleStudentSort("first_name_asc")}
                          >
                            <span>First Name (A-Z)</span>
                            {studentSortOption === "first_name_asc" && <Check size={16} aria-hidden="true" />}
                          </div>
                          <div
                            role="menuitem"
                            className="focus:bg-accent focus:text-accent-foreground relative cursor-default gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none flex items-center justify-between hover:bg-gray-100"
                            tabIndex={-1}
                            onClick={() => handleStudentSort("first_name_desc")}
                          >
                            <span>First Name (Z-A)</span> {" "}
                            {studentSortOption === "first_name_desc" && <Check size={16} aria-hidden="true" />}
                          </div>
                          <div
                            role="menuitem"
                            className="focus:bg-accent focus:text-accent-foreground relative cursor-default gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none flex items-center justify-between hover:bg-gray-100"
                            tabIndex={-1}
                            onClick={() => handleStudentSort("last_name_asc")}
                          >
                            <span>Last Name (A-Z)</span>
                            {studentSortOption === "last_name_asc" && <Check size={16} aria-hidden="true" />}
                          </div>
                          <div
                            role="menuitem"
                            className="focus:bg-accent focus:text-accent-foreground relative cursor-default gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none flex items-center justify-between hover:bg-gray-100"
                            tabIndex={-1}
                            onClick={() => handleStudentSort("last_name_desc")}
                          >
                            <span>Last Name (Z-A)</span>
                            {studentSortOption === "last_name_desc" && <Check size={16} aria-hidden="true" />}
                          </div>
                        </div>
                      )}
                    </div>
                  </th>

                  {/* Draggable Columns */}
                  <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
                    {columnOrder.map((columnId) => (
                      <SortableHeader
                        key={columnId}
                        column={columns[columnId as keyof typeof columns]}
                        onSort={handleSort}
                        onTooltipMouseEnter={columnId === "dailyCompletion" ? handleDailyCompletionTooltipMouseEnter : undefined}
                        onTooltipMouseLeave={columnId === "dailyCompletion" ? handleDailyCompletionTooltipMouseLeave : undefined}
                        tooltipRef={columnId === "dailyCompletion" ? dailyCompletionTooltipRef : undefined}
                      />
                    ))}
                  </SortableContext>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <RosterStudentRow
                    key={student.id}
                    student={student}
                    nameFormat={nameFormat}
                    columnOrder={columnOrder}
                    explainLoading={explainLoading}
                    explain={results?.heading}
                    highlighted={student_id === student.id}
                  />
                ))}
              </tbody>
            </table>

            <DragOverlay>
              {activeId ? (
                <div
                  className="text-left py-3 text-sm px-6 bg-blue-200 opacity-75 border-2 border-blue-400 border-dashed rounded shadow-lg"
                  style={{ fontWeight: 600, minWidth: columns[activeId as keyof typeof columns]?.width }}
                >
                  <div className="flex items-center gap-2">
                    <GripVertical size={16} className="text-gray-400" />
                    <span>{columns[activeId as keyof typeof columns]?.title}</span>
                  </div>
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        </div>
      </div>

      {/* Daily Completion Tooltip */}
      <Tooltip
        show={showDailyCompletionTooltip}
        position={dailyCompletionTooltipPosition}
        className="px-3 py-2 text-sm text-white bg-black rounded-lg shadow-lg pointer-events-none max-w-60"
        arrowOffsetPx={dailyCompletionTooltipPosition.arrowOffsetPx}
      >
        Students grow most when they complete 3 lessons daily.
      </Tooltip>
    </div>
  );
}
