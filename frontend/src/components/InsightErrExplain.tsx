import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface Props {
  loading: boolean;
  title: string;
  body: string;
}

export default function InsightErrExplain({ title, body, loading }: Props) {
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
        className="text-card-foreground flex flex-col gap-6 rounded-xl border border-gray-300 bg-white border-l-4 transition-all hover:shadow-md"
        style={{ borderLeftColor: "rgb(179, 229, 252)" }}
      >
        <h3 data-orientation="vertical" data-state={isAccordionOpen ? "open" : "closed"} className="flex">
          <button
            type="button"
            aria-controls="insight-err-explain-content"
            aria-expanded={isAccordionOpen}
            data-state={isAccordionOpen ? "open" : "closed"}
            data-orientation="vertical"
            id="insight-err-explain-trigger"
            data-slot="accordion-trigger"
            className="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md text-left text-sm font-medium transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180 px-6 py-3 hover:no-underline group"
            data-radix-collection-item=""
            onClick={toggleAccordion}
          >
            <h3 className="text-black" style={{ fontSize: "20px", fontWeight: 700 }}>
              What is the error?
            </h3>
            <ChevronDown
              className={`text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200 ${isAccordionOpen ? "rotate-180" : ""}`}
            />
          </button>
        </h3>
        <div
          data-state={isAccordionOpen ? "open" : "closed"}
          id="insight-err-explain-content"
          hidden={!isAccordionOpen}
          role="region"
          aria-labelledby="insight-err-explain-trigger"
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
                  {/* Skeleton for title */}
                  <div className="mb-2 h-6 w-3/4 bg-gray-200 rounded"></div>
                  {/* Skeleton for body content */}
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="mb-2 text-black" style={{ fontSize: "18px", fontWeight: 700 }}>
                    {title}
                  </h2>
                  <p className="text-sm leading-relaxed text-black">{body}</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
