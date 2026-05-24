"use client";

import { motion } from "motion/react";
import {
  Target,
  Zap,
  ShieldCheck,
  CalendarClock,
  ShieldAlert,
  Users,
} from "lucide-react";

export default function WhyUs() {
  const features = [
    {
      icon: Target,
      title: "High Accuracy Signals",
      description:
        "NSE & BSE F&O calls with 80%+ historical accuracy based on premium data models.",
    },
    {
      icon: Zap,
      title: "Instant Delivery",
      description:
        "Signals delivered directly to your Telegram with zero delay so you never miss an entry.",
    },
    {
      icon: ShieldCheck,
      title: "No Broker Lock-in",
      description:
        "Works with any broker of your choice. We recommend Dhan for lightning fast execution.",
    },
    {
      icon: CalendarClock,
      title: "Daily Coverage",
      description:
        "2-4 high-conviction Intraday + Positional calls provided every active market day.",
    },
    {
      icon: ShieldAlert,
      title: "Risk Managed",
      description:
        "Every call comes with exact Stop Loss and Target levels to protect your capital.",
    },
    {
      icon: Users,
      title: "24/7 Community",
      description:
        "Access our active Telegram group and dedicated WhatsApp support line.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section id="whyus" className="py-24 bg-bg-primary relative border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold font-display tracking-tight mb-4 text-text-primary">
            The Edge For The Top 1%
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl font-body">
            We trade with a focus on high probability and strict risk management. No gambling, just calculated entries.
          </p>
        </div>

        <motion.div
           variants={containerVariants}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: "-100px" }}
           className="features-grid"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="feature-item"
            >
              <div className="feature-item-header">
                <span className="feature-number">0{index + 1}</span>
                <div className="feature-line"></div>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
