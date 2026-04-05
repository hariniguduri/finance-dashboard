import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#0ea5e9", "#f97316", "#22c55e", "#8b5cf6", "#ef4444", "#14b8a6"];

const PieChartComp = ({ data }) => {
  return (
    <article className="card chart-card">
      <h3>Expense Breakdown</h3>

      {data.length === 0 ? (
        <p className="empty-message">No expense data available for category breakdown.</p>
      ) : (
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95}>
                {data.map((entry, index) => (
                  <Cell key={`${entry.name}-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </article>
  );
};

export default PieChartComp;
