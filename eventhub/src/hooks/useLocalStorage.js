import { useEffect, useState } from "react";

// Custom Hook: works like useState, but the value is also saved in the browser,
// so it is still there after a refresh.
function useLocalStorage(key, initial) {
  // Passing a function means the storage is read only once, not on every render
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial; // storage blocked or the saved text is broken
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage is full or blocked: the app still works, it just won't remember
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
