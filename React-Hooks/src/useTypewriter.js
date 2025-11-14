import { useEffect, useState } from "react";

export default function useTypewriter(text, delay) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    setOutput("");

    let index = 0;

    const interval = setInterval(() => {
      index++;
      setOutput(text.slice(0, index));

      if (index === text.length) {
        clearInterval(interval);
      }
    }, delay);

    return () => clearInterval(interval);
  }, [text, delay]);

  return output;
}
