import { createContext, useState, useEffect } from "react";
import { mockTransactions } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : mockTransactions;
  });
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  return (
    <AppContext.Provider value={{
      transactions,
      setTransactions,
      role,
      setRole,
      search,
      setSearch
    }}>
      {children}
    </AppContext.Provider>
  );
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
   }, [transactions]);
};
