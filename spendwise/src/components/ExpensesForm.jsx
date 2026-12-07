
import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import Button from "./Button";

function ExpenseForm() {

  const { addExpense } = useExpenses();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanTitle = title.trim();
    const numAmount = Number(amount);

    // Validate title
    if (cleanTitle.length < 2) {
      setError("Enter a valid expense title");
      return;
    }

    // Validate amount
    if (!numAmount || numAmount <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    // Add expense
    addExpense({
      title: cleanTitle,
      amount: numAmount,
      category,
      date: new Date().toISOString().slice(0, 10)
    });

    // Reset form
    setTitle("");
    setAmount("");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-3"
    >

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">

        {/* Expense Title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Expense title (e.g. Lunch)"
          className="sm:col-span-2 px-3 py-2 border border-gray-300 rounded-lg text-sm"
        />

        {/* Expense Amount */}
        <input
          type="number"
          min="0"
          step="any"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount (₹)"
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
        />

        {/* Expense Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Books">Books</option>
          <option value="Other">Other</option>
        </select>

      </div>

      <div className="flex items-center justify-between">

        {/* Error Message */}
        {error ? (
          <p className="text-red-600 text-sm">
            {error}
          </p>
        ) : (
          <span />
        )}

        {/* Submit Button */}
        <Button type="submit">
          + Add Expense
        </Button>

      </div>

    </form>
  );
}

export default ExpenseForm;
