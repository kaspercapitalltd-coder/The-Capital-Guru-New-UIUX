"use client";

import { motion } from "motion/react";

export default function SignalPerformance() {
  const signals = [
    { name: "BANKNIFTY 48500 CE", entry: "310", exit: "480", points: "+170 pts" },
    { name: "NIFTY 24800 CE", entry: "140", exit: "220", points: "+80 pts" },
    { name: "FINNIFTY 23200 PE", entry: "85", exit: "165", points: "+80 pts" },
    { name: "MIDCPNIFTY 12400 CE", entry: "55", exit: "110", points: "+55 pts" },
  ];

  return (
    <section className="bg-bg-secondary signals-section border-y border-border">
      <div className="max-w-7xl mx-auto signals-section-inner">
        <div>
          <div className="text-[11px] font-body tracking-[0.14em] text-accent-gold uppercase mb-4">● LIVE MARKET INTELLIGENCE</div>
          <h2 className="text-4xl md:text-5xl font-semibold font-display tracking-tight mb-4">
            Recent Market
            <br />
            <span className="text-accent-gold italic">Dominance</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl font-body">
            We don&apos;t just talk. We perform. Here are some of our recent premium F&O signals that delivered massive ROI for our members.
          </p>
        </div>
      </div>

      <div className="signals-track">
        {signals.map((signal, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="signal-card"
          >
            <div className="signal-card-top">
              <span className="signal-instrument">{signal.name}</span>
              <span className="signal-gain">{signal.points}</span>
            </div>
            
            <div className="signal-prices">
              <div>
                <span className="signal-label">ENTRY</span>
                <span className="signal-price-value entry">₹{signal.entry}</span>
              </div>
              <div className="signal-price-divider"></div>
              <div>
                <span className="signal-label space-x-1">EXIT</span>
                <span className="signal-price-value exit">₹{signal.exit}</span>
              </div>
            </div>
            
            <div className="signal-footer">
              <div className="signal-status-dot"></div>
              <span className="signal-status-label">ALL TARGETS HIT</span>
              <span className="signal-profit-label">PROFIT CONFIRMED</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
