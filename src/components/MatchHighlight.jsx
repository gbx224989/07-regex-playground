function MatchHighlight({ testString, matches }) {
  if (!testString) return null;

  if (matches.length === 0) {
    return (
      <div className="card">
        <div className="card-title">Highlighted Matches</div>
        <div className="highlight-container">
          <span className="empty">No matches to highlight</span>
        </div>
      </div>
    );
  }

  const segments = [];
  let lastIdx = 0;

  const sortedMatches = [...matches].sort((a, b) => a.index - b.index);

  for (const match of sortedMatches) {
    if (match.index > lastIdx) {
      segments.push({ text: testString.slice(lastIdx, match.index), isMatch: false });
    }
    segments.push({ text: match.value, isMatch: true });
    lastIdx = match.endIndex;
  }

  if (lastIdx < testString.length) {
    segments.push({ text: testString.slice(lastIdx), isMatch: false });
  }

  return (
    <div className="card">
      <div className="card-title">Highlighted Matches</div>
      <div className="highlight-container">
        {segments.map((seg, i) =>
          seg.isMatch ? (
            <span key={i} className="match-highlight">{seg.text}</span>
          ) : (
            <span key={i}>{seg.text}</span>
          )
        )}
      </div>
    </div>
  );
}

export default MatchHighlight;
