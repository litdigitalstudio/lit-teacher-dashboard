import { useState, useMemo } from "react";
import { ChevronDown, ArrowUpDown, GripVertical, Info } from "lucide-react";
import type { Student } from "../components/RosterStudentRow";
import RosterStudentRow from "../components/RosterStudentRow";
import RosterFilters, { type FilterState } from "../components/RosterFilters";

const studentData: Student[] = [
  {
    id: "1",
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
    id: "2",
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
    id: "3",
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
    id: "4",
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
    id: "5",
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
    id: "6",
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
    id: "7",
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
    id: "8",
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
    id: "9",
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
    id: "10",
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
    id: "11",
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
    id: "12",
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
    id: "13",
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
    id: "14",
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
    id: "15",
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
    id: "16",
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
    id: "17",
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
    id: "18",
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
    id: "19",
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
    id: "20",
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
    id: "21",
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
    id: "22",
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
    id: "23",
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
    id: "24",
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
    id: "25",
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
    id: "26",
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
    id: "27",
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
    id: "28",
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
    id: "29",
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
    id: "30",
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

  const filteredStudents = useMemo(() => {
    return studentData.filter((student) => {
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
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 pt-24">
      <div className="mb-8">
        <h1 className="mb-2" style={{ fontSize: "28px", fontWeight: 700 }}>
          Student Roster
        </h1>
        <p className="text-gray-600">{studentData.length} students</p>
      </div>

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
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-300">
              <tr>
                <th className="text-left px-6 py-3 text-sm" style={{ fontWeight: 600, width: "280px" }}>
                  <button
                    className="flex items-center gap-1"
                    type="button"
                    id="radix-:r1c:"
                    aria-haspopup="menu"
                    aria-expanded="false"
                    data-state="closed"
                    data-slot="dropdown-menu-trigger"
                    style={{ color: "inherit" }}
                  >
                    Student
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="text-left py-3 text-sm px-6" style={{ fontWeight: 600, width: "200px" }}>
                  <div className="flex items-center gap-2">
                    <button className="cursor-move text-gray-400 hover:text-gray-600" draggable="true">
                      <GripVertical size={16} />
                    </button>
                    <button className="flex items-center gap-1" style={{ color: "inherit" }}>
                      <div className="flex flex-col items-start">
                        <span>Module</span>
                      </div>
                      <ArrowUpDown size={14} />
                    </button>
                  </div>
                </th>
                <th className="text-left py-3 text-sm px-3" style={{ fontWeight: 600, width: "180px" }}>
                  <div className="flex items-center gap-2">
                    <button className="cursor-move text-gray-400 hover:text-gray-600" draggable="true">
                      <GripVertical size={16} />
                    </button>
                    <button className="flex items-center gap-1" style={{ color: "inherit" }}>
                      <div className="flex flex-col items-start">
                        <span>Daily Lesson Completion</span>
                        <span className="text-xs text-gray-500" style={{ fontWeight: 400 }}>
                          Average over five days
                        </span>
                      </div>
                      <ArrowUpDown size={14} />
                    </button>
                    <button type="button" className="text-gray-400 hover:text-gray-600" data-state="closed" data-slot="tooltip-trigger">
                      <Info size={14} />
                    </button>
                  </div>
                </th>
                <th className="text-left py-3 text-sm px-6" style={{ fontWeight: 600, width: "200px" }}>
                  <div className="flex items-center gap-2">
                    <button className="cursor-move text-gray-400 hover:text-gray-600" draggable="true">
                      <GripVertical size={16} />
                    </button>
                    <button className="flex items-center gap-1" style={{ color: "inherit" }}>
                      <div className="flex flex-col items-start">
                        <span>Top Error Trend</span>
                      </div>
                      <ArrowUpDown size={14} />
                    </button>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <RosterStudentRow key={student.id} student={student} nameFormat="first_last" />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
