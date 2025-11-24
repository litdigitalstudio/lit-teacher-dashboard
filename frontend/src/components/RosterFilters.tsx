import type { Student } from "./RosterStudentRow";

export interface FilterState {
  module: string;
  dailyCompletion: string;
  errorTrend: string;
  gender: string;
  ethnicity: string;
  mllStatus: string;
  exceptionalLearnerStatus: string;
}

interface RosterFiltersProps {
  students: Student[];
  filters: FilterState;
  onFilterChange: (filterType: keyof FilterState, value: string) => void;
  onClearFilters: () => void;
}

export default function RosterFilters({ students, filters, onFilterChange, onClearFilters }: RosterFiltersProps) {
  const uniqueModules = Array.from(new Set(students.map((student) => student.module.module_number))).sort((a, b) => a - b);
  const uniqueErrorTrends = Array.from(new Set(students.map((student) => student.top_err_trend.text)));

  return (
    <div className="flex gap-4 flex-wrap pt-4">
      <div className="w-full">
        <h3 className="text-sm mb-3" style={{ fontWeight: 700, color: "rgb(107, 114, 128)" }}>
          Bloom Progress
        </h3>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Module
        </label>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-sm"
          value={filters.module}
          onChange={(e) => onFilterChange("module", e.target.value)}
        >
          <option value="">All</option>
          {uniqueModules.map((module) => (
            <option key={module} value={module.toString()}>
              Module {module}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Daily Lesson Completion
        </label>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-sm"
          value={filters.dailyCompletion}
          onChange={(e) => onFilterChange("dailyCompletion", e.target.value)}
        >
          <option value="">All</option>
          {[1, 2, 3].map((completion) => (
            <option key={completion} value={completion.toString()}>
              {completion} lesson{completion > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Top Error Trend
        </label>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-sm"
          value={filters.errorTrend}
          onChange={(e) => onFilterChange("errorTrend", e.target.value)}
        >
          <option value="">All</option>
          {uniqueErrorTrends.map((trend) => (
            <option key={trend} value={trend}>
              {trend.replace(/\b\w/g, (char) => char.toUpperCase())}
            </option>
          ))}
        </select>
      </div>
      <div className="w-full mt-4">
        <h3 className="text-sm mb-3" style={{ fontWeight: 700, color: "rgb(107, 114, 128)" }}>
          Demographic Information
        </h3>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Gender
        </label>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-sm"
          value={filters.gender}
          onChange={(e) => onFilterChange("gender", e.target.value)}
        >
          <option value="">All</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Ethnicity
        </label>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-sm"
          value={filters.ethnicity}
          onChange={(e) => onFilterChange("ethnicity", e.target.value)}
        >
          <option value="">All</option>
          <option value="Hispanic/Latino">Hispanic/Latino</option>
          <option value="Asian">Asian</option>
          <option value="White">White</option>
          <option value="Black/African American">Black/African American</option>
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          MLL Status
        </label>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-sm"
          value={filters.mllStatus}
          onChange={(e) => onFilterChange("mllStatus", e.target.value)}
        >
          <option value="">All</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Exceptional Learner Status
        </label>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-sm"
          value={filters.exceptionalLearnerStatus}
          onChange={(e) => onFilterChange("exceptionalLearnerStatus", e.target.value)}
        >
          <option value="">All</option>
          <option value="No">No</option>
          <option value="Gifted">Gifted</option>
          <option value="504">504</option>
          <option value="IEP">IEP</option>
        </select>
      </div>
      <div className="w-full mt-4">
        {Object.keys(filters).some((key) => filters[key as keyof FilterState]) && (
          <button
            onClick={onClearFilters}
            className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 outline-none border-gray-200 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-8 rounded-md gap-1.5 px-3"
            type="button"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
