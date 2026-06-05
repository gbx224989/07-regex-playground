import { useState } from 'react';

function RegexInput({ pattern, setPattern, flags, toggleFlag, error }) {
  const flagDefs = [
    { key: 'g', label: 'g', name: 'Global' },
    { key: 'i', label: 'i', name: 'Case Insensitive' },
    { key: 'm', label: 'm', name: 'Multiline' },
    { key: 's', label: 's', name: 'Dot All' },
  ];

  return (
    <div className="regex-input-wrapper">
      <div className="regex-row">
        <span className="regex-delimiter">/</span>
        <input
          type="text"
          className="regex-input"
          placeholder="Enter regex pattern..."
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          spellCheck={false}
        />
        <span className="regex-delimiter">/</span>
        <span className="flags-display">{flags}</span>
      </div>
      <div className="flags-row">
        {flagDefs.map((f) => (
          <button
            key={f.key}
            className={`flag-toggle ${flags.includes(f.key) ? 'active' : ''}`}
            onClick={() => toggleFlag(f.key)}
            title={f.name}
          >
            {f.label} — {f.name}
          </button>
        ))}
      </div>
      {error && <div className="error-message">Error: {error}</div>}
    </div>
  );
}

export default RegexInput;
