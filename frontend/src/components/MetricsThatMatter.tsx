import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Label } from "recharts";
import { TrendingUp, CircleHelp, Minus, TrendingDown } from "lucide-react";

// Types for tooltip props
interface TooltipPayload {
  name?: string;
  value?: number;
  color?: string;
  dataKey?: string;
  payload?: Record<string, unknown>;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

// Data for the charts
const lessonCompletionData = [
  {
    name: "completed",
    value: 38,
    trend: {
      type: "up" as const,
      value: 10
    }
  },
  { name: "remaining", value: 62 }
];

const moduleProgressData = [
  {
    module: "M2",
    onTrack: 26,
    atRisk: 48,
    offTrack: 26,
    title: "Using Letter Sounds",
    students: {
      onTrack: 4,
      atRisk: 7,
      offTrack: 4
    }
  },
  {
    module: "M3",
    onTrack: 74,
    atRisk: 13,
    offTrack: 13,
    title: "Blends and Digraphs",
    students: {
      onTrack: 6,
      atRisk: 1,
      offTrack: 1
    }
  },
  {
    module: "M4",
    onTrack: 85,
    atRisk: 15,
    offTrack: 0,
    title: "Vowel-Consonant-e",
    students: {
      onTrack: 6,
      atRisk: 1,
      offTrack: 0
    }
  }
];

const gradeLevelData = [
  {
    type: "ontrack",
    name: "On Track",
    value: 16,
    color: "#00B894",
    totalStudents: 30,
    percentage: 53.3,
    trend: {
      type: "up" as const,
      value: 1,
      label: "student since last week"
    }
  },
  {
    type: "offtrack",
    name: "Off Track",
    value: 5,
    color: "#EF5350",
    totalStudents: 30,
    percentage: 16.7,
    trend: {
      type: "neutral" as const,
      value: 0,
      label: "No change"
    }
  },
  {
    type: "atrisk",
    name: "At Risk",
    value: 9,
    color: "#FFB74D",
    totalStudents: 30,
    percentage: 30,
    trend: {
      type: "down" as const,
      value: 1,
      label: "student since last week"
    }
  }
];

const LESSON_COMPLETION_COLORS = ["#4FC3F7", "#F5F5F5"];

// Custom tooltip for the lesson completion chart
const LessonCompletionTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0]?.payload as {
      name: string;
      value: number;
      trend: {
        type: "up" | "down" | "neutral";
        value: number;
      };
    };
    const sectionName = data?.name;

    if (sectionName === "completed") {
      return (
        <div
          style={{
            backgroundColor: "rgb(0, 0, 0)",
            padding: "8px 12px",
            borderRadius: "6px",
            boxShadow: "rgba(0, 0, 0, 0.3) 0px 4px 6px",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }}
        >
          {data?.trend.type === "up" && (
            <TrendingUp
              size={16}
              className="lucide lucide-trending-up"
              aria-hidden="true"
              style={{ color: "rgb(0, 184, 148)", flexShrink: 0 }}
            />
          )}
          {data?.trend.type === "down" && (
            <TrendingDown
              size={16}
              className="lucide lucide-trending-down"
              aria-hidden="true"
              style={{ color: "rgb(239, 83, 80)", flexShrink: 0 }}
            />
          )}
          {data?.trend.type === "neutral" && (
            <Minus size={16} className="lucide lucide-minus" aria-hidden="true" style={{ color: "rgb(156, 163, 175)", flexShrink: 0 }} />
          )}
          <p style={{ fontSize: "13px", color: "rgb(255, 255, 255)" }}>
            This is{" "}
            <span style={{ fontWeight: 700 }}>
              {data?.trend.type} {data?.trend.value}%
            </span>{" "}
            from last week
          </p>
        </div>
      );
    }
  }
  return null;
};

interface RoundedBarProps {
  fill?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: {
    onTrack: number;
    atRisk: number;
    offTrack: number;
    module?: string;
    title?: string;
    students?: {
      onTrack: number;
      atRisk: number;
      offTrack: number;
    };
  };
  type: "ontrack" | "atrisk" | "offtrack";
}

// Simple rounded bar component
const RoundedBar = (props: RoundedBarProps) => {
  const { fill, x, y, width, height, payload, type } = props;

  // Safety check for required properties
  if (fill === undefined || x === undefined || y === undefined || width === undefined || height === undefined || !payload) {
    return null;
  }

  // Determine which bars have values > 0 for this row
  const hasOnTrack = payload.onTrack > 0;
  const hasAtRisk = payload.atRisk > 0;
  const hasOffTrack = payload.offTrack > 0;

  // Determine if this is the first or last visible bar
  const isFirst = fill === "#00B894" && hasOnTrack;
  const isLast =
    (fill === "#EF5350" && hasOffTrack) ||
    (fill === "#FFB74D" && hasAtRisk && !hasOffTrack) ||
    (fill === "#00B894" && hasOnTrack && !hasAtRisk && !hasOffTrack);

  const radius = 5;

  // For horizontal bars (layout="vertical"), round left side of first, right side of last
  const path = `
    M ${x + (isFirst ? radius : 0)},${y}
    L ${x + width - (isLast ? radius : 0)},${y}
    ${isLast ? `Q ${x + width},${y} ${x + width},${y + radius}` : ""}
    L ${x + width},${y + height - (isLast ? radius : 0)}
    ${isLast ? `Q ${x + width},${y + height} ${x + width - radius},${y + height}` : ""}
    L ${x + (isFirst ? radius : 0)},${y + height}
    ${isFirst ? `Q ${x},${y + height} ${x},${y + height - radius}` : ""}
    L ${x},${y + (isFirst ? radius : 0)}
    ${isFirst ? `Q ${x},${y} ${x + radius},${y}` : ""}
    Z
  `;

  // Only apply stroke on the left edge (between bars), not all around
  return (
    <>
      <path d={path} fill={fill} className={`cell-${type}`} />
      {!isFirst && <line x1={x} y1={y} x2={x} y2={y + height} stroke="#fff" strokeWidth={1} />}
    </>
  );
};

// Tooltip for the module progress chart
const ModuleProgressTooltip = ({ active, payload }: CustomTooltipProps) => {
  // Recharts gives us the payload with the module data
  if (!active || !payload || !payload.length) return null;

  // Get the full data object from the first payload item
  const moduleData = payload[0]?.payload as {
    module: string;
    onTrack: number;
    atRisk: number;
    offTrack: number;
    title?: string;
    students?: {
      onTrack: number;
      atRisk: number;
      offTrack: number;
    };
  };

  if (!moduleData) return null;

  const categories = [
    { key: "onTrack", label: "On Track", color: "#00B894" },
    { key: "atRisk", label: "At Risk", color: "#FFB74D" },
    { key: "offTrack", label: "Off Track", color: "#EF5350" }
  ] as const;

  return (
    <div
      style={{
        backgroundColor: "rgb(0, 0, 0)",
        padding: "10px 12px",
        borderRadius: "6px",
        boxShadow: "rgba(0, 0, 0, 0.3) 0px 4px 6px",
        pointerEvents: "none"
      }}
    >
      {moduleData.title && (
        <p
          style={{
            fontWeight: 600,
            fontSize: "14px",
            color: "rgb(255, 255, 255)",
            marginBottom: "8px"
          }}
        >
          {moduleData.title}
        </p>
      )}
      {categories.map((category, index) => {
        const percentage = moduleData[category.key];
        const studentCount = moduleData.students?.[category.key];

        // Skip rendering if the percentage is 0
        if (percentage === 0) return null;

        return (
          <div key={category.key} style={{ marginBottom: index < categories.length - 1 ? "6px" : "0" }}>
            <p
              style={{
                fontWeight: 600,
                fontSize: "13px",
                color: "rgb(255, 255, 255)",
                marginBottom: "2px"
              }}
            >
              {category.label}
            </p>
            {studentCount !== undefined && (
              <p style={{ fontSize: "12px", color: "rgb(255, 255, 255)" }}>
                {studentCount} student{studentCount !== 1 ? "s" : ""}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

const GradeLevelTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0]?.payload as {
      name: string;
      value: number;
      color: string;
      totalStudents?: number;
      percentage?: number;
      trend?: {
        type: "up" | "down" | "neutral";
        value: number;
        label: string;
      };
    };

    if (!data) return null;

    // Determine the trend icon and color
    const getTrendIcon = () => {
      if (!data.trend) return null;

      switch (data.trend.type) {
        case "up":
          return (
            <TrendingUp
              size={14}
              className="lucide lucide-trending-up"
              aria-hidden="true"
              style={{ color: "rgb(0, 184, 148)", flexShrink: 0 }}
            />
          );
        case "down":
          return (
            <TrendingDown
              size={14}
              className="lucide lucide-trending-down"
              aria-hidden="true"
              style={{ color: "rgb(239, 83, 80)", flexShrink: 0 }}
            />
          );
        case "neutral":
          return (
            <Minus size={14} className="lucide lucide-minus" aria-hidden="true" style={{ color: "rgb(156, 163, 175)", flexShrink: 0 }} />
          );
        default:
          return null;
      }
    };

    const getTrendText = () => {
      if (!data.trend) return null;

      if (data.trend.type === "neutral") {
        return data.trend.label;
      }

      const sign = data.trend.type === "up" ? "+" : "-";
      return (
        <>
          <span style={{ fontWeight: 700 }}>
            {sign}
            {data.trend.value}
          </span>{" "}
          {data.trend.label}
        </>
      );
    };

    return (
      <div
        style={{
          backgroundColor: "rgb(0, 0, 0)",
          padding: "8px 12px",
          borderRadius: "6px",
          boxShadow: "rgba(0, 0, 0, 0.3) 0px 4px 6px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
          <div style={{ width: "14px", flexShrink: 0 }}></div>
          <p style={{ fontWeight: 600, fontSize: "14px", color: "rgb(255, 255, 255)" }}>{data.name}</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{ width: "14px", flexShrink: 0 }}></div>
          <p style={{ fontSize: "13px", color: "rgb(255, 255, 255)" }}>
            {data.value}
            {data.totalStudents ? `/${data.totalStudents}` : ""} student{data.value !== 1 ? "s" : ""}
          </p>
        </div>
        {data.percentage !== undefined && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
            <div style={{ width: "14px", flexShrink: 0 }}></div>
            <p style={{ fontSize: "13px", color: "rgb(255, 255, 255)" }}>{data.percentage}%</p>
          </div>
        )}
        {data.trend && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {getTrendIcon()}
            <p style={{ fontSize: "12px", color: "rgb(255, 255, 255)" }}>{getTrendText()}</p>
          </div>
        )}
      </div>
    );
  }
  return null;
};

export default function MetricsThatMatter() {
  return (
    <>
      <style>{`
        .lesson-completed-cell:hover {
          fill: #14b8ff !important;
        }
        .cell-ontrack:hover {
          fill: #009c7e !important;
        }
        .cell-offtrack:hover {
          fill: #ff160f !important;
        }
        .cell-atrisk:hover {
          fill: #ffa31c !important;
        }
      `}</style>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ gridAutoRows: "1fr" }}>
        <div data-slot="card" className="bg-card text-card-foreground gap-6 rounded-xl p-6 flex flex-col border border-gray-300 h-full">
          <div className="mb-4 text-center">
            <h3 style={{ fontSize: "18px", fontWeight: 600 }}>Lesson Completion</h3>
            <p className="text-xs" style={{ fontWeight: 400, color: "rgb(107, 114, 128)", marginTop: "2px" }}>
              12/4-12/10
            </p>
          </div>
          <div className="flex flex-col items-center" style={{ minHeight: "200px" }}>
            <div className="flex items-center justify-center" style={{ height: "180px", width: "100%" }}>
              <div className="w-40 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={lessonCompletionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      dataKey="value"
                      stroke="#fff"
                      strokeWidth={1}
                      startAngle={-48}
                      endAngle={558}
                    >
                      {lessonCompletionData.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={LESSON_COMPLETION_COLORS[index]}
                          className={index === 0 ? "lesson-completed-cell" : ""}
                          style={{ cursor: "pointer" }}
                        />
                      ))}
                      <Label
                        value={`${lessonCompletionData[0].value}%`}
                        position="center"
                        fill="#1f2937ff"
                        style={{ fontSize: "32px", fontWeight: 700 }}
                      />
                    </Pie>
                    <Tooltip
                      content={<LessonCompletionTooltip />}
                      allowEscapeViewBox={{ x: true, y: true }}
                      wrapperStyle={{
                        zIndex: 1000,
                        pointerEvents: "none"
                      }}
                      offset={20}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="text-center" style={{ minHeight: "50px" }}>
            <p className="text-sm" style={{ minHeight: "36px", fontWeight: 400 }}>
              % of students who completed 3 lessons each day this week
            </p>
          </div>
          <div className="border-t border-gray-200 pt-3 flex-1" style={{ marginTop: "12px" }}>
            <div className="flex items-start gap-2 mb-4" style={{ minHeight: "40px" }}>
              <CircleHelp className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <p className="text-xs text-gray-600" style={{ fontWeight: 400 }}>
                Students grow most when they complete 3 lessons daily.
              </p>
            </div>
          </div>
          <button
            data-slot="button"
            className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 w-full border-gray-200"
          >
            See More
          </button>
        </div>
        <div data-slot="card" className="bg-card text-card-foreground gap-6 rounded-xl p-6 flex flex-col border border-gray-300 h-full">
          <div className="mb-4 text-center">
            <h3 style={{ fontSize: "18px", fontWeight: 600 }}>Progress Within Module</h3>
            <p className="text-xs" style={{ fontWeight: 400, color: "rgb(107, 114, 128)", marginTop: "2px" }}>
              To date
            </p>
          </div>
          <div className="flex flex-col items-center" style={{ minHeight: "200px" }}>
            <div className="flex items-center justify-center" style={{ height: "180px", width: "100%" }}>
              <div className="h-40 w-full px-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={moduleProgressData} margin={{ top: 0, right: 0, left: 8, bottom: 0 }} barSize={35}>
                    <XAxis type="number" hide />
                    <YAxis
                      type="category"
                      dataKey="module"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6B7280", fontSize: 11, fontWeight: 600 }}
                      width={16}
                    />
                    <Bar dataKey="onTrack" stackId="a" fill="#00B894" shape={<RoundedBar type="ontrack" />} />
                    <Bar dataKey="atRisk" stackId="a" fill="#FFB74D" shape={<RoundedBar type="atrisk" />} />
                    <Bar dataKey="offTrack" stackId="a" fill="#EF5350" shape={<RoundedBar type="offtrack" />} />
                    {/* Disable default gray cursor block; only show our custom tooltip */}
                    <Tooltip
                      content={<ModuleProgressTooltip />}
                      cursor={false}
                      allowEscapeViewBox={{ x: true, y: true }}
                      wrapperStyle={{
                        zIndex: 1000,
                        pointerEvents: "none"
                      }}
                      offset={20}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="text-center" style={{ minHeight: "50px" }}>
            <p className="text-sm" style={{ minHeight: "36px", fontWeight: 400 }}>
              % of students on track to pass their current module
            </p>
          </div>
          <div className="border-t border-gray-200 pt-3 flex-1" style={{ marginTop: "12px" }}>
            <div className="flex items-start gap-2 mb-4" style={{ minHeight: "40px" }}>
              <CircleHelp className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <p className="text-xs text-gray-600" style={{ fontWeight: 400 }}>
                On Track students are completing and mastering lessons at a pace that will allow them to move on to the next module after
                their next assessment.
              </p>
            </div>
          </div>
          <button
            data-slot="button"
            className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground    h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 w-full border-gray-200"
          >
            See More
          </button>
        </div>
        <div data-slot="card" className="bg-card text-card-foreground gap-6 rounded-xl p-6 flex flex-col border border-gray-300 h-full">
          <div className="mb-4 text-center">
            <h3 style={{ fontSize: "18px", fontWeight: 600 }}>Progress to Grade Level</h3>
            <p className="text-xs" style={{ fontWeight: 400, color: "rgb(107, 114, 128)", marginTop: "2px" }}>
              To date
            </p>
          </div>
          <div className="flex flex-col items-center" style={{ minHeight: "200px" }}>
            <div className="flex items-center justify-center" style={{ height: "180px", width: "100%" }}>
              <div className="w-40 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={gradeLevelData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      dataKey="value"
                      stroke="#fff"
                      strokeWidth={1}
                      startAngle={258}
                      endAngle={632}
                    >
                      {gradeLevelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} style={{ cursor: "pointer" }} className={`cell-${entry.type}`} />
                      ))}
                      <Label value="16/30" position="center" fill="#1f2937ff" style={{ fontSize: "32px", fontWeight: 700 }} />
                    </Pie>

                    <Tooltip
                      content={<GradeLevelTooltip />}
                      allowEscapeViewBox={{ x: true, y: true }}
                      wrapperStyle={{
                        zIndex: 1000,
                        pointerEvents: "none"
                      }}
                      offset={20}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="text-center" style={{ minHeight: "50px" }}>
            <p className="text-sm" style={{ minHeight: "36px", fontWeight: 400 }}>
              % of students on track to complete grade-level standards
            </p>
          </div>
          <div className="border-t border-gray-200 pt-3 flex-1" style={{ marginTop: "12px" }}>
            <div className="flex items-start gap-2 mb-4" style={{ minHeight: "40px" }}>
              <CircleHelp className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <p className="text-xs text-gray-600" style={{ fontWeight: 400 }}>
                On Track students are making progress and mastering lessons at the pace they need to meet the end-of-year goal for their
                grade.
              </p>
            </div>
          </div>
          <button
            data-slot="button"
            className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground    h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 w-full border-gray-200"
          >
            See More
          </button>
        </div>
      </div>
    </>
  );
}
