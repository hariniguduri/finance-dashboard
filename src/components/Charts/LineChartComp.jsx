import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const LineChartComp = ({ data }) => {
  return (
    <article className="card chart-card">
      <h3>Cashflow Trend</h3>

      {data.length === 0 ? (
        <p className="empty-message">No transaction data available for trend analysis.</p>
      ) : (
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="var(--grid-line)" />
              <XAxis dataKey="date" stroke="var(--muted-text)" tickLine={false} />
              <YAxis stroke="var(--muted-text)" tickLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                }}
              />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="var(--chart-primary)"
                strokeWidth={3}
                dot={{ r: 4, fill: "var(--chart-primary)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </article>
  );
};

export default LineChartComp;
