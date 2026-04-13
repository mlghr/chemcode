import { useCallback, useRef, useState } from "react";

export const useScanner = () => {
  const [results, setResults] = useState([]);

  const lastCodeRef = useRef(null);
  const stableCountRef = useRef(0);
  const isLockedRef = useRef(false);

  const handleDetected = useCallback((result) => {
    if (isLockedRef.current) return;

    const code = result?.codeResult?.code;
    if (!code) return;

    if (![8, 12, 13, 14].includes(code.length)) return;

    if (code === lastCodeRef.current) {
      stableCountRef.current += 1;
    } else {
      lastCodeRef.current = code;
      stableCountRef.current = 1;
    }

    if (stableCountRef.current < 5) return;

    isLockedRef.current = true;

    setResults((prev) => [...prev, result]);

    navigator.vibrate?.(150);

    setTimeout(() => {
      lastCodeRef.current = null;
      stableCountRef.current = 0;
      isLockedRef.current = false;
    }, 800);
  }, []);

  const clearResults = () => setResults([]);

  return {
    results,
    handleDetected,
    clearResults,
  };
};
