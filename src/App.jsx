import { useState, useEffect, useCallback } from 'react';
import RegexInput from './components/RegexInput';
import TestStringInput from './components/TestStringInput';
import MatchResults from './components/MatchResults';
import PatternLibrary from './components/PatternLibrary';
import RegexExplainer from './components/RegexExplainer';
import MatchHighlight from './components/MatchHighlight';
import { executeRegex, explainRegex } from './utils/regexEngine';
import './App.css';

function App() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [testString, setTestString] = useState('');
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState(null);
  const [executionTime, setExecutionTime] = useState(0);
  const [explanation, setExplanation] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get('p');
    const f = params.get('f');
    const t = params.get('t');
    if (p) setPattern(decodeURIComponent(p));
    if (f) setFlags(decodeURIComponent(f));
    if (t) setTestString(decodeURIComponent(t));
  }, []);

  const runRegex = useCallback(() => {
    const result = executeRegex(pattern, flags, testString);
    setMatches(result.matches);
    setError(result.error);
    setExecutionTime(result.executionTime);
    setExplanation(explainRegex(pattern));
  }, [pattern, flags, testString]);

  useEffect(() => {
    runRegex();
  }, [runRegex]);

  const toggleFlag = (flag) => {
    setFlags((prev) => (prev.includes(flag) ? prev.replace(flag, '') : prev + flag));
  };

  const copyRegex = () => {
    const full = `/${pattern}/${flags}`;
    navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = () => {
    const params = new URLSearchParams();
    params.set('p', encodeURIComponent(pattern));
    params.set('f', encodeURIComponent(flags));
    params.set('t', encodeURIComponent(testString));
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadPattern = (item) => {
    setPattern(item.pattern);
    setFlags(item.flags);
    setTestString(item.testString);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Regex Playground</h1>
        <p className="subtitle">Test and understand regular expressions in real time</p>
      </header>

      <main className="app-main">
        <section className="input-section">
          <RegexInput
            pattern={pattern}
            setPattern={setPattern}
            flags={flags}
            toggleFlag={toggleFlag}
            error={error}
          />
          <div className="action-bar">
            <button onClick={copyRegex} className="btn btn-secondary">
              {copied ? 'Copied!' : 'Copy Regex'}
            </button>
            <button onClick={shareUrl} className="btn btn-secondary">
              Share URL
            </button>
            {executionTime > 0 && (
              <span className="exec-time">{executionTime.toFixed(2)}ms</span>
            )}
          </div>
        </section>

        <div className="content-grid">
          <div className="left-panel">
            <TestStringInput testString={testString} setTestString={setTestString} />
            <MatchHighlight testString={testString} matches={matches} />
            <MatchResults matches={matches} pattern={pattern} flags={flags} />
          </div>
          <div className="right-panel">
            <RegexExplainer explanation={explanation} pattern={pattern} />
            <PatternLibrary onSelect={loadPattern} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
