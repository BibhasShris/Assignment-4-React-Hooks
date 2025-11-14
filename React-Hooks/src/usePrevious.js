import { useEffect, useRef } from "react";

export default function usePrevious(value) {
  // storing previous value
  const previousValue = useRef();

  useEffect(() => {
    // update previous value
    previousValue.current = value;
  }, [value]);

  return previousValue.current;
}
