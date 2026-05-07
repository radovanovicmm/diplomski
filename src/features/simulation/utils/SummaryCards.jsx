export default function SummaryCards({ result }) {
  return (
    <div className="summary-grid">
      <SummaryCard
        title="Verovatnoća povrede"
        value={`${(result.injuryProbability * 100).toFixed(2)}%`}
      />

      <SummaryCard title="Broj povreda" value={result.totalInjuries} />

      <SummaryCard
        title="Prosečan finalni zamor"
        value={result.averageFinalFatigue.toFixed(2)}
      />

      <SummaryCard
        title="Std. devijacija zamora"
        value={result.stdDevFinalFatigue.toFixed(2)}
      />
    </div>
  );
}

function SummaryCard({ title, value }) {
  return (
    <article className="card summary-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </article>
  );
}
