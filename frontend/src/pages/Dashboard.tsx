import ThisWeekTrendingErr from "../components/ThisWeekTrendingErr";
import LastWeekTrendingError from "../components/LastWeekTrendingError";
import MetricsThatMatter from "../components/MetricsThatMatter";
import ShoutOuts from "../components/ShoutOuts";
import { useEffect, useState } from "react";
import { getExplain, type ExplainResponse } from "../client";
import { renderHeadingWithEmphasis } from "../utils";

export default function Dashboard() {
  const [results, setResults] = useState<ExplainResponse | null>(null);
  const [explainLoading, setExplainLoading] = useState(true);
  const [explainError, setExplainError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch explain data
    async function fetchExplain() {
      setExplainLoading(true);
      setExplainError(null);
      try {
        const response = await getExplain({ path: { class_id: "CVC_DEMO_001", error_type_id: "E002" } });
        if (response && response.data) {
          setResults(response.data as ExplainResponse);
        } else {
          setExplainError("No insights data available.");
        }
      } catch (error) {
        setExplainError(`Failed to fetch insights: ${error instanceof Error ? error.message : "Unknown error"}`);
      } finally {
        setExplainLoading(false);
      }
    }

    // Fire any calls in parallel
    fetchExplain();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 pt-24">
      <div className="mb-16">
        <div className="mb-1">
          <p className="text-sm text-gray-600 mb-2">Wednesday, December 10, 2025</p>
          <h1 className="mb-6" style={{ fontSize: "24px", fontWeight: 600, lineHeight: 1.2 }}>
            Welcome back to Bloom, Ramy!
          </h1>
        </div>
        <p className="text-sm" style={{ fontSize: "16px", marginTop: "8px" }}>
          Here is what your readers have accomplished.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-16 items-start">
        <div className="lg:col-span-2">
          <h2 className="mb-3" style={{ fontSize: "28px", fontWeight: 700 }}>
            Metrics That Matter
          </h2>
          <MetricsThatMatter />
        </div>

        <div className="flex flex-col" style={{ display: "flex", flexDirection: "column" }}>
          <h2 className="mb-3" style={{ fontSize: "28px", fontWeight: 700 }}>
            Shout Outs
          </h2>
          <ShoutOuts />
        </div>
      </div>

      <div className="border-t border-gray-300 my-12 mb-16"></div>

      <div className="mb-16">
        <h2 className="mb-3" style={{ fontSize: "28px", fontWeight: "700" }}>
          Insights and Action
        </h2>

        <ThisWeekTrendingErr
          explainLoading={explainLoading}
          explainError={explainError}
          addressInstructions={renderHeadingWithEmphasis(
            results?.explanation?.heading?.text || "",
            results?.explanation?.heading?.emphasis || ""
          )}
        />
      </div>

      <div className="pb-16">
        <LastWeekTrendingError />
      </div>
    </div>
  );
}
