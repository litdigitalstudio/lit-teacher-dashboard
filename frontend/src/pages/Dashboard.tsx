import ThisWeekTrendingErr from "../components/ThisWeekTrendingErr";
import LastWeekTrendingError from "../components/LastWeekTrendingError";
import MetricsThatMatter from "../components/MetricsThatMatter";
import ShoutOuts from "../components/ShoutOuts";

export default function Dashboard() {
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

        <ThisWeekTrendingErr />
      </div>

      <div className="pb-16">
        <LastWeekTrendingError />
      </div>
    </div>
  );
}
