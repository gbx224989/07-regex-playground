function TestStringInput({ testString, setTestString }) {
  return (
    <div className="card test-input-wrapper">
      <div className="card-title">Test String</div>
      <textarea
        placeholder="Enter test string here..."
        value={testString}
        onChange={(e) => setTestString(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
}

export default TestStringInput;
