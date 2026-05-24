"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative overflow-x-clip hero">
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            LIVE MARKET INTELLIGENCE
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          <h1 className="hero-h1">
            <span className="hero-h1-white flex overflow-hidden">
              {"Stop Gambling.".split(" ").map((word, i) => (
                <motion.span
                  key={`white-${i}`}
                  initial={{ y: "100%", rotateX: 20, opacity: 0 }}
                  animate={{ y: 0, rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
                  className="mr-[0.3em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="hero-h1-gold flex overflow-hidden">
              {"Start Trading.".split(" ").map((word, i) => (
                <motion.span
                  key={`gold-${i}`}
                  initial={{ y: "100%", rotateX: 20, opacity: 0 }}
                  animate={{ y: 0, rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 + (i * 0.1), ease: [0.33, 1, 0.68, 1] }}
                  className="mr-[0.3em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <p className="hero-sub">
            Join the inner circle of successful F&O traders. Secure your edge
            today with institutional-grade alerts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        >
          <a
            href={
              process.env.NEXT_PUBLIC_COSMOFEED_URL ||
              "https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4"
            }
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta inline-flex"
          >
            GET INSTANT ACCESS
          </a>
          <p className="hero-disclaimer">
            NOT SEBI REGISTERED &bull; HIGH RISK SUBJECT TO MARKET INHERENT RISKS
          </p>
        </motion.div>
      </div>
    </section>
  );
}
