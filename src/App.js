import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/analyze", { query });
      setResponse(res.data.response);
    } catch (err) {
      setResponse("Error: " + err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Air Quality Analyzer</h2>
      <textarea
        rows={4}
        cols={50}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask me something like 'Which room had the highest CO2 levels last week?'"
      />
      <br />
      <button onClick={handleSubmit}>Submit</button>
      <h3>Response:</h3>
      <pre>{response}</pre>
    </div>
  );
}

export default App;
