import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface Props {
  loading: boolean;
  bullets: string[];
}

export default function InsightErrHappening({ loading, bullets }: Props) {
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
            aria-controls="insight-err-happening-content"
            aria-expanded={isAccordionOpen}
            data-state={isAccordionOpen ? "open" : "closed"}
            data-orientation="vertical"
            id="insight-err-happening-trigger"
            data-slot="accordion-trigger"
            className="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md text-left text-sm font-medium transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180 px-6 py-3 hover:no-underline group"
            data-radix-collection-item=""
            onClick={toggleAccordion}
          >
            <h3 className="text-black" style={{ fontSize: "20px", fontWeight: 700 }}>
              Why is it happening?
            </h3>
            <ChevronDown
              className={`text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200 ${isAccordionOpen ? "rotate-180" : ""}`}
            />
          </button>
        </h3>
        <div
          data-state={isAccordionOpen ? "open" : "closed"}
          id="insight-err-happening-content"
          hidden={!isAccordionOpen}
          role="region"
          aria-labelledby="insight-err-happening-trigger"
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
              <ul className="list-disc list-outside pl-2 text-sm leading-relaxed text-black mb-3 space-y-1 ml-6">
                {loading
                  ? // Skeleton loading with 3 default bullets
                    Array.from({ length: 3 }).map((_, index) => (
                      <li key={`skeleton-${index}`}>
                        <div className="animate-pulse bg-gray-200 h-4 rounded-md w-full max-w-xs"></div>
                      </li>
                    ))
                  : bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}
              </ul>
              <button
                data-slot="button"
                className="border-gray-200 inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5"
                disabled={loading}
              >
                See More Causes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
