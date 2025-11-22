import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { db,auth} from "../firebaseConfig";
import { addDoc,collection } from "firebase/firestore";
import { se } from "date-fns/locale";
import { serverTimestamp } from "firebase/firestore";

const categories = [
  { id: "food", name: "Food", icon: "🍔" },
  { id: "travel", name: "Travel", icon: "✈️" },
  { id: "college", name: "College", icon: "🎓" },
  { id: "entertainment", name: "Entertainment", icon: "🎬" },
  { id: "utilities", name: "Utilities", icon: "💡" },
  { id: "shopping", name: "Shopping", icon: "🛍️" },
];

export default function AddExpense() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("food");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !date || !selectedCategory) {
      alert("Please fill in all required fields.");
      return;
    } 
    try {
      addDoc(collection(db, "expenses"), {
        uid: auth.currentUser?.uid,
        type: "expense",selectedCategory,
        amount: Number(amount),
        date,
        note,
        createdAt: serverTimestamp(),
      });
      setAmount("");
      setSelectedCategory("food");
      setDate("");
      setNote("");
      alert("Expense added successfully!");
    
    // Simple demo - just navigate back
      navigate("/dashboard");
  } catch (error) {
      console.error("Error adding expense: ", error);
      alert("Failed to add expense. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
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
            <h1 className="text-2xl font-bold text-foreground">Add Expense</h1>
            <p className="text-sm text-foreground/60">Track your spending 💚</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              💵 Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-2xl text-foreground/40">
                ₹
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                className="w-full pl-10 pr-4 py-3 border border-border rounded-2xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 text-xl"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              🏷️ Category
            </label>
            <div className="bg-white border border-border rounded-2xl p-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-4 rounded-lg transition-all text-center ${
                      selectedCategory === cat.id
                        ? "bg-primary text-white"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    <div className="text-2xl mb-1">{cat.icon}</div>
                    <div className="text-xs font-medium">{cat.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              📅 Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-2xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              📝 Note (Optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note about this expense..."
              rows={4}
              className="w-full px-4 py-3 border border-border rounded-2xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
          </div>

          {/* Submit Button with Rainbow Gradient */}
          <button
            type="submit"
            className="w-full py-4 text-white font-semibold rounded-full text-lg hover:shadow-lg transition-all duration-300"
            style={{
              background:
                "linear-gradient(90deg, #B620E0 0%, #E52E71 25%, #FF5757 50%, #1FD394 75%, #4D96FF 100%)",
            }}
          >
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
}
