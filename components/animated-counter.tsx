"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { useCounter } from "@/hooks/use-counter";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({ value, suffix = "", className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { count, start } = useCounter(value);

  useEffect(() => {
    if (isInView) start();
  }, [isInView, start]);

  return (
    <span ref={ref} className={className}>
      {count}
      {suffix}
    </span>
  );
}
