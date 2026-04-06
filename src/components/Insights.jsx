const Insights = ({ transactions }) => {
  const expenses = transactions.filter(t => t.type === "expense");

  const categoryTotals = {};
  expenses.forEach(t => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  const highest = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="bg-white p-4 rounded-2xl shadow mt-4">
      <h2 className="font-semibold">Insights</h2>
      {highest && (
        <p className="mt-2">
          Highest spending: <b>{highest[0]}</b> (₹{highest[1]})
        </p>
      )}
    </div>
  );
};

export default Insights;