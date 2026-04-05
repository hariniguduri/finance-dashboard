import { createContext, useEffect, useMemo, useState } from "react";
import { transactionsData } from "../data/mockData";

export const AppContext = createContext();

const STORAGE_KEYS = {
  theme: "theme",
  transactions: "transactions",
};

const getInitialTransactions = () => {
  const stored = localStorage.getItem(STORAGE_KEYS.transactions);
  if (!stored) return transactionsData;

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : transactionsData;
  } catch {
    return transactionsData;
  }
};

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(getInitialTransactions);
  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date_desc");
  const [theme, setTheme] = useState(localStorage.getItem(STORAGE_KEYS.theme) || "light");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
  }, [transactions]);

  const value = useMemo(
    () => ({
      transactions,
      setTransactions,
      role,
      setRole,
      filter,
      setFilter,
      search,
      setSearch,
      sortBy,
      setSortBy,
      theme,
      setTheme,
    }),
    [transactions, role, filter, search, sortBy, theme],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
