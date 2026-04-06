const SummaryCard = ({ title, value }) => {
  return (
    <div className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl hover:scale-105">
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-xl font-bold mt-2">₹{value}</p>
    </div>
  );
};

export default SummaryCard;

