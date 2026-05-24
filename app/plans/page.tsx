import PricingPlans from "@/components/PricingPlans";
import { Check, Minus } from "lucide-react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Pricing Plans',
  description: 'Choose from Monthly (₹3,299), 6-Month (₹15,999), or Annual (₹26,999) F&O signal plans. Use code LAUNCH50 for 25% OFF. NSE & BSE coverage.',
  alternates: { canonical: 'https://thecapitalguru.net/plans' },
};

export default function PlansPage() {
  const comparisonFeatures = [
    { name: "Daily Intraday Calls", m: true, s: true, y: true },
    { name: "Positional F&O Calls", m: true, s: true, y: true },
    { name: "Telegram Group Access", m: true, s: true, y: true },
    { name: "Exact SL & Targets", m: true, s: true, y: true },
    { name: "Market Analysis Reports", m: true, s: true, y: true },
    { name: "Priority WhatsApp Support", m: false, s: true, y: true },
    { name: "Risk Management Guidance", m: false, s: true, y: true },
    { name: "Capital Allocation Strategy", m: false, s: true, y: true },
    { name: "1-on-1 Consultation Call", m: false, s: false, y: true },
    { name: "Private Portfolio Review", m: false, s: false, y: true },
    { name: "Exclusive Setup Alerts", m: false, s: false, y: true },
  ];

  return (
    <div className="pt-8">
      <PricingPlans />

      <section className="py-24 bg-bg-secondary border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold font-display tracking-tight text-white mb-4">
              Compare Features
            </h2>
            <p className="text-text-secondary font-body max-w-xl mx-auto">
              Find the perfect plan for your trading goals.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="p-4 sm:p-6 text-text-muted font-body font-medium min-w-[200px]">
                    Features
                  </th>
                  <th className="p-4 sm:p-6 text-center font-display text-2xl text-white">
                    Monthly
                  </th>
                  <th className="p-4 sm:p-6 text-center font-display text-2xl leading-none">
                    <span className="text-accent-gold block">6 Months</span>
                    <span className="text-xs tracking-wider font-body text-accent-gold/80 uppercase mt-1">
                      Most Popular
                    </span>
                  </th>
                  <th className="p-4 sm:p-6 text-center font-display text-2xl text-white">
                    12 Months
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {comparisonFeatures.map((feature, i) => (
                  <tr key={i} className="hover:bg-bg-card/50 transition-colors">
                    <td className="p-4 sm:p-6 text-sm sm:text-base text-text-primary font-body">
                      {feature.name}
                    </td>
                    <td className="p-4 sm:p-6 text-center">
                      {feature.m ? (
                        <Check className="w-5 h-5 mx-auto text-success" />
                      ) : (
                        <Minus className="w-5 h-5 mx-auto text-text-muted/50" />
                      )}
                    </td>
                    <td className="p-4 sm:p-6 text-center bg-accent-gold/[0.02]">
                      {feature.s ? (
                        <Check className="w-5 h-5 mx-auto text-accent-gold" />
                      ) : (
                        <Minus className="w-5 h-5 mx-auto text-text-muted/50" />
                      )}
                    </td>
                    <td className="p-4 sm:p-6 text-center">
                      {feature.y ? (
                        <Check className="w-5 h-5 mx-auto text-success" />
                      ) : (
                        <Minus className="w-5 h-5 mx-auto text-text-muted/50" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 text-center">
            <a
              href={
                process.env.NEXT_PUBLIC_COSMOFEED_URL ||
                "https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta inline-flex items-center"
            >
              PROCEED TO CHECKOUT
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
