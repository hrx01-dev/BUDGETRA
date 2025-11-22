import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState,useEffect } from "react";
import {collection , onSnapshot, query, where} from "firebase/firestore";
import {auth,db} from "../firebaseConfig"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";






export default function Report() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState<any[]>([]);
  const [totalIncome,setTotalIncome]=useState(0);
  const [totalExpenses,setTotalExpenses]=useState(0);
  const [AvgDailySpend,setAvgDailySpend]=useState(0);
  const [savingsProgress,setSavingsProgress]=useState(0);
  const[monthlyData,setMonthlyData]=useState<any[]>([]);
  const [categoryData,setCategoryData]=useState<any[]>([]);
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;
    const q = query(
      collection(db, "expenses"),
      where("uid", "==", user.uid)
    );
    const unsubscribe = onSnapshot(q, (Snapshot) => {
      const data = Snapshot.docs.map((doc) => doc.data());
      setExpenses(data);
      // Process data for charts and stats here
    });
    return () => unsubscribe();
  }, []);
  useEffect(() => {
    if (expenses.length === 0) return;
    const now=new Date();
    const currentMonth=now.getMonth();
    const currentYear=now.getFullYear();
    const monthTx=expenses.filter((exp)=>{
      const date = exp.createdAt  ?.toDate? exp.createdAt.toDate(): new Date(exp.createdAt);
      return date.getMonth()===currentMonth && date.getFullYear()===currentYear;
    });
    let totalIncome=0;
    let totalExpenses=0;
    const categoryTotals: {[key:string]:number}= {};
    monthTx.forEach((exp)=>{
      const amt=Number(exp.amount);
      const cat=exp.selectedCategory;
      if(exp.type==="income"){
        totalIncome+=amt;
      }else if(exp.type==="expense"){
        totalExpenses+=amt;
        categoryTotals[cat]=(categoryTotals[cat]||0)+amt;
      }
    });
    setTotalIncome(totalIncome);
    setTotalExpenses(totalExpenses);
    const daysInMonth=new Date(currentYear,currentMonth+1,0).getDate();
    setAvgDailySpend(Math.round(totalExpenses/daysInMonth));
     
    const savingsAchieved=totalIncome - totalExpenses;
    const percent= totalIncome > 0 ? (savingsAchieved / totalIncome) * 100 : 0;
    setSavingsProgress(percent)
    const catData=Object.keys(categoryTotals).map((key,index)=>({
      name:key,
      value:categoryTotals[key],
      color: ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#845EC2"][index % 5],
      
      
    }));
    setCategoryData(catData);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    
    const monthlyTotals: Record<string, number> = {};
    expenses.forEach((exp) => {
      if (exp.type === "expense" && exp.createdAt?.toDate) {
        const date = exp.createdAt.toDate();
        const key =months[date.getMonth()] ;
        monthlyTotals[key] = (monthlyTotals[key] || 0) + Number(exp.amount);
      }
    });
    const monthData = months.map((m) => ({
      name: m,
      expenses: monthlyTotals[m] || 0,
    }));
    setMonthlyData(monthData);
  }, [expenses]);
  


  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Financial Report
            </h1>
            <p className="text-sm text-foreground/60">
              Your spending insights 📊
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Expenses */}
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">📉</span>
              <p className="text-sm font-medium text-foreground/60">
                Total Expenses
              </p>
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-1">₹{totalExpenses}</h2>
            <p className="text-xs text-foreground/60">This month</p>
          </div>

          {/* Avg Daily Spend */}
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">💰</span>
              <p className="text-sm font-medium text-foreground/60">
                Avg. Daily Spend
              </p>
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-1">₹{AvgDailySpend}</h2>
            <p className="text-xs text-foreground/60">Per day</p>
          </div>

          {/* Savings Progress */}
          <div className="bg-gradient-to-br from-accent to-green-400 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🎯</span>
              <p className="text-sm font-medium opacity-90">Savings Progress</p>
            </div>
            <h2 className="text-4xl font-bold mb-1">{savingsProgress.toFixed(2)}%</h2>
            <p className="text-sm opacity-80">₹{(totalIncome-totalExpenses)}/₹{totalIncome}</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Expenses Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Monthly Expenses
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={monthlyData}
                margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="neonGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#39FF14" />
                    <stop offset="100%" stopColor="#FF006E" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Bar
                  dataKey="expenses"
                  fill="url(#neonGradient)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category Breakdown Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Category Breakdown
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData} 
                  cx="50%"
                  cy="50%"
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${Math.round(percent * 100).toFixed(0)}%`
                  }
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
