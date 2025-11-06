import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Lightbulb } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const spendingData = [
  { name: "Food", value: 450, color: "#FF5757" },
  { name: "Travel", value: 200, color: "#B620E0" },
  { name: "College", value: 600, color: "#4D96FF" },
  { name: "Entertainment", value: 150, color: "#FFD166" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [clickedButton, setClickedButton] = useState<string | null>(null);

  const handleButtonClick = (buttonName: string, route: string) => {
    setClickedButton(buttonName);
    setTimeout(() => {
      setClickedButton(null);
      navigate(route);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-6 sm:px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Hey Jayam 👋</h1>
            <p className="text-foreground/60">
              Let's manage your budget today!
            </p>
          </div>
          <button
            onClick={() => navigate("/profile")}
            className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl hidden sm:flex hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            J
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Balance */}
          <div className="bg-gradient-to-br from-primary to-secondary text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 bg-white/30 rounded"></div>
              <p className="text-sm font-medium opacity-90">Total Balance</p>
            </div>
            <h2 className="text-4xl font-bold">$2,400</h2>
          </div>

          {/* Income */}
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 bg-accent rounded"></div>
              <p className="text-sm font-medium text-foreground/60">Income</p>
            </div>
            <h2 className="text-4xl font-bold text-foreground">$3,800</h2>
          </div>

          {/* Expenses */}
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 bg-destructive rounded"></div>
              <p className="text-sm font-medium text-foreground/60">Expenses</p>
            </div>
            <h2 className="text-4xl font-bold text-foreground">$1,400</h2>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Spending Categories */}
          <div className="lg:col-span-1 bg-white rounded-2xl p-6 shadow-sm border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Spending Categories
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={spendingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {spendingData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      {item.name}
                    </p>
                    <p className="text-xs text-foreground/60">${item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Actions Section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                {/* Add Expense */}
                <button
                  onClick={() =>
                    handleButtonClick("add-expense", "/add-expense")
                  }
                  className={`w-full py-3 bg-destructive text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    clickedButton === "add-expense" ? "animate-click-pulse" : ""
                  }`}
                >
                  <span>+</span> Add Expense
                </button>

                {/* Add Income */}
                <button
                  onClick={() => handleButtonClick("add-income", "/add-income")}
                  className={`w-full py-3 bg-accent text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    clickedButton === "add-income" ? "animate-click-pulse" : ""
                  }`}
                >
                  <span>+</span> Add Income
                </button>

                {/* View Report */}
                <button
                  onClick={() => handleButtonClick("view-report", "/report")}
                  className={`w-full py-3 bg-info text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    clickedButton === "view-report" ? "animate-click-pulse" : ""
                  }`}
                >
                  <span>���</span> View Report
                </button>

                {/* View Profile */}
                <button
                  onClick={() => handleButtonClick("profile", "/profile")}
                  className={`w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    clickedButton === "profile" ? "animate-click-pulse" : ""
                  }`}
                >
                  <span>👤</span> My Profile
                </button>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-warning/20 border border-warning/30 rounded-2xl p-6 flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-warning flex-shrink-0 mt-1" />
              <p className="text-foreground/70">
                You're doing great! You've saved 63% of your income this month.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
