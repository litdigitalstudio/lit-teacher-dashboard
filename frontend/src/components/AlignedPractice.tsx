import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function AlignedPractice() {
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
        className="text-card-foreground flex flex-col gap-6 rounded-xl border border-gray-300 bg-white border-l-4 transition-all hover:shadow-md hover:bg-pink-50/30"
        style={{ borderLeftColor: "rgb(255, 182, 217)" }}
      >
        <h3 data-orientation="vertical" data-state={isAccordionOpen ? "open" : "closed"} className="flex">
          <button
            type="button"
            aria-controls="aligned-practice-content"
            aria-expanded={isAccordionOpen}
            data-state={isAccordionOpen ? "open" : "closed"}
            data-orientation="vertical"
            id="aligned-practice-trigger"
            data-slot="accordion-trigger"
            className="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md text-left text-sm font-medium transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180 px-6 py-3 hover:no-underline group"
            data-radix-collection-item=""
            onClick={toggleAccordion}
          >
            <h3 className="text-black" style={{ fontSize: "20px", fontWeight: 700 }}>
              Aligned Practice in Bloom
            </h3>
            <ChevronDown
              className={`text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200 ${isAccordionOpen ? "rotate-180" : ""}`}
            />
          </button>
        </h3>
        <div
          data-state={isAccordionOpen ? "open" : "closed"}
          id="aligned-practice-content"
          hidden={!isAccordionOpen}
          role="region"
          aria-labelledby="aligned-practice-trigger"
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
              <div className="mb-3">
                <img
                  src="/aligned_practice_preview.png"
                  alt="Build It lesson interface"
                  className="w-3/5 mx-auto rounded-lg shadow-md border border-gray-200"
                />
                <p className="text-xs text-gray-600 text-center mt-2">Build It</p>
              </div>
              <p className="text-sm mb-2 leading-relaxed text-black">
                In <span style={{ fontWeight: 600 }}>Build It</span>, students build the words they've been learning to read. Students'
                keyboards will always include "tricky" choices like b and d to give students additional practice matching the correct letter
                shape with the correct phoneme.
              </p>
              <p className="text-sm leading-relaxed text-black">
                Between your intentional, targeted practice of confusable letters during visual and auditory drill and the practice students
                get daily discriminating between similar letters in Build It, students are getting the extra reps they need to discriminate
                between tricky letters and decode with confidence.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
