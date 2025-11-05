import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AddIncome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-4 sm:px-6">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Add Income</h1>
            <p className="text-sm text-foreground/60">Track your earnings 💚</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="bg-white rounded-2xl border border-border p-12">
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Add Income
          </h2>
          <p className="text-foreground/60 mb-6">
            Tell us more about what you'd like to build here...
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-2 bg-primary text-white rounded-full hover:shadow-lg transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
