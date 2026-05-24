"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";

export default function PricingPlans() {
  const plans = [
    {
      name: "Monthly",
      price: "3,299",
      period: "/mo",
      highlight: "",
      subtext: "Billed monthly &bull; Cancel anytime",
      popular: false,
      features: [
        "Daily Intraday Calls",
        "Positional F&O Calls",
        "Telegram Group Access",
        "Exact SL & Targets",
        "Market Analysis Reports",
      ],
    },
    {
      name: "6 Months",
      price: "15,999",
      period: "",
      highlight: "Recommended",
      subtext: "&#8377;2,666/mo effective &bull; Save &#8377;3,795",
      popular: true,
      features: [
        "All Monthly Features",
        "Priority WhatsApp Support",
        "Risk Management Guidance",
        "Capital Allocation Strategy",
        "Save ₹3,795 instantly",
      ],
    },
    {
      name: "12 Months",
      price: "26,999",
      period: "",
      highlight: "",
      subtext: "&#8377;2,249/mo effective &bull; Save &#8377;12,589",
      popular: false,
      features: [
        "All 6 Month Features",
        "1-on-1 Consultation Call",
        "Private Portfolio Review",
        "Exclusive Setup Alerts",
        "Save ₹12,589 instantly",
      ],
    },
  ];

  return (
    <section id="plans" className="py-24 bg-bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-bg-card border border-border-gold text-accent-gold font-body text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1 rounded mb-6">
            SELECT YOUR TIER
          </div>
          <h2 className="hero-h1 mb-2" style={{ fontSize: "clamp(40px, 8vw, 64px)" }}>
            <span className="hero-h1-white mb-2">Institutional Access.</span>
            <span className="hero-h1-gold">Choose Your Edge.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10 items-start">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className={`pricing-card ${plan.name === 'Monthly' ? 'tier-monthly feature-monthly' : plan.name === '6 Months' ? 'tier-6month feature-6month lg:-mt-4 lg:mb-4' : 'tier-annual feature-annual'}`}
            >
              {plan.highlight ? (
                <div className="plan-badge">{plan.highlight}</div>
              ) : (
                <div className="h-[28px] mb-[20px]" />
              )}

              <div className="mb-8">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="plan-price-prefix">₹</span>
                  <span className="plan-price">
                    {plan.price}
                  </span>
                  <span className="text-text-muted text-[16px] ml-1">{plan.period}</span>
                </div>
                {plan.name !== 'Monthly' && (
                  <div className="plan-savings">
                    {plan.name === '6 Months' ? 'SAVE ₹3,795' : 'SAVE ₹12,589'}
                  </div>
                )}
                <p className="plan-per-month" dangerouslySetInnerHTML={{ __html: plan.subtext }} />
              </div>

              <ul className="plan-features">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex}>
                    <Check className="w-[14px] h-[14px] text-accent-gold flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={
                  process.env.NEXT_PUBLIC_COSMOFEED_URL ||
                  "https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="plan-cta mt-auto"
              >
                SELECT TIER
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
