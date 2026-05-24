"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Plus } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What happens after I pay?",
      a: "Immediately after payment via Cosmofeed, you'll receive your Telegram group access link on WhatsApp and email. No manual steps needed.",
    },
    {
      q: "Is my payment secure?",
      a: "Yes. All payments are processed by Cosmofeed, a trusted Indian payment platform with SSL encryption and UPI/card support.",
    },
    {
      q: "How do I get access after payment?",
      a: "The process is entirely automated. After completing your payment securely via Cosmofeed, you will instantly receive access links via WhatsApp and Email. There are no manual verification steps.",
    },
    {
      q: "What markets do you cover?",
      a: "We actively cover Indian F&O segments, specifically Nifty, BankNifty, Finnifty, Sensex, and occasional high-volume Stock Options on the NSE and BSE.",
    },
    {
      q: "Is this SEBI registered?",
      a: "The Capital Guru is NOT a SEBI registered entity. We operate strictly as an educational platform. All signals and setups provided are for learning and observation. Members trade at their own risk.",
    },
    {
      q: "What is the accuracy of your signals?",
      a: "Our historical accuracy stands at 80%+. However, we emphasize risk management over win-rate. A proper setup with a strict Stop Loss ensures your capital is protected even on losing days.",
    },
    {
      q: "Can I use any broker?",
      a: "Yes, you can execute our setups on any broker of your choice (Zerodha, Angel One, Upstox, etc.). We recommend Dhan for its speed and trader-friendly interface.",
    },
    {
      q: "What is your refund policy?",
      a: "Due to the digital and instant nature of our services, all sales are final. We do not offer refunds once you have gained access to the Telegram group.",
    },
    {
      q: "How many signals per day?",
      a: "We value quality over quantity. Expect 2-4 high-conviction trades per day. We do not encourage over-trading.",
    },
    {
      q: "Is there a free trial?",
      a: "No, we do not offer free trials. We maintain the exclusivity of our community to ensure quality support for our serious members.",
    },
  ];

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-bg-primary faq-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-12">
          <div className="text-[11px] font-body tracking-[0.14em] text-accent-gold uppercase mb-4 flex">● SUPPORT</div>
          <h2 className="text-4xl md:text-5xl font-semibold font-display tracking-tight text-text-primary">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? "open" : ""}`}
            >
              <div
                onClick={() => toggleOpen(index)}
                className="faq-question"
              >
                <span className="faq-question-text">
                  {faq.q}
                </span>
                <div className="faq-icon">
                  <Plus className="w-4 h-4" />
                </div>
              </div>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="faq-answer-inner">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
