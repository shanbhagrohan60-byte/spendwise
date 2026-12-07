import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useExpenses } from "../context/ExpenseContext";
import StatCard from "../components/StatCard";
function AnalyticsPage() {
  const { expenses, totalSpent, budget } = useExpenses();
  const categoryData = useMemo(() => {
    const totalsMap = {};
    for (const e of expenses) {
      totalsMap[e.category] = (totalsMap[e.category] || 0) + e.amount;
    }
    return Object.entries(totalsMap).map(([name, total]) => ({ name, total }));
  }, [expenses]);
  const usedPercent = budget > 0 ? Math.round((totalSpent / budget) * 100) : 0;
  return (
    <div className="space-y-6">
      {" "}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {" "}
        <StatCard
          title="Total Spent"
          value={`₹${totalSpent}`}
          color="text-indigo-600"
        />{" "}
        <StatCard title="Budget Used" value={`${usedPercent}%`} />{" "}
      </div>{" "}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        {" "}
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {" "}
          Spending by Category{" "}
        </h2>{" "}
        <div className="w-full h-72">
          {" "}
          <ResponsiveContainer width="100%" height="100%">
            {" "}
            <BarChart data={categoryData}>
              {" "}
              <CartesianGrid strokeDasharray="3 3" /> <XAxis dataKey="name" />{" "}
              <YAxis /> <Tooltip />{" "}
              <Bar dataKey="total" fill="#4f46e5" radius={[6, 6, 0, 0]} />{" "}
            </BarChart>{" "}
          </ResponsiveContainer>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export default AnalyticsPage;
