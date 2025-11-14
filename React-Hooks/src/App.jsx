import { useState } from "react";
import usePrevious from "./usePrevious";
import useDebouncedState from "./useDebouncedState";
import useTypewriter from "./useTypewriter";
import "./App.css";

export default function App() {
  // usePrevious demo
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  // useDebouncedState demo
  const [debouncedValue, setDebounced] = useDebouncedState("", 500);

  // useTypewriter demo
  const [text, setText] = useState("Assignment 4: React Hooks");
  const typedText = useTypewriter(text, 100);

  return (
    <div style={{ padding: "20px" }}>
      <h1 className="hero-title">{typedText}</h1>

      {/* ------------------- usePrevious ------------------- */}
      <section className="section">
        <h2>usePrevious</h2>
        <p>Current: {count}</p>
        <p>Previous: {prevCount ?? "None yet"}</p>

        <button onClick={() => setCount(count + 1)}>Increase</button>
      </section>

      <hr />

      {/* ------------------- useDebouncedState ------------------- */}
      <section className="section">
        <h2>useDebouncedState</h2>

        <input
          type="text"
          placeholder="Type something..."
          onChange={(e) => setDebounced(e.target.value)}
        />

        <p>Debounced Output: {debouncedValue}</p>
      </section>

      <hr />

      {/* ------------------- useTypewriter ------------------- */}
      <section className="section">
        <h2>useTypewriter</h2>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <p>Typed Output: {typedText}</p>
      </section>
    </div>
  );
}
