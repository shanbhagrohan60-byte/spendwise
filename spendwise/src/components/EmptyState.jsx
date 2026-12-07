function EmptyState({ title, message }) {
  return (
    <div className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
      <h3 className="text-base font-semibold text-gray-800">{title}</h3>

      <p className="text-sm text-gray-500 mt-1">{message}</p>
    </div>
  );
}

export default EmptyState;
