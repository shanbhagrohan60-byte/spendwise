import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import StatCard from "../components/StatCard";
import Badge from "../components/Badge";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import ExpenseForm from "../components/ExpensesForm";
const categories = ["All", "Food", "Travel", "Books", "Other"];
function DashboardPage() {
  const { expenses, budget, totalSpent, remaining, deleteExpense } =
    useExpenses();
  const [filter, setFilter] = useState("All");
  const visibleExpenses =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);
  return (
    <div className="space-y-6">
      {" "}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {" "}
        <StatCard title="Monthly Budget" value={`₹${budget}`} />{" "}
        <StatCard
          title="Total Spent"
          value={`₹${totalSpent}`}
          color="text-indigo-600"
        />{" "}
        <StatCard
          title="Remaining"
          value={`₹${remaining}`}
          color={remaining < 500 ? "text-red-600" : "text-emerald-600"}
        />{" "}
        <StatCard title="Total Entries" value={expenses.length} />{" "}
      </div>{" "}
      <ExpenseForm />{" "}
      <div className="flex flex-wrap gap-2">
        {" "}
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1 rounded-full text-sm cursor-pointer ${filter === cat ? "bg-indigo-600 text-white" : "bg-white text-gray-700 border border-gray-300"}`}
          >
            {" "}
            {cat}{" "}
          </button>
        ))}{" "}
      </div>{" "}
      {visibleExpenses.length === 0 ? (
        <EmptyState
          title="No expenses here"
          message="Add a new expense above or switch category filter."
        />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {" "}
          {visibleExpenses.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-wrap items-center justify-between gap-3"
            >
              {" "}
              <div>
                {" "}
                <p className="font-medium text-gray-900">{item.title}</p>{" "}
                <p className="text-xs text-gray-500">{item.date}</p>{" "}
              </div>{" "}
              <div className="flex items-center gap-3">
                {" "}
                <Badge label={item.category} />{" "}
                <span className="font-semibold text-gray-900 w-16 text-right">
                  {" "}
                  ₹{item.amount}{" "}
                </span>{" "}
                <Button variant="danger" onClick={() => deleteExpense(item.id)}>
                  {" "}
                  Delete{" "}
                </Button>{" "}
              </div>{" "}
            </div>
          ))}{" "}
        </div>
      )}{" "}
    </div>
  );
}
export default DashboardPage;
