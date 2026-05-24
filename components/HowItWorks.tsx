"use client";

import { motion } from "motion/react";
import { ArrowRight, CreditCard, Send, CheckCircle2 } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: CheckCircle2,
      title: "Choose Your Plan",
      description:
        "Pick the membership plan that best fits your trading capital and goals.",
      delay: 0.1,
    },
    {
      icon: CreditCard,
      title: "Make Payment",
      description:
        "Secure and instant checkout via Cosmofeed using UPI, Card, or Netbanking.",
      delay: 0.3,
    },
    {
      icon: Send,
      title: "Get Instant Access",
      description:
        "Telegram group link is delivered automatically to your Email and WhatsApp.",
      delay: 0.5,
    },
  ];

  return (
    <section className="py-24 bg-bg-secondary relative overflow-hidden steps-section">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        
        <div className="text-[11px] font-body tracking-[0.14em] text-accent-gold uppercase mb-4 section-label">● THE PROCESS</div>
        <h2 className="text-4xl md:text-5xl font-semibold font-display tracking-tight mb-12 text-text-primary">
          Three Steps<br/><em className="text-accent-gold italic">To The Edge.</em>
        </h2>

        <div className="steps-list w-full text-left">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="step"
          >
            <div className="step-left">
              <div className="step-num">01</div>
              <div className="step-connector"></div>
            </div>
            <div className="step-right">
              <div className="step-title">Choose Your Tier</div>
              <div className="step-desc">Select the plan that matches your commitment. Monthly, 6-Month, or Annual access — each with full signal coverage.</div>
              <div className="step-time">Takes 60 seconds</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="step"
          >
            <div className="step-left">
              <div className="step-num">02</div>
              <div className="step-connector"></div>
            </div>
            <div className="step-right">
              <div className="step-title">Secure Payment</div>
              <div className="step-desc">Checkout via Cosmofeed — India's trusted payment platform. UPI, card, net banking accepted. SSL secured.</div>
              <div className="step-time">30 second checkout</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="step"
          >
            <div className="step-left">
              <div className="step-num">03</div>
            </div>
            <div className="step-right">
              <div className="step-title">Instant Access</div>
              <div className="step-desc">Your Telegram group link arrives on WhatsApp and email immediately. No waiting. No manual steps.</div>
              <div className="step-time">Instant</div>
            </div>
          </motion.div>
        </div>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          href={
            process.env.NEXT_PUBLIC_COSMOFEED_URL ||
            "https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4"
          }
          target="_blank"
          rel="noopener noreferrer"
          className="steps-cta"
        >
          START TODAY <ArrowRight className="w-5 h-5 ml-2" />
        </motion.a>
      </div>
    </section>
  );
}
