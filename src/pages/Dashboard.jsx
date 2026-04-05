import { useContext } from "react";
import AddTransaction from "../components/AddTransaction";
import LineChartComp from "../components/Charts/LineChartComp";
import PieChartComp from "../components/Charts/PieChartComp";
import Filters from "../components/Filters";
import Insights from "../components/Insights";
import RoleSwitcher from "../components/RoleSwitcher";
import SummaryCard from "../components/SummaryCard";
import ThemeToggle from "../components/ThemeToggle";
import TransactionTable from "../components/TransactionTable";
import { AppContext } from "../context/AppContext";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const expenseData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => {
      const existing = acc.find((item) => item.name === curr.category);

      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({
          name: curr.category,
          value: curr.amount,
        });
      }

      return acc;
    }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Personal Finance Tracker</p>
          <h1>Finance Dashboard</h1>
          <p className="subtitle">
            Track income, control expenses, and spot trends quickly.
          </p>
        </div>

        <div className="top-controls">
          <ThemeToggle />
          <RoleSwitcher />
        </div>
      </header>

      <section className="grid summary-grid">
        <SummaryCard title="Balance" value={balance} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expense" value={expense} />
      </section>

      <section className="grid chart-grid">
        <LineChartComp data={transactions} />
        <PieChartComp data={expenseData} />
      </section>

      <section className="grid tools-grid">
        <AddTransaction />
        <Insights />
      </section>

      <section className="table-section">
        <Filters />
        <TransactionTable />
      </section>
    </div>
  );
};

export default Dashboard;
