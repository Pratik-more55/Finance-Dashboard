import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const TransactionTable = ({ onEdit }) => {
  const { transactions, setTransactions, search, role } = useContext(AppContext);

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const [sortType, setSortType] = useState("latest");

  const sorted = [...filtered].sort((a, b) => {
    if (sortType === "latest") return new Date(b.date) - new Date(a.date);
    if (sortType === "oldest") return new Date(a.date) - new Date(b.date);
    if (sortType === "high") return b.amount - a.amount;
    if (sortType === "low") return a.amount - b.amount;
  });

  return (
    <div className="bg-white/10 backdrop-blur-lg p-4 rounded-2xl shadow mt-4">
      <h2 className="text-lg font-bold mb-3">Transactions</h2>

      <table className="w-full text-left">
        <thead className="text-black-300 border-b border-white/20">
          <tr>
            <th className="py-2">Date</th>
            <th className="py-2">Category</th>
            <th className="py-2">Amount</th>
            <th className="py-2">Type</th>
            {role === "admin" && <th className="py-2">Actions</th>}
          </tr>
        </thead>

        <tbody>
          {sorted.map(t => (
            <tr className="border-t border-black/20 hover:bg-white/5">
                <td className="py-2">{t.date}</td>
                <td className="py-2">{t.category}</td>
                <td className="py-2">₹{t.amount}</td>
                <td className={t.type === "income" ? "text-green-400" : "text-red-400"}>
                    {t.type}
                </td>


              {role === "admin" && (
                <td className="flex gap-2">
                  <button onClick={() => onEdit(t)} className="px-2 py-1 bg-blue-500/20 rounded">
                    Edit
                  </button>

                  <button onClick={() => handleDelete(t.id)} className="px-2 py-1 bg-red-500/20 rounded">
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
          <select
            onChange={(e) => setSortType(e.target.value)}
            className="mb-3 p-2 rounded text-black"
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="high">Amount High → Low</option>
            <option value="low">Amount Low → High</option>
          </select>
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;