"use client";
import { useState, useEffect, useRef } from "react";

export function useCountUp(
  end: number,
  duration: number = 2000,
  start: number = 0
) {
  const [count, setCount] = useState(start);
  const [isActive, setIsActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isActive) {
          setIsActive(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    const steps = 60;
    const increment = (end - start) / steps;
    const stepDuration = duration / steps;
    let current = start;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = start + increment * step;
      if (step >= steps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isActive, end, start, duration]);

  return { count, ref };
}
