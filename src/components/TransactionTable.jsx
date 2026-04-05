import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const sortTransactions = (items, sortBy) => {
  const sorted = [...items];

  switch (sortBy) {
    case "date_asc":
      return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    case "amount_desc":
      return sorted.sort((a, b) => b.amount - a.amount);
    case "amount_asc":
      return sorted.sort((a, b) => a.amount - b.amount);
    case "date_desc":
    default:
      return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
};

const TransactionTable = () => {
  const { transactions, filter, search, sortBy, role, setTransactions } =
    useContext(AppContext);

  const handleDelete = (id) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
  };

  const filtered = transactions.filter((t) => {
    return (
      (filter === "all" || t.type === filter) &&
      t.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  const sortedRows = sortTransactions(filtered, sortBy);

  return (
    <div className="card table-card">
      <h3>Recent Transactions</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              {role === "admin" && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {sortedRows.length === 0 && (
              <tr>
                <td colSpan={role === "admin" ? 5 : 4} className="empty-cell">
                  No transactions found for current filters.
                </td>
              </tr>
            )}

            {sortedRows.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>INR {t.amount}</td>
                <td>{t.category}</td>
                <td>
                  <span className={`type-pill ${t.type}`}>{t.type}</span>
                </td>

                {role === "admin" && (
                  <td>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(t.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
