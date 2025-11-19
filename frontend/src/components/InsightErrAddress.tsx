import { ChevronDown, ThumbsUp, ThumbsDown } from "lucide-react";
import { useState } from "react";
import { renderHeadingWithEmphasis } from "../utils";

interface Props {
  loading: boolean;
  class_impact: string;
  class_impact_emphasis: string;
  importance: string;
  closingRemark: string;
}

export default function InsightErrAddress({ loading, class_impact, class_impact_emphasis, importance, closingRemark }: Props) {
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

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
        className="text-card-foreground flex flex-col gap-6 rounded-xl border border-gray-300 bg-white border-l-4 transition-all hover:shadow-md"
        style={{ borderLeftColor: "rgb(179, 229, 252)" }}
      >
        <h3 data-orientation="vertical" data-state={isAccordionOpen ? "open" : "closed"} className="flex">
          <button
            type="button"
            aria-controls="insight-err-address-content"
            aria-expanded={isAccordionOpen}
            data-state={isAccordionOpen ? "open" : "closed"}
            data-orientation="vertical"
            id="insight-err-address-trigger"
            data-slot="accordion-trigger"
            className="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md text-left text-sm font-medium transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180 px-6 py-3 hover:no-underline group"
            data-radix-collection-item=""
            onClick={toggleAccordion}
          >
            <h3 className="text-black" style={{ fontSize: "20px", fontWeight: 700 }}>
              What does this mean for students?
            </h3>
            <ChevronDown
              className={`text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200 ${isAccordionOpen ? "rotate-180" : ""}`}
            />
          </button>
        </h3>
        <div
          data-state={isAccordionOpen ? "open" : "closed"}
          id="insight-err-address-content"
          hidden={!isAccordionOpen}
          role="region"
          aria-labelledby="insight-err-address-trigger"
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
            <div className="px-6 pb-4 pt-1">
              {loading ? (
                <div className="animate-pulse">
                  {/* Skeleton for importance paragraph */}
                  <div className="space-y-2 mb-4">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                  </div>
                  {/* Skeleton for class impact paragraph */}
                  <div className="space-y-2 mb-4">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                  </div>
                  {/* Skeleton for closing remark */}
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm mb-2 leading-relaxed text-black">{importance}</p>
                  <p className="text-sm mb-2 leading-relaxed text-black">
                    {renderHeadingWithEmphasis(class_impact, class_impact_emphasis)}{" "}
                    <button
                      data-slot="button"
                      className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive text-primary underline-offset-4 rounded-md gap-1.5 has-[>svg]:px-2.5 h-auto p-0 hover:underline"
                      style={{ color: "rgb(0, 145, 218)" }}
                    >
                      See Bloom's Math Here
                    </button>
                  </p>
                  <p className="text-sm mb-4 leading-relaxed text-black">{closingRemark}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 ml-auto">
                      <button className="cursor-pointer hover:bg-gray-100 rounded p-1 transition-colors">
                        <ThumbsUp className="w-5 h-5 text-gray-400" aria-hidden="true" />
                      </button>
                      <button className="cursor-pointer hover:bg-gray-100 rounded p-1 transition-colors">
                        <ThumbsDown className="w-5 h-5 text-gray-400" aria-hidden="true" />
                      </button>
                      <span className="text-xs text-black">This feels relevant to my students.</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
