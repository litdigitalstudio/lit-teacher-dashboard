import { useState, type KeyboardEvent } from "react";
import { askPrompt } from "../client/sdk.gen";
import Markdown from "react-markdown";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [directAnswer, setDirectAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // <-- New state for errors

  const ask = async () => {
    if (!question.trim() || loading) return;

    // Reset state for new request
    setLoading(true);
    setError("");
    setDirectAnswer("");

    try {
      const res = await askPrompt({ body: { prompt: question.trim() } });
      const data = res.data || { result: "", prompt: "", error: null };

      if (data.error) {
        setError(data.error || "Failed to fetch response.");
        return;
      }

      setDirectAnswer(data.result || "");
    } catch (err: { message?: string } | unknown) {
      setError((err as { message?: string }).message || "Failed to fetch response.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      ask();
    }
  };

  return (
    <div className="flex flex-col">
      <header className="flex-shrink-0 p-5 bg-card border-b border-border">
        <h1 className="text-2xl font-bold text-primary">LLM Prompt Testing</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {loading && (
          <div className="flex justify-center">
            <div className="w-6 h-6 border-4 border-muted border-t-primary rounded-full animate-spin"></div>
          </div>
        )}
        {error && <div className="p-4 bg-destructive/10 border border-destructive text-destructive rounded-lg">{error}</div>}
        {!loading && !error && (
          <div className="space-y-8">
            {directAnswer && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-primary border-b border-border pb-2 mt-10">Agent:</h3>
                <div className="bg-card p-4 rounded-lg border border-border text-card-foreground">
                  <Markdown>{directAnswer}</Markdown>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex-shrink-0 p-3 px-5 bg-card border-t border-border">
        <div className="flex gap-3">
          <textarea
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            placeholder="Ask a question..."
            className="flex-1 p-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed resize-none"
          />
          <button
            onClick={ask}
            disabled={loading}
            className="w-24 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Asking..." : "Ask"}
          </button>
        </div>
      </div>
    </div>
  );
}
