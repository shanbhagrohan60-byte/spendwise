import { NavLink } from "react-router";
import { useExpenses } from "../context/ExpenseContext";
function Navbar() {
  const { remaining } = useExpenses();
  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-md text-sm font-medium ${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"}`;
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      {" "}
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        {" "}
        <span className="font-bold text-xl text-indigo-600">
          SpendWise
        </span>{" "}
        <nav className="flex items-center gap-2">
          {" "}
          <NavLink to="/" end className={linkClass}>
            {" "}
            Dashboard{" "}
          </NavLink>{" "}
          <NavLink to="/analytics" className={linkClass}>
            {" "}
            Analytics{" "}
          </NavLink>{" "}
          <span
            className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold ${remaining < 500 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}
          >
            {" "}
            Left: ₹{remaining}{" "}
          </span>{" "}
        </nav>{" "}
      </div>{" "}
    </header>
  );
}
export default Navbar;
