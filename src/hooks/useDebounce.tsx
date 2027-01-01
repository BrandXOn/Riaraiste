import { useEffect, useState } from "react";

// Debounce function to delay the api calls
// prevents the calling of the api excessively
export function useDebounce(value: string, delay = 400) {
  const [debouncedValue, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debouncedValue;
}

/*
  The useDebounce is called and it triggers a timer with the initial value.
  This timer ticks down until the value changes OR the timer ends.
  New Value, timer resets
  Timer ends, debounced value is returned.

  Elevator analogy:
  Someone getting in resets the door closing timer.
  After a set amount of time the door closes and the elevator moves (returns debounced)
*/
