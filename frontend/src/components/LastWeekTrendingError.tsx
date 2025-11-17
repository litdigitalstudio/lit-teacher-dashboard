import { ThumbsUp, ThumbsDown } from "lucide-react";

export default function LastWeekTrendingError() {
  return (
    <div>
      <div className="mb-3">
        <h3 className="mb-0" style={{ fontSize: "20px", fontWeight: 500 }}>
          Last Week's Trending Error
        </h3>
        <p className="text-sm text-gray-600">Week of December 1, 2025</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div data-slot="card" className="bg-card text-card-foreground gap-6 rounded-xl p-6 flex flex-col border border-gray-300">
          <div className="flex-1 flex items-center mb-4">
            <p className="text-left" style={{ fontSize: "16px", lineHeight: 1.6 }}>
              <span style={{ fontWeight: 700, fontSize: "18px", color: "rgb(2, 132, 199)" }}>Trending Error</span>
              <br />
              <span style={{ fontWeight: 700 }}>Initial Consonant Deletion</span>: /k/, /t/, /p/
              <br />
              <span style={{ color: "rgb(107, 114, 128)" }}>8 students, 26% of your class</span>
              <br />
              <br />
              <span style={{ fontWeight: 700, fontSize: "18px", color: "rgb(2, 132, 199)" }}>Recommended Action</span>
              <br />
              Model <span style={{ fontWeight: 700 }}>sound-by-sound blending</span> in your UFLI Phonemic Awareness Routine
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="cursor-pointer hover:bg-gray-100 rounded p-1 transition-colors">
              <ThumbsUp className="w-5 h-5 text-gray-400" aria-hidden="true" />
            </button>
            <button className="cursor-pointer hover:bg-gray-100 rounded p-1 transition-colors">
              <ThumbsDown className="w-5 h-5 text-gray-400" aria-hidden="true" />
            </button>
            <span className="text-xs text-black">I used this recommendation.</span>
          </div>
        </div>
        <div data-slot="card" className="bg-card text-card-foreground gap-6 rounded-xl p-6 flex flex-col border border-gray-300">
          <p className="mb-3" style={{ fontSize: "16px" }}>
            <span style={{ fontWeight: 700 }}>4 students (13%)</span> showed growth in this skill last week!
          </p>
          <div className="grid grid-cols-3 gap-x-4 gap-y-2 mb-4 flex-1">
            <button
              data-slot="button"
              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive hover:text-accent-foreground  rounded-md has-[>svg]:px-2.5 flex items-center gap-1 justify-start h-auto p-1 hover:bg-gray-100"
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: "rgb(230, 126, 34)" }}></div>
              <span className="text-sm">Darius</span>
            </button>
            <button
              data-slot="button"
              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive hover:text-accent-foreground  rounded-md has-[>svg]:px-2.5 flex items-center gap-1 justify-start h-auto p-1 hover:bg-gray-100"
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: "rgb(0, 150, 136)" }}></div>
              <span className="text-sm">Marcus</span>
            </button>
            <button
              data-slot="button"
              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive hover:text-accent-foreground  rounded-md has-[>svg]:px-2.5 flex items-center gap-1 justify-start h-auto p-1 hover:bg-gray-100"
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: "rgb(94, 53, 177)" }}></div>
              <span className="text-sm">Xavier</span>
            </button>
            <button
              data-slot="button"
              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive hover:text-accent-foreground  rounded-md has-[>svg]:px-2.5 flex items-center gap-1 justify-start h-auto p-1 hover:bg-gray-100"
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: "rgb(240, 98, 146)" }}></div>
              <span className="text-sm">Zara</span>
            </button>
          </div>
          <button
            data-slot="button"
            className="inline-flex border-gray-200 items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground    h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5"
          >
            Learn More
          </button>
        </div>
        <div data-slot="card" className="bg-card text-card-foreground gap-6 rounded-xl p-6 flex flex-col border border-gray-300">
          <p className="mb-3" style={{ fontSize: "16px" }}>
            <span style={{ fontWeight: 700 }}>4 students (13%)</span> are still working on /k/, /t/, and /p/ initial consonant deletion:
          </p>
          <div className="grid grid-cols-3 gap-x-4 gap-y-2 mb-4 flex-1">
            <button
              data-slot="button"
              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive hover:text-accent-foreground  rounded-md has-[>svg]:px-2.5 flex items-center gap-1 justify-start h-auto p-1 hover:bg-gray-100"
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: "rgb(155, 89, 182)" }}></div>
              <span className="text-sm">Elena</span>
            </button>
            <button
              data-slot="button"
              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive hover:text-accent-foreground  rounded-md has-[>svg]:px-2.5 flex items-center gap-1 justify-start h-auto p-1 hover:bg-gray-100"
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: "rgb(255, 138, 101)" }}></div>
              <span className="text-sm">Imani</span>
            </button>
            <button
              data-slot="button"
              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive hover:text-accent-foreground  rounded-md has-[>svg]:px-2.5 flex items-center gap-1 justify-start h-auto p-1 hover:bg-gray-100"
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: "rgb(255, 87, 34)" }}></div>
              <span className="text-sm">Malik</span>
            </button>
            <button
              data-slot="button"
              className="whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive hover:text-accent-foreground  rounded-md has-[>svg]:px-2.5 flex items-center gap-1 justify-start h-auto p-1 hover:bg-gray-100"
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: "rgb(121, 134, 203)" }}></div>
              <span className="text-sm">Maya</span>
            </button>
          </div>
          <button
            data-slot="button"
            className="inline-flex items-center border-gray-200 justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground    h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
