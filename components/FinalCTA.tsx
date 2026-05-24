"use client";

import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";

export default function FinalCTA() {
  return (
    <div className="final-cta-section bg-bg-secondary w-full border-t border-border">
      <div className="final-cta-line"></div>
      <div className="final-cta-label">● BEGIN YOUR EDGE</div>
      <h2 className="final-cta-heading text-text-primary">
        Secure Your Edge.<br/>
        <em className="text-accent-gold italic">Join 4,800+ elite traders.</em>
      </h2>
      <p className="final-cta-sub">
        Stop gambling on guesses. Access institutional-grade F&O signals — delivered to your Telegram before the market moves.
      </p>
      <a 
        href={
           process.env.NEXT_PUBLIC_COSMOFEED_URL ||
           "https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4"
        }
        target="_blank"
        rel="noopener noreferrer"
        className="final-cta-btn mx-auto"
      >
        GET INSTANT ACCESS
      </a>
      <div className="final-cta-coupon">Launch offer — use code <strong>LAUNCH50</strong> for 25% OFF</div>
    </div>
  );
}
