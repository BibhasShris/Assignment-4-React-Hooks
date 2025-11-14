import { useState, useEffect } from "react";

export default function useDebouncedState(initialValue, delay) {
  const [value, setValue] = useState(initialValue); // update instantly
  const [debouncedValue, setDebouncedValue] = useState(initialValue); // update slowly

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return [debouncedValue, setValue];
}
