import React from "react";

function App() {
  const numbers = [];
  for (let i = 1; i <= 10; i++) {
    numbers.push(i);
  }

  return (
    <div className="App">
      <h2>Natural Numbers</h2>
      <ul>
        {numbers.map((num) => (
          <li key={num}>{num}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;