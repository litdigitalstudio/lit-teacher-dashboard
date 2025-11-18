import { useState } from "react";
import AddressTrendCta from "./AddressTrendCta";

interface InsightsActionsProps {
  explainLoading?: boolean;
  explainError?: string | null;
  addressInstructions?: React.ReactNode;
}

export default function InsightsActions({ addressInstructions, explainLoading, explainError }: InsightsActionsProps) {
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

        {!explainLoading && explainError && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{explainError}</p>
          </div>
        )}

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
                <AddressTrendCta explainLoading={explainLoading} explainError={explainError} addressInstructions={addressInstructions} />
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
                <AddressTrendCta explainLoading={explainLoading} explainError={explainError} addressInstructions={addressInstructions} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
