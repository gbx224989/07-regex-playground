function MatchResults({ matches, pattern, flags }) {
  if (!pattern) return null;

  return (
    <div className="card">
      <div className="card-title">
        Matches
        {matches.length > 0 && (
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 400 }}>
            ({matches.length} found)
          </span>
        )}
      </div>
      {matches.length === 0 ? (
        <div className="no-matches">No matches found</div>
      ) : (
        <div className="match-list">
          {matches.map((m, i) => (
            <div key={i} className="match-item">
              <div className="match-header">
                <span className="match-index">Match {i + 1}</span>
                <span className="match-position">
                  Index: {m.index}–{m.endIndex}
                </span>
              </div>
              <div className="match-value">{m.value}</div>
              {m.groups.length > 0 && (
                <div className="capture-groups">
                  {m.groups.map((g) => (
                    <div key={g.index} className="capture-group">
                      Group {g.index}: <span>{g.value || '(empty)'}</span>
                    </div>
                  ))}
                </div>
              )}
              {m.namedGroups && Object.keys(m.namedGroups).length > 0 && (
                <div className="capture-groups">
                  {Object.entries(m.namedGroups).map(([name, val]) => (
                    <div key={name} className="capture-group">
                      {name}: <span>{val || '(empty)'}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MatchResults;
