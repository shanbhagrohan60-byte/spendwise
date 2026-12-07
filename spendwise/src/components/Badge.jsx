const colors = {
  Food: "bg-amber-100 text-amber-800",
  Travel: "bg-sky-100 text-sky-800",
  Books: "bg-purple-100 text-purple-800",
  Other: "bg-gray-100 text-gray-700",
};

function Badge({ label }) {
  const style = colors[label] || colors.Other;

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${style}`}>
      {label}
    </span>
  );
}

export default Badge;
