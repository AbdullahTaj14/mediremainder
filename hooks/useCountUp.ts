"use client";

import { useEffect, useState } from "react";
import { animate } from "framer-motion";

export function useCountUp(target: number, duration: number = 1.1): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => setValue(latest),
    });
    return () => controls.stop();
  }, [target, duration]);

  return value;
}
