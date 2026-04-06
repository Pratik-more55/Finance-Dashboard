import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import Navbar from "./components/Navbar";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import Insights from "./components/Insights";
import { BalanceChart, CategoryPie } from "./components/Charts";
import { useState } from "react";
import AddTransactionModal from "./components/AddTransactionModal";

function App() {
  const { transactions, role } = useContext(AppContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const pieData = Object.values(
    transactions
      .filter(t => t.type === "expense")
      .reduce((acc, curr) => {
        acc[curr.category] = acc[curr.category] || { name: curr.category, value: 0 };
        acc[curr.category].value += curr.amount;
        return acc;
      }, {})
  );

  const handleEdit = (transaction) => {
    setEditData(transaction);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="p-6 grid gap-4">
        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryCard title="Balance" value={balance} />
          <SummaryCard title="Income" value={income} />
          <SummaryCard title="Expense" value={expense} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/5 p-5 rounded-2xl backdrop-blur-xl border border-gray/10">
            <h3 className="mb-3 text-black-500">Balance Trend</h3>
            <BalanceChart data={transactions} />
          </div>

          <div className="bg-white/5 p-5 rounded-2xl backdrop-blur-xl border border-gray/10">
            <h3 className="mb-3 text-black-500">Spending Breakdown</h3>
            <CategoryPie data={pieData} />
          </div>
        </div>
        {/* Admin Feature */}
        {role === "admin" && (
          <button 
            onClick={() => {
              setEditData(null);
              setIsModalOpen(true);
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded w-fit"
          >  
            + Add Transaction
          </button>
        )}

        {/* Table */}
        <TransactionTable onEdit={handleEdit} />

        {/* Insights */}
        <Insights transactions={transactions} />

        {/* Modal */}
        <AddTransactionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          editData={editData}
        />
      </div>
    </div>
  );
}

export default App;