import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const AddTransaction = () => {
  const { transactions, setTransactions, role } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const handleAdd = () => {
    if (!form.date || !form.amount || !form.category) return;

    const newTransaction = {
      ...form,
      id: Date.now(),
      amount: Number(form.amount),
    };

    setTransactions([...transactions, newTransaction]);
    setForm({ date: "", amount: "", category: "", type: "expense" });
  };

  if (role !== "admin") return null;

  return (
    <article className="card form-card">
      <h3>Add Transaction</h3>
      <div className="form-grid">
        <input
          className="control"
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          className="control"
          placeholder="Amount"
          type="number"
          min="1"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <input
          className="control"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <select
          className="control"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button className="btn btn-primary" onClick={handleAdd} type="button">
          Add Transaction
        </button>
      </div>
    </article>
  );
};

export default AddTransaction;
