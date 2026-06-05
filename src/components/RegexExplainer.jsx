function RegexExplainer({ explanation, pattern }) {
  if (!pattern) return null;

  return (
    <div className="card">
      <div className="card-title">Pattern Explanation</div>
      {explanation.length === 0 ? (
        <div className="no-matches">Enter a pattern to see its explanation</div>
      ) : (
        <div className="explainer-list">
          {explanation.map((item, i) => (
            <div key={i} className="explain-item">
              <span className="explain-pattern">{item.pattern}</span>
              <span className="explain-desc">{item.description}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RegexExplainer;
