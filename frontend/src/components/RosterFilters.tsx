import type { Student } from "./RosterStudentRow";

interface RosterFiltersProps {
  students: Student[];
}

export default function RosterFilters({ students }: RosterFiltersProps) {
  const uniqueModules = Array.from(new Set(students.map((student) => student.module.module_number))).sort((a, b) => a - b);
  const uniqueDailyCompletions = Array.from(new Set(students.map((student) => student.daily_lesson_completion.score))).sort(
    (a, b) => a - b
  );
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
        <select className="border border-gray-300 rounded px-3 py-1 text-sm">
          <option value="">All</option>
          {uniqueModules.map((module) => (
            <option key={module} value={module}>
              Module {module}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Daily Lesson Completion
        </label>
        <select className="border border-gray-300 rounded px-3 py-1 text-sm">
          <option value="">All</option>
          {uniqueDailyCompletions.map((completion) => (
            <option key={completion} value={completion}>
              {completion} lesson{completion > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Top Error Trend
        </label>
        <select className="border border-gray-300 rounded px-3 py-1 text-sm">
          <option value="">All</option>
          {uniqueErrorTrends.map((trend) => (
            <option key={trend} value={trend}>
              {trend}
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
        <select className="border border-gray-300 rounded px-3 py-1 text-sm">
          <option value="">All</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Ethnicity
        </label>
        <select className="border border-gray-300 rounded px-3 py-1 text-sm">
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
        <select className="border border-gray-300 rounded px-3 py-1 text-sm">
          <option value="">All</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>
      <div>
        <label className="text-sm mr-2" style={{ fontWeight: 600 }}>
          Exceptional Learner Status
        </label>
        <select className="border border-gray-300 rounded px-3 py-1 text-sm">
          <option value="">All</option>
          <option value="No">No</option>
          <option value="Gifted">Gifted</option>
          <option value="504">504</option>
          <option value="IEP">IEP</option>
        </select>
      </div>
      <div className="w-full mt-4"></div>
    </div>
  );
}
