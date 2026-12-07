const variants = {
  primary: "bg-indigo-600 hover:bg-indigo-700 text-white",
  danger: "bg-red-50 hover:bg-red-100 text-red-600",
  secondary: "bg-white hover:bg-gray-100 text-gray-700 border border-gray-300",
};
function Button({ children, variant = "primary", onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-3.5 py-2 rounded-lg text-sm font-medium cursor-pointer ${variants[variant]}`}
    >
      {" "}
      {children}{" "}
    </button>
  );
}
export default Button;
