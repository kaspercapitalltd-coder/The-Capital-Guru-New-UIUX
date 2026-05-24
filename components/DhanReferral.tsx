"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function DhanReferral() {
  return (
    <section className="py-20 bg-bg-secondary w-full border-y border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-text-primary mb-2">
            Recommended Execution Platform
          </h2>
        </motion.div>

        <div className="dhan-card max-w-lg mx-auto">
          <div className="dhan-card-inner">
            <div className="dhan-logo-row">
              <img
                src="https://i.ibb.co/WvNHWqTc/dhan-logo.jpg"
                alt="Dhan — Preferred Execution Partner"
                width={64}
                height={64}
                style={{ borderRadius: 12, display: 'block' }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
                loading="lazy"
              />
              <div>
                <div className="dhan-partner-label">PREFERRED EXECUTION PARTNER</div>
                <div className="dhan-name">Dhan</div>
              </div>
            </div>
            <div className="dhan-content text-left">
              <div className="dhan-desc mt-4">India&apos;s fastest discount broker. Zero brokerage on equity delivery. Lightning-fast execution built for F&O traders.</div>
              <a href="https://invite.dhan.co/?join=MAHI56" target="_blank" rel="noopener noreferrer" className="dhan-cta mt-6">
                Open Free Account
              </a>
              <div className="dhan-note mt-4">Opening via our link supports us at no extra cost to you.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
