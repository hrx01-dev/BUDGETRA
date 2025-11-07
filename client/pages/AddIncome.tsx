import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

const incomeTypes = [
  { id: "part-time", name: "Part-time Job", icon: "⏰" },
  { id: "scholarship", name: "Scholarship", icon: "🎓" },
  { id: "freelance", name: "Freelance", icon: "🎨" },
  { id: "tutoring", name: "Tutoring", icon: "📚" },
  { id: "other", name: "Other", icon: "💰" },
];

export default function AddIncome() {
  const navigate = useNavigate();
  const [isMarried, setIsMarried] = useState(false);
  const [personalIncome, setPersonalIncome] = useState("");
  const [incomeType, setIncomeType] = useState("salary");
  const [incomeSource, setIncomeSource] = useState("");
  const [spouseIncome, setSpouseIncome] = useState("");
  const [spouseIncomeType, setSpouseIncomeType] = useState("salary");
  const [spouseSource, setSpouseSource] = useState("");
  const [frequency, setFrequency] = useState("monthly");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo - just navigate back
    navigate("/dashboard");
  };

  const totalIncome =
    parseFloat(personalIncome || 0) + parseFloat(spouseIncome || 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-4 sm:px-6">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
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

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Marital Status */}
          <div className="bg-white rounded-2xl border border-border p-6">
            <label className="flex items-center gap-4 cursor-pointer">
              <input
                type="checkbox"
                checked={isMarried}
                onChange={(e) => setIsMarried(e.target.checked)}
                className="w-5 h-5 rounded border-border accent-primary"
              />
              <span className="text-lg font-semibold text-foreground">
                I'm married/have a spouse
              </span>
            </label>
          </div>

          {/* Personal Income Section */}
          <div className="bg-white rounded-2xl border border-border p-6 space-y-6">
            <h2 className="text-xl font-semibold text-foreground">
              {isMarried ? "Your Income" : "Income"}
            </h2>

            {/* Personal Income Amount */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                💵 Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-2xl text-foreground/40">
                  $
                </span>
                <input
                  type="number"
                  value={personalIncome}
                  onChange={(e) => setPersonalIncome(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-2xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg"
                />
              </div>
            </div>

            {/* Income Type */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                🏷️ Income Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {incomeTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setIncomeType(type.id)}
                    className={`p-3 rounded-lg transition-all text-center ${
                      incomeType === type.id
                        ? "bg-primary text-white"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    <div className="text-xl mb-1">{type.icon}</div>
                    <div className="text-xs font-medium">{type.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Income Source */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                📝 Source (e.g., Company Name)
              </label>
              <input
                type="text"
                value={incomeSource}
                onChange={(e) => setIncomeSource(e.target.value)}
                placeholder="Where does this income come from?"
                className="w-full px-4 py-3 border border-border rounded-2xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Spouse Income Section */}
          {isMarried && (
            <div className="bg-white rounded-2xl border border-border p-6 space-y-6">
              <h2 className="text-xl font-semibold text-foreground">
                Spouse/Partner Income
              </h2>

              {/* Spouse Income Amount */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  💵 Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-2xl text-foreground/40">
                    $
                  </span>
                  <input
                    type="number"
                    value={spouseIncome}
                    onChange={(e) => setSpouseIncome(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-2xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg"
                  />
                </div>
              </div>

              {/* Spouse Income Type */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  🏷️ Income Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {incomeTypes.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSpouseIncomeType(type.id)}
                      className={`p-3 rounded-lg transition-all text-center ${
                        spouseIncomeType === type.id
                          ? "bg-primary text-white"
                          : "bg-muted text-foreground hover:bg-muted/80"
                      }`}
                    >
                      <div className="text-xl mb-1">{type.icon}</div>
                      <div className="text-xs font-medium">{type.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Spouse Income Source */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  📝 Source (e.g., Company Name)
                </label>
                <input
                  type="text"
                  value={spouseSource}
                  onChange={(e) => setSpouseSource(e.target.value)}
                  placeholder="Where does this income come from?"
                  className="w-full px-4 py-3 border border-border rounded-2xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>
          )}

          {/* Frequency */}
          <div className="bg-white rounded-2xl border border-border p-6">
            <label className="block text-sm font-semibold text-foreground mb-3">
              📅 Payment Frequency
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["monthly", "weekly", "annual"].map((freq) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setFrequency(freq)}
                  className={`py-2 rounded-lg transition-all text-center capitalize ${
                    frequency === freq
                      ? "bg-primary text-white"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          {(personalIncome || spouseIncome) && (
            <div className="bg-gradient-to-r from-accent to-green-400 text-white rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Total Income Summary</h3>
              <div className="space-y-1">
                {personalIncome && (
                  <p>
                    Your Income:{" "}
                    <span className="font-bold">${personalIncome}</span>
                  </p>
                )}
                {isMarried && spouseIncome && (
                  <p>
                    Spouse Income:{" "}
                    <span className="font-bold">${spouseIncome}</span>
                  </p>
                )}
                {totalIncome > 0 && (
                  <p className="text-lg pt-2 border-t border-white/30">
                    Total {frequency} Income:{" "}
                    <span className="font-bold">${totalIncome}</span>
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 text-white font-semibold rounded-full text-lg hover:shadow-lg transition-all duration-300"
            style={{
              background: "linear-gradient(90deg, #1FD394 0%, #1FBFA3 100%)",
            }}
          >
            Add Income
          </button>
        </form>
      </div>
    </div>
  );
}
