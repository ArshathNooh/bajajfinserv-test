const SummaryCard = ({ summary }) => {
  if (!summary) return null;

  return (
    <section className="summary-grid">
      <div className="summary-item">
        <p className="summary-label">Total Trees</p>
        <p className="summary-value">{summary.total_trees}</p>
      </div>
      <div className="summary-item">
        <p className="summary-label">Total Cycles</p>
        <p className="summary-value">{summary.total_cycles}</p>
      </div>
      <div className="summary-item">
        <p className="summary-label">Largest Tree Root</p>
        <p className="summary-value">{summary.largest_tree_root || "-"}</p>
      </div>
    </section>
  );
};

export default SummaryCard;
