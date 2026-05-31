import { useState, useEffect } from "react";
import { useInView } from "framer-motion";
import { RefObject } from "react";

export function useCountUp(target: number, duration: number, ref: RefObject<HTMLElement>) {
  const [count, setCount] = useState(0);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration, isInView]);

  return count;
}
