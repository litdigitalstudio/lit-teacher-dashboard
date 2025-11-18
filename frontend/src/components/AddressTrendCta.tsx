import { Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AddressTrendCtaProps {
  trendErrId?: string;
  explainLoading?: boolean;
  explainError?: string | null;
  addressInstructions?: React.ReactNode;
}

export default function AddressTrendCta({
  explainLoading = false,
  explainError = null,
  addressInstructions = null,
  trendErrId
}: AddressTrendCtaProps) {
  const navigate = useNavigate();

  return (
    <div
      className="bg-white border-2 rounded-lg p-6 shadow-lg flex flex-col items-center w-full"
      style={{ borderColor: "rgb(0, 145, 218)" }}
    >
      <h3 className="mb-4" style={{ fontSize: "20px", fontWeight: "700" }}>
        Address This Trend
      </h3>
      {explainError ? (
        <p className="text-center mb-4 text-red-600" style={{ fontSize: "16px", lineHeight: "1.5" }}>
          {explainError}
        </p>
      ) : null}
      {explainLoading ? (
        <div className="w-full mb-4 animate-pulse">
          <div className="h-4 m-auto w-3/4 bg-gray-200 rounded"></div>
        </div>
      ) : (
        <p className="text-center mb-4" style={{ fontSize: "16px", lineHeight: "1.5" }}>
          {addressInstructions || <> </>}
        </p>
      )}
      <button
        data-slot="button"
        className="text-white inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-lg px-6 has-[>svg]:px-4 shadow-md hover:shadow-lg transition-all duration-200 hover:rounded-xl"
        style={{ backgroundColor: "rgb(0, 145, 218)" }}
        onClick={() => navigate(`/insights/${trendErrId || "E002"}`)}
      >
        <Sparkles className="w-4 h-4 mr-2" aria-hidden="true" />
        <span style={{ fontSize: "16px", fontWeight: "600", letterSpacing: "0.5px" }}>See How</span>
      </button>
    </div>
  );
}
