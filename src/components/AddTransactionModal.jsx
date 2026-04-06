import { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";

const AddTransactionModal = ({ isOpen, onClose, editData }) => {
  const { setTransactions } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  // 🧠 Fill form when editing
  useEffect(() => {
    if (editData) {
      setForm({
        ...editData,
        amount: Number(editData.amount) // Ensure amount is a number
      });
    }
  }, [editData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || form.amount <= 0) return;

    if (editData) {
      // ✏️ Update existing
      setTransactions(prev =>
        prev.map(t =>
            t.id === editData.id
            ? { ...form, id: t.id, amount: Number(form.amount) }
            : t
        )
      );
    } else {
      // ➕ Add new
      const newTransaction = {
        id: Date.now(),
        ...form,
        amount: Number(form.amount),
      };
      setTransactions(prev => [newTransaction, ...prev]);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-2xl w-96 shadow-lg">
        <h2 className="text-lg font-semibold mb-4">
          {editData ? "Edit Transaction" : "Add Transaction"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="date"
            value={form.date}
            required
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <input
            type="number"
            value={form.amount}
            placeholder="Amount"
            required
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <input
            type="text"
            value={form.category}
            placeholder="Category"
            required
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <select
            value={form.type}
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <div className="flex justify-end gap-2 mt-3">
            <button type="button" onClick={onClose} className="px-3 py-1 bg-gray-300 rounded">
              Cancel
            </button>

            <button type="submit" className="px-3 py-1 bg-blue-500 text-white rounded">
              {editData ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;