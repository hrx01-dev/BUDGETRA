import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, Lightbulb } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import {query,where,collection,onSnapshot,doc,DocumentData,QuerySnapshot} from "firebase/firestore";
import {db} from "../firebaseConfig";
import {auth} from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { snapshot } from "node:test";
import { set } from "date-fns";
import { signOut } from "firebase/auth";
export default function Dashboard() {
const [Balance, setBalance] = useState(0);
const [Income, setIncome] = useState(0);
const [Expenses, setExpenses] = useState(0);
const [username, setUsername] = useState<string | null>(null);
const [savingspercentage, setSavingsPercentage] = useState(0);
const [selectedCategory, setSelectedCategory] = useState<string>("All");
const navigate = useNavigate();
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (!user) {
      
      setUsername(null);
      navigate("/login");
      return;
    }
    const userDocRef = doc(db, "users", user.uid);
    const unsubFirestore = onSnapshot(userDocRef, (snap) => {
      if (snap.exists()) {
        setUsername(snap.data().username);
      }
    });
    return () => unsubFirestore();
  });

  
  return () => unsubscribe();
}, []);
  
useEffect(() => {
  if (!auth.currentUser) return;
  const q=query(collection(db, "expenses"),where("uid","==",auth.currentUser?.uid));
  const unsubscribe = onSnapshot(q,(snapshot)=>{
    
    
    let totalincome = 0;
    let totalexpenses = 0;
    snapshot.forEach((doc)=>{
      const data = doc.data();
        if(data.type === "income"){
        totalincome += Number(data.amount);
      } else if(data.type === "expense"){
        totalexpenses += Number(data.amount);
      }
    });
    
    setIncome(totalincome);
    setExpenses(totalexpenses);
    setBalance(totalincome - totalexpenses);
    if (totalincome > 0) {
      const savings = ((totalincome - totalexpenses) / totalincome) * 100;
      setSavingsPercentage(Math.round(savings));
    } else {
      setSavingsPercentage(0);
    }
  });
  return () => unsubscribe();;
}, []);


const COLORS = ["#4F46E5", "#10B981", "#EF4444", "#F59E0B", "#3B82F6", "#8B5CF6"];



  const [chartdata, setChartData] = useState([
    { name: "Food", value: 0 },
    { name: "Travel", value: 0 },
    { name: "College", value: 0 },
    { name: "Entertainment", value: 0 },
    { name: "Utilities", value: 0 },
    { name: "Shopping", value: 0 },
      ]);
useEffect(() => {
  if (!auth.currentUser) return;
  const q=query(collection(db, "expenses"),where("uid","==",auth.currentUser?.uid));
   const categoryTotals: Record < string,number>  = {
    food: 0,
    travel: 0,
    college: 0,
    entertainment: 0,
    utilities: 0,
    shopping: 0,
  };
   const unsubscribe = onSnapshot(q,(snapshot)=>{
   snapshot.forEach((doc)=>{
      const data = doc.data();
      const category = data.selectedCategory?.toLowerCase() || "Other";
      const amount = Number(data.amount) || 0;
      if (categoryTotals[category] !== undefined ) {
        categoryTotals[category] += amount;
      } else {
        categoryTotals["Other"] += amount;
      }
    });
    setChartData([
      { name: "Food", value: categoryTotals.food },
      { name: "Travel", value: categoryTotals.travel },
      { name: "College", value: categoryTotals.college },
      { name: "Entertainment", value: categoryTotals.entertainment },
      { name: "Utilities", value: categoryTotals.utilities },
      { name: "Shopping", value: categoryTotals.shopping },
    ]);
  
})
    return () => unsubscribe();}, []);
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };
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
            <h1 className="text-3xl font-bold text-foreground">Hey, {username || "Guest"} 👋</h1>
            <p className="text-foreground/60">
              Let's manage your budget today!
            </p>
          </div>
          <button
            onClick={() => navigate("/profile")}
            className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl hidden sm:flex hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            {(username && username.length > 0) ? username.charAt(0).toUpperCase() : "G"}
          </button>
          <button
            onClick={handleSignOut}
            className="ml-4 text-sm text-destructive font-medium 
                    transition-colors duration-300 hover:scale-110 hover:text-red-600
                    active:scale-95 hover:opacity-80"
          >
            Sign Out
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
            <h2 className="text-4xl font-bold">₹{Balance}</h2>
          </div>

          {/* Income */}
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 bg-accent rounded"></div>
              <p className="text-sm font-medium text-foreground/60">Income</p>
            </div>
            <h2 className="text-4xl font-bold text-foreground">₹{Income}</h2>
          </div>

          {/* Expenses */}
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 bg-destructive rounded"></div>
              <p className="text-sm font-medium text-foreground/60">Expenses</p>
            </div>
            <h2 className="text-4xl font-bold text-foreground">₹{Expenses}</h2>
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
                  data={chartdata}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {chartdata.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {chartdata.map((item,index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      {item.name}
                    </p>
                    <p className="text-xs text-foreground/60">₹{item.value}</p>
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
                You're doing great! You've saved {savingspercentage} % of your income this month.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
