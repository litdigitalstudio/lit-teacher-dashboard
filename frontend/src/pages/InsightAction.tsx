import { ArrowLeft, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import AlignedPractice from "../components/AlignedPractice";
import InsightErrExplain from "../components/InsightErrExplain";
import InsightErrAddress from "../components/InsightErrAddress";
import InsightErrHappening from "../components/InsightErrHappening";
import InsightErrRecommend from "../components/InsightErrRecommend";
import { getExplain, getRecommend, type ExplainResponse, type RecommendResponse } from "../client";
import { useEffect, useState } from "react";

export default function InsightAction() {
  const [results, setResults] = useState<ExplainResponse | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendResponse | null>(null);
  const [explainLoading, setExplainLoading] = useState(true);
  const [recommendLoading, setRecommendLoading] = useState(true);
  const [explainError, setExplainError] = useState<string | null>(null);
  const [recommendError, setRecommendError] = useState<string | null>(null);

  // Function to render heading with emphasis
  const renderHeadingWithEmphasis = (text: string, emphasis: string) => {
    if (!text || !emphasis) {
      return text;
    }

    // Trim the emphasis phrase
    const emphasisPhrase = emphasis.trim();

    if (emphasisPhrase.length === 0) {
      return text;
    }

    // Escape special regex characters in the emphasis phrase
    const escapedPhrase = emphasisPhrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    // Create a regex pattern that matches the exact phrase (case insensitive)
    const pattern = new RegExp(`(${escapedPhrase})`, "gi");

    // Split the text by the pattern while keeping the matched phrase
    const parts = text.split(pattern);

    return (
      <>
        {parts.map((part, index) => {
          // Check if this part matches the emphasis phrase (case insensitive)
          const shouldEmphasize = part.toLowerCase() === emphasisPhrase.toLowerCase();

          return shouldEmphasize ? <strong key={index}>{part}</strong> : part;
        })}
      </>
    );
  };

  const navigate = useNavigate();

  const handleBack = () => {
    navigate(`/`);
  };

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

    // Fetch recommend data
    async function fetchRecommend() {
      setRecommendLoading(true);
      setRecommendError(null);
      try {
        const response = await getRecommend({ path: { class_id: "CVC_DEMO_001", error_type_id: "E002" } });
        if (response && response.data) {
          setRecommendations(response.data);
        } else {
          setRecommendError("No recommendations data available.");
        }
      } catch (error) {
        setRecommendError(`Failed to fetch recommendations: ${error instanceof Error ? error.message : "Unknown error"}`);
      } finally {
        setRecommendLoading(false);
      }
    }

    // Fire both calls in parallel
    fetchExplain();
    fetchRecommend();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-8 py-6 pt-24">
      <button
        onClick={handleBack}
        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all outline-none hover:bg-gray-200 h-9 px-4 py-2 mb-6 -ml-2"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </button>

      <div
        className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl p-6 shadow-lg border border-gray-300 border-t-4 relative overflow-hidden"
        style={{ borderTopColor: "rgb(0, 145, 218)" }}
      >
        <div className="mb-2 pb-2 border-b" style={{ borderColor: "rgb(179, 229, 252)" }}>
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border"
            style={{ backgroundColor: "rgb(225, 245, 254)", borderColor: "rgb(129, 212, 250)" }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: "rgb(0, 145, 218)" }} />
            <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.05em", color: "rgb(0, 120, 184)" }}>ACTION</span>
          </div>
        </div>

        {explainError ? (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{explainError}</p>
          </div>
        ) : explainLoading ? (
          <div className="mb-4 animate-pulse">
            <div className="h-10 w-3/4 bg-gray-200 rounded"></div>
          </div>
        ) : (
          <h1 className="mb-4 text-black relative" style={{ fontSize: "32px", fontWeight: 500, lineHeight: 1.3 }}>
            {renderHeadingWithEmphasis(results?.explanation?.heading?.text || "", results?.explanation?.heading?.emphasis || "")}
          </h1>
        )}

        <div className="mb-4">
          <div data-slot="accordion" className="space-y-2" data-orientation="vertical">
            <InsightErrExplain
              loading={explainLoading}
              title={results?.explanation?.what?.title || ""}
              body={results?.explanation?.what?.body || ""}
            />

            <InsightErrAddress
              loading={explainLoading}
              class_impact={results?.explanation?.why_to_address?.class_impact || ""}
              importance={results?.explanation?.why_to_address?.importance || ""}
              closingRemark={results?.explanation?.why_to_address?.closing || ""}
            />

            <InsightErrHappening loading={explainLoading} bullets={results?.explanation?.why_is_it_happening?.bullets || []} />
          </div>
        </div>

        <div data-slot="accordion" className="space-y-2 relative" data-orientation="vertical">
          {recommendError ? (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700">{recommendError}</p>
            </div>
          ) : (
            <>
              <InsightErrRecommend
                loading={recommendLoading}
                routine_title={recommendations?.routine_title || ""}
                students_to_focus={recommendations?.students_to_focus || []}
                what_to_do={recommendations?.what_to_do || { planned_routine: "", listen_for: [] }}
                next_try={recommendations?.next_try || { title: "", subtitle: "" }}
                how={recommendations?.how || { steps: [] }}
                look_and_listen_for={recommendations?.look_and_listen_for || []}
                release_to_students={recommendations?.release_to_students || []}
                why_this_works={recommendations?.why_this_works || ""}
              />

              <AlignedPractice />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
