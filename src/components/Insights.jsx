import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const monthLabel = (dateValue) =>
  new Date(dateValue).toLocaleString("en-US", { month: "long", year: "numeric" });

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryTotals = {};
  expenses.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const highestCategory = Object.keys(categoryTotals).reduce(
    (a, b) => (categoryTotals[a] > categoryTotals[b] ? a : b),
    "None",
  );

  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const previousMonthDate = new Date(currentYear, currentMonth - 1, 1);

  const currentMonthExpense = expenses
    .filter((t) => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const previousMonthExpense = expenses
    .filter((t) => {
      const date = new Date(t.date);
      return (
        date.getMonth() === previousMonthDate.getMonth() &&
        date.getFullYear() === previousMonthDate.getFullYear()
      );
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const monthDelta = currentMonthExpense - previousMonthExpense;

  return (
    <article className="card insights-card">
      <h3>Insights</h3>

      {transactions.length === 0 ? (
        <p>No data yet. Add a transaction to generate insights.</p>
      ) : (
        <>
          <p>
            Highest Spending Category: <strong>{highestCategory}</strong>
          </p>
          <p>
            Total Expenses: <strong>INR {totalExpense.toLocaleString()}</strong>
          </p>
          <p>
            {monthLabel(today)} vs {monthLabel(previousMonthDate)}: <strong>INR {monthDelta.toLocaleString()}</strong>
          </p>
          <p>
            Total Transactions: <strong>{transactions.length}</strong>
          </p>
        </>
      )}
    </article>
  );
};

export default Insights;
