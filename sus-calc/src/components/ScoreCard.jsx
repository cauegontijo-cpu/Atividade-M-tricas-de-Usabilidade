export default function ScoreCard({ score, label, color, systemName }) {
  return (
    <div
      className="score-card"
      style={{ backgroundColor: `#${color}` }}
      role="status"
      aria-live="polite"
    >
      {systemName && (
        <p className="score-card-system">{systemName}</p>
      )}
      <p className="score-card-value">{score.toFixed(1)}</p>
      <p className="score-card-label">{label}</p>
    </div>
  );
}
