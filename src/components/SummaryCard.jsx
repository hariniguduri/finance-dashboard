import "../styles.css";

const SummaryCard = ({ title, value }) => {
  const variant = title.toLowerCase();

  return (
    <article className={`card summary-card ${variant}`}>
      <h3>{title}</h3>
      <p className="value">INR {value.toLocaleString()}</p>
    </article>
  );
};

export default SummaryCard;
