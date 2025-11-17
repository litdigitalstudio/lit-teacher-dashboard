import { ChevronDown, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { type FocusStudent, type RecommendationHow, type RecommendationNextTry, type RecommendationWhatToDo } from "../client";

interface Props {
  loading: boolean;
  routine_title: string;
  students_to_focus: FocusStudent[];
  what_to_do: RecommendationWhatToDo;
  next_try: RecommendationNextTry;
  how: RecommendationHow;
  look_and_listen_for: string[];
  release_to_students: string[];
  why_this_works: string;
}

export default function InsightErrRecommend(props: Props) {
  const [isAccordionOpen, setIsAccordionOpen] = useState(true);

  const toggleAccordion = () => {
    setIsAccordionOpen(!isAccordionOpen);
  };

  return (
    <div
      data-state={isAccordionOpen ? "open" : "closed"}
      data-orientation="vertical"
      data-slot="accordion-item"
      className="border-b last:border-b-0 border-none"
    >
      <div
        data-slot="card"
        className="text-card-foreground flex flex-col gap-6 rounded-xl border border-gray-300 bg-white border-l-4 shadow-md transition-all hover:shadow-lg"
        style={{ borderLeftColor: "rgb(0, 145, 218)" }}
      >
        <h3 data-orientation="vertical" data-state={isAccordionOpen ? "open" : "closed"} className="flex">
          <button
            type="button"
            aria-controls="insight-err-recommend-content"
            aria-expanded={isAccordionOpen}
            data-state={isAccordionOpen ? "open" : "closed"}
            data-orientation="vertical"
            id="insight-err-recommend-trigger"
            data-slot="accordion-trigger"
            className="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md text-left text-sm font-medium transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180 px-6 py-3 hover:no-underline group"
            data-radix-collection-item=""
            onClick={toggleAccordion}
          >
            <h3 className="text-black" style={{ fontSize: "20px", fontWeight: 700 }}>
              Recommended Action
            </h3>
            <ChevronDown
              className={`text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200 ${isAccordionOpen ? "rotate-180" : ""}`}
            />
          </button>
        </h3>
        <div
          data-state={isAccordionOpen ? "open" : "closed"}
          id="insight-err-recommend-content"
          hidden={!isAccordionOpen}
          role="region"
          aria-labelledby="insight-err-recommend-trigger"
          data-orientation="vertical"
          data-slot="accordion-content"
          className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
          style={
            {
              "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
              "--radix-accordion-content-width": "var(--radix-collapsible-content-width)"
            } as React.CSSProperties
          }
        >
          {isAccordionOpen && (
            <div className="px-6 pb-4 pt-2">
              <h2 className="mb-4 text-black" style={{ fontSize: "18px", fontWeight: 700 }}>
                {props.loading ? <div className="animate-pulse bg-gray-200 h-5 rounded-md w-64"></div> : props.routine_title}
              </h2>
              <h3 className="mb-3 mt-5 text-black" style={{ fontSize: "16px", fontWeight: 700 }}>
                Students to focus on
              </h3>
              <div className="flex flex-wrap gap-2 mb-5">
                {props.loading
                  ? // Skeleton loading for students
                    Array.from({ length: 3 }).map((_, index) => (
                      <div
                        key={`student-skeleton-${index}`}
                        className="justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 rounded-md flex items-center gap-1.5 h-auto px-2 py-1"
                      >
                        <div className="w-3 h-3 rounded-full flex-shrink-0 animate-pulse bg-gray-200"></div>
                        <div className="animate-pulse bg-gray-200 h-4 rounded-md w-16"></div>
                      </div>
                    ))
                  : props.students_to_focus.map((student) => (
                      <button
                        key={student.student_name}
                        data-slot="button"
                        className="justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([className*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:text-accent-foreground dark:hover:bg-accent/50 rounded-md has-[>svg]:px-2.5 flex items-center gap-1.5 h-auto px-2 py-1 hover:bg-gray-100"
                      >
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: student.student_color ? student.student_color : "#ccc" }}
                        ></div>
                        <span className="text-sm text-black">{student.student_name}</span>
                      </button>
                    ))}
                {!props.loading && (
                  <button
                    data-slot="button"
                    className="inline-flex items-center justify-center whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([className*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive text-primary underline-offset-4 rounded-md gap-1.5 has-[>svg]:px-2.5 h-auto px-0 py-0 text-sm hover:underline self-center"
                    style={{ color: "rgb(0, 145, 218)" }}
                  >
                    See All Students
                  </button>
                )}
              </div>
              <div className="mb-5">
                <h3 className="mb-3 mt-5 text-black" style={{ fontSize: "16px", fontWeight: 700 }}>
                  What to do
                </h3>
                <p className="text-sm mb-2 leading-relaxed text-black ml-4">{props.what_to_do.planned_routine}</p>
                <ul className="list-disc list-outside pl-2 text-sm mb-0 space-y-1 ml-6 text-black">
                  {props.what_to_do.listen_for.map((item, index) => (
                    <li key={index} className="leading-relaxed italic">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mb-5">
                <h3 className="mb-3 mt-5 text-black" style={{ fontSize: "16px", fontWeight: 700 }}>
                  Next Try: {props.next_try.title}: <span style={{ fontWeight: 400 }}>{props.next_try.subtitle}</span>
                </h3>
                <div className="ml-4">
                  <h4 className="mb-2 mt-4 text-black" style={{ fontSize: "14px", fontWeight: 600 }}>
                    How
                  </h4>
                  <ul className="list-disc list-outside pl-2 text-sm mb-2 space-y-1 ml-2 text-black">
                    {props.how.steps.map((step, index) => (
                      <li key={index} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ul>
                  <h4 className="mb-2 mt-4 text-black" style={{ fontSize: "14px", fontWeight: 600 }}>
                    Release to students
                  </h4>
                  <ul className="list-disc list-outside pl-2 text-sm mb-4 space-y-1 ml-2 text-black">
                    {props.loading
                      ? // Skeleton loading for release to students
                        Array.from({ length: 2 }).map((_, index) => (
                          <li key={`release-skeleton-${index}`} className="leading-relaxed">
                            <div className="animate-pulse bg-gray-200 h-4 rounded-md w-full max-w-md"></div>
                          </li>
                        ))
                      : props.release_to_students.map((step, index) => (
                          <li key={index} className="leading-relaxed">
                            {step}
                          </li>
                        ))}
                  </ul>
                  <h3 className="mb-3 mt-5 text-black" style={{ fontSize: "16px", fontWeight: 700 }}>
                    Why this works
                  </h3>
                  {props.loading ? (
                    <div className="space-y-2">
                      <div className="animate-pulse bg-gray-200 h-4 rounded-md w-full"></div>
                      <div className="animate-pulse bg-gray-200 h-4 rounded-md w-3/4"></div>
                    </div>
                  ) : (
                    <p className="text-sm mb-0 leading-relaxed text-black">{props.why_this_works}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  data-slot="button"
                  className="border-gray-200 inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([className*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5"
                  disabled={props.loading}
                >
                  Show Me Other Actions
                </button>
                <div className="flex items-center gap-2 ml-auto">
                  <button className="cursor-pointer hover:bg-gray-100 rounded p-1 transition-colors" disabled={props.loading}>
                    <ThumbsUp className="w-5 h-5 text-gray-400" aria-hidden="true" />
                  </button>
                  <button className="cursor-pointer hover:bg-gray-100 rounded p-1 transition-colors" disabled={props.loading}>
                    <ThumbsDown className="w-5 h-5 text-gray-400" aria-hidden="true" />
                  </button>
                  {props.loading ? (
                    <div className="animate-pulse bg-gray-200 h-3 rounded-md w-32"></div>
                  ) : (
                    <span className="text-xs text-black">I used this recommendation.</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
