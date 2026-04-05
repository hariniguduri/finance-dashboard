import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Filters = () => {
  const { setFilter, setSearch, sortBy, setSortBy } = useContext(AppContext);

  return (
    <div className="filters">
      <input
        className="control"
        placeholder="Search category"
        onChange={(e) => setSearch(e.target.value)}
      />

      <select className="control" onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        className="control"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="date_desc">Newest First</option>
        <option value="date_asc">Oldest First</option>
        <option value="amount_desc">Highest Amount</option>
        <option value="amount_asc">Lowest Amount</option>
      </select>
    </div>
  );
};

export default Filters;
