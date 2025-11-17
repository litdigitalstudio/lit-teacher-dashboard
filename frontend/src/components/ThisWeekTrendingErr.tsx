import { Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function InsightsActions() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"highest-leverage" | "all">("highest-leverage");

  return (
    <div>
      <h3 className="mb-0" style={{ fontSize: "20px", fontWeight: "500" }}>
        This Week's Trending Errors
      </h3>
      <p className="text-sm text-gray-600 mb-4">Week of December 8, 2025</p>
      <div dir="ltr" data-orientation="horizontal" data-slot="tabs" className="flex flex-col gap-2 w-full">
        <div
          role="tablist"
          aria-orientation="horizontal"
          data-slot="tabs-list"
          className="bg-muted h-9 w-fit items-center justify-center rounded-xl p-[3px] flex mb-4"
          tabIndex={0}
          data-orientation="horizontal"
          style={{ outline: "none" }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "highest-leverage"}
            aria-controls="radix-:r0:-content-highest-leverage"
            data-state={activeTab === "highest-leverage" ? "active" : "inactive"}
            id="radix-:r0:-trigger-highest-leverage"
            data-slot="tabs-trigger"
            className={`focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring text-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${activeTab === "highest-leverage" ? "bg-[#B3E5FC]" : ""}`}
            tabIndex={-1}
            data-orientation="horizontal"
            data-radix-collection-item=""
            onClick={() => setActiveTab("highest-leverage")}
          >
            Highest-Leverage
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            aria-controls="radix-:r0:-content-all-trends"
            data-state={activeTab === "all" ? "active" : "inactive"}
            id="radix-:r0:-trigger-all-trends"
            data-slot="tabs-trigger"
            className={`focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring text-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${activeTab === "all" ? "bg-[#B3E5FC]" : ""}`}
            tabIndex={-1}
            data-orientation="horizontal"
            data-radix-collection-item=""
            onClick={() => setActiveTab("all")}
          >
            All
          </button>
        </div>
        {activeTab === "highest-leverage" && (
          <div
            data-state="active"
            data-orientation="horizontal"
            role="tabpanel"
            aria-labelledby="radix-:r0:-trigger-highest-leverage"
            id="radix-:r0:-content-highest-leverage"
            tabIndex={0}
            data-slot="tabs-content"
            className="flex-1 outline-none"
            style={{ animationDuration: "0s" }}
          >
            <div className="flex gap-6">
              <div className="flex-1">
                <div
                  data-slot="card"
                  className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl overflow-hidden border border-gray-300"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm">Trending Student Errors</th>
                          <th className="px-4 py-3 text-left text-sm">Module</th>
                          <th className="px-4 py-3 text-left text-sm">% of All Students</th>
                          <th className="px-4 py-3 text-left text-sm"># Students</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        <tr className="border-b border-gray-200" style={{ backgroundColor: "rgb(179, 229, 252)" }}>
                          <td className="px-4 py-3 text-sm" style={{ fontWeight: "600" }}>
                            Consonant Substitution
                          </td>
                          <td className="px-4 py-3 text-sm">Using Letter Sounds</td>
                          <td className="px-4 py-3 text-sm">50%</td>
                          <td className="px-4 py-3 text-sm">15</td>
                        </tr>
                        <tr className="hover:bg-gray-50 border-b border-gray-200">
                          <td className="px-4 py-3 text-sm">Short Vowel Confusion</td>
                          <td className="px-4 py-3 text-sm">Using Letter Sounds</td>
                          <td className="px-4 py-3 text-sm">47%</td>
                          <td className="px-4 py-3 text-sm">14</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ width: "320px" }}>
                <div
                  className="bg-white border-2 rounded-lg p-6 shadow-lg flex flex-col items-center w-full"
                  style={{ borderColor: "rgb(0, 145, 218)" }}
                >
                  <h3 className="mb-4" style={{ fontSize: "20px", fontWeight: "700" }}>
                    Address This Trend
                  </h3>
                  <p className="text-center mb-4" style={{ fontSize: "16px", lineHeight: "1.5" }}>
                    Practice <span style={{ fontWeight: "700" }}>contrasting confusable letters</span> during Visual and Auditory Drills to
                    strengthen letter recognition.
                  </p>
                  <button
                    data-slot="button"
                    className="text-white inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-lg px-6 has-[>svg]:px-4 shadow-md hover:shadow-lg transition-all duration-200 hover:rounded-xl"
                    style={{ backgroundColor: "rgb(0, 145, 218)" }}
                    onClick={() => navigate(`/insights/E002`)}
                  >
                    <Sparkles className="w-4 h-4 mr-2" aria-hidden="true" />
                    <span style={{ fontSize: "16px", fontWeight: "600", letterSpacing: "0.5px" }}>See How</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "all" && (
          <div
            data-state="active"
            data-orientation="horizontal"
            role="tabpanel"
            aria-labelledby="radix-:r1m:-trigger-all-trends"
            id="radix-:r1m:-content-all-trends"
            tabIndex={0}
            data-slot="tabs-content"
            className="flex-1 outline-none"
          >
            <div className="flex gap-6">
              <div className="flex-1">
                <div
                  data-slot="card"
                  className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl overflow-hidden border border-gray-300"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm">Trending Student Errors</th>
                          <th className="px-4 py-3 text-left text-sm">Module</th>
                          <th className="px-4 py-3 text-left text-sm">% of All Students</th>
                          <th className="px-4 py-3 text-left text-sm"># Students</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        <tr className="border-b border-gray-200" style={{ backgroundColor: "rgb(179, 229, 252)" }}>
                          <td className="px-4 py-3 text-sm" style={{ fontWeight: "600" }}>
                            Consonant Substitution
                          </td>
                          <td className="px-4 py-3 text-sm">Using Letter Sounds</td>
                          <td className="px-4 py-3 text-sm">50%</td>
                          <td className="px-4 py-3 text-sm">15</td>
                        </tr>
                        <tr className="hover:bg-gray-50 border-b border-gray-200">
                          <td className="px-4 py-3 text-sm">Short Vowel Confusion</td>
                          <td className="px-4 py-3 text-sm">Using Letter Sounds</td>
                          <td className="px-4 py-3 text-sm">47%</td>
                          <td className="px-4 py-3 text-sm">14</td>
                        </tr>
                        <tr className="hover:bg-gray-50 border-b border-gray-200">
                          <td className="px-4 py-3 text-sm">Short/Long Vowel Confusion</td>
                          <td className="px-4 py-3 text-sm">Vowel-Consonant-e</td>
                          <td className="px-4 py-3 text-sm">23%</td>
                          <td className="px-4 py-3 text-sm">7</td>
                        </tr>
                        <tr className="hover:bg-gray-50 border-b border-gray-200">
                          <td className="px-4 py-3 text-sm">Outer Consonant Deletion, Final Blend</td>
                          <td className="px-4 py-3 text-sm">Blends &amp; Digraphs</td>
                          <td className="px-4 py-3 text-sm">17%</td>
                          <td className="px-4 py-3 text-sm">5</td>
                        </tr>
                        <tr className="hover:bg-gray-50 border-b border-gray-200">
                          <td className="px-4 py-3 text-sm">Inner Consonant Deletion, Initial Blend</td>
                          <td className="px-4 py-3 text-sm">Blends &amp; Digraphs</td>
                          <td className="px-4 py-3 text-sm">10%</td>
                          <td className="px-4 py-3 text-sm">3</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ width: "320px" }}>
                <div
                  className="bg-white border-2 rounded-lg p-6 shadow-lg flex flex-col items-center w-full"
                  style={{ borderColor: "rgb(0, 145, 218)" }}
                >
                  <h3 className="mb-4" style={{ fontSize: "20px", fontWeight: "700" }}>
                    Address This Trend
                  </h3>
                  <p className="text-center mb-4" style={{ fontSize: "16px", lineHeight: "1.5" }}>
                    Practice <span style={{ fontWeight: "700" }}>contrasting confusable letters</span> during Visual and Auditory Drills to
                    strengthen letter recognition.
                  </p>
                  <button
                    data-slot="button"
                    className="text-white inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-lg px-6 has-[>svg]:px-4 shadow-md hover:shadow-lg transition-all duration-200 hover:rounded-xl"
                    style={{ backgroundColor: "rgb(0, 145, 218)" }}
                    onClick={() => navigate(`/insights/E002`)}
                  >
                    <Sparkles className="w-4 h-4 mr-2" aria-hidden="true" />
                    <span style={{ fontSize: "16px", fontWeight: "600", letterSpacing: "0.5px" }}>See How</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
