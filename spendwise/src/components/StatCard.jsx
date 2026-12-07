function StatCard({
  title,
  value,
  color = "text-gray-900"
}) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
      <p className="text-xs font-medium text-gray-500 uppercase">
        {title}
      </p>

      <p className={`text-2xl font-bold mt-1 ${color}`}>
        {value}
      </p>
    </div>
  );
}

export default StatCard;