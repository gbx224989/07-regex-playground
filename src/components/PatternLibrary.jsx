import { commonPatterns } from '../utils/regexLibrary';

function PatternLibrary({ onSelect }) {
  return (
    <div className="card">
      <div className="card-title">Pattern Library</div>
      <div className="pattern-grid">
        {commonPatterns.map((item, i) => (
          <button
            key={i}
            className="pattern-btn"
            onClick={() => onSelect(item)}
            title={item.description}
          >
            <div className="name">{item.name}</div>
            <div className="desc">{item.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default PatternLibrary;
