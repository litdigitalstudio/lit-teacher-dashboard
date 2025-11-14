import { useState } from "react";
import { flushLlmCache, mockDataControllerIngestMockData } from "../client/sdk.gen";

export default function Utils() {
  const [flushLoading, setFlushLoading] = useState(false);
  const [ingestLoading, setIngestLoading] = useState(false);
  const [flushError, setFlushError] = useState("");
  const [ingestError, setIngestError] = useState("");
  const [flushSuccess, setFlushSuccess] = useState("");
  const [ingestSuccess, setIngestSuccess] = useState("");

  const handleFlushLlmCache = async () => {
    if (flushLoading) return;

    setFlushLoading(true);
    setFlushError("");
    setFlushSuccess("");

    try {
      await flushLlmCache();
      setFlushSuccess("LLM cache flushed successfully!");
    } catch (err: { message?: string } | unknown) {
      setFlushError((err as { message?: string }).message || "Failed to flush LLM cache.");
    } finally {
      setFlushLoading(false);
    }
  };

  const handleIngestMockData = async () => {
    if (ingestLoading) return;

    setIngestLoading(true);
    setIngestError("");
    setIngestSuccess("");

    try {
      await mockDataControllerIngestMockData();
      setIngestSuccess("Mock data ingested successfully!");
    } catch (err: { message?: string } | unknown) {
      setIngestError((err as { message?: string }).message || "Failed to ingest mock data.");
    } finally {
      setIngestLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 md:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-medium line-1.5 mb-1">Internal Utilities</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-500 transition-all duration-200 text-left">
          <h2 className="text-lg font-medium text-blue-600 mb-2">Flush LLM Cache</h2>
          <p className="text-sm text-gray-600 mb-3">Flushes the LLM cache contents so that new data can be fetched.</p>
          {flushError && <div className="bg-red-50 text-red-600 text-sm p-2 rounded mb-3">{flushError}</div>}
          {flushSuccess && <div className="bg-green-50 text-green-600 text-sm p-2 rounded mb-3">{flushSuccess}</div>}
          <button
            onClick={handleFlushLlmCache}
            disabled={flushLoading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {flushLoading ? "Flushing..." : "Flush"}
          </button>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-500 transition-all duration-200 text-left">
          <h2 className="text-lg font-medium text-blue-600 mb-2">Ingest Mock Dataset</h2>
          <p className="text-sm text-gray-600 mb-3">Ingests a mock dataset into the system for demo purposes.</p>
          {ingestError && <div className="bg-red-50 text-red-600 text-sm p-2 rounded mb-3">{ingestError}</div>}
          {ingestSuccess && <div className="bg-green-50 text-green-600 text-sm p-2 rounded mb-3">{ingestSuccess}</div>}
          <button
            onClick={handleIngestMockData}
            disabled={ingestLoading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {ingestLoading ? "Ingesting..." : "Ingest"}
          </button>
        </div>
      </div>
    </div>
  );
}
