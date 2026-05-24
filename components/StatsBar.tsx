"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";

const CountUp = ({
  end,
  suffix = "",
  decimals = 0,
  duration = 2000,
}: {
  end: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      const easeOut = 1 - Math.pow(1 - percentage, 4);
      setCount(end * easeOut);

      if (percentage < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration, isInView]);

  return (
    <span ref={ref}>
      {count.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
};

export default function StatsBar() {
  const stats = [
    { value: 4800, suffix: "+", label: "Elite Traders", decimals: 0 },
    { value: 80, suffix: "%+", label: "Signal Accuracy", decimals: 0 },
    { value: 4.9, suffix: "/5", label: "Member Rating", decimals: 1 },
    { value: 360, suffix: "+", label: "Active Members", decimals: 0 },
  ];

  return (
    <section className="stats-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="stats-label">● TRUSTED BY TRADERS ACROSS INDIA</div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="stats-grid"
        >
          {stats.map((stat, index) => (
            <React.Fragment key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="stat-item"
              >
                <div className="stat-value">
                  <CountUp end={stat.value} decimals={stat.decimals} />
                  {stat.suffix && <span className={stat.label === "Member Rating" ? "stat-unit" : ""}>{stat.suffix}</span>}
                </div>
                <div className="stat-name">
                  {stat.label}
                </div>
              </motion.div>
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
