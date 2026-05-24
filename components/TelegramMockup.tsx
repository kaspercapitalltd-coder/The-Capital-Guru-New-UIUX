"use client";

import { motion } from "motion/react";
import { TriangleAlert } from "lucide-react";

export default function TelegramMockup() {
  return (
    <section className="bg-bg-primary py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="flex-1 lg:max-w-xl">
            <div className="text-[11px] font-body tracking-[0.14em] text-accent-gold uppercase mb-4">● BEHIND THE CURTAIN</div>
            <h2 className="text-4xl md:text-5xl font-semibold font-display tracking-tight mb-6">
              See What&apos;s Inside
            </h2>
            <p className="text-text-secondary text-lg font-body leading-relaxed mb-8">
              No noise, no distractions. Just institutional-grade analysis, clear entries, precise risk management, and profit booking updates.
            </p>
            
            <div className="inside-features">
              <div className="inside-feature">
                <div className="inside-feature-number">01</div>
                <div className="inside-feature-content">
                  <div className="inside-feature-title">No Noise. Just Precision.</div>
                  <div className="inside-feature-desc">Real-time F&O alerts with exact entry, precise risk management, and profit booking updates.</div>
                </div>
              </div>
              <div className="inside-feature">
                <div className="inside-feature-number">02</div>
                <div className="inside-feature-content">
                  <div className="inside-feature-title">Lightning-Fast Delivery.</div>
                  <div className="inside-feature-desc">Signals in your hands before market moves. Zero delay. Telegram delivers instantly.</div>
                </div>
              </div>
              <div className="inside-feature">
                <div className="inside-feature-number">03</div>
                <div className="inside-feature-content">
                  <div className="inside-feature-title">Transparent Risk Updates.</div>
                  <div className="inside-feature-desc">Every SL hit, every target — communicated openly. No hiding. Full accountability.</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 w-full max-w-sm"
          >
            <div className="phone-mockup">
              <div className="tg-header">
                <div className="tg-avatar">
                  <img
                    src="https://i.ibb.co/0jF4bh7K/monogram-icon.png"
                    alt="The Capital Guru"
                    width={36} height={36}
                    style={{ borderRadius: '50%', objectFit: 'cover' }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="text-white font-bold text-sm tracking-wide">THE CAPITAL GURU</div>
                  <div className="text-xs text-text-secondary flex items-center gap-2">
                    360+ members, 86 online <span className="w-1.5 h-1.5 bg-success rounded-full block"></span>
                  </div>
                </div>
              </div>

              <div className="p-2 space-y-4 pb-6 relative h-[420px] bg-[#14141A]">
                
                {/* Message 3 */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="msg-signal relative"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="msg-signal-label">Premium Signal</span>
                    <span className="text-text-muted text-[10px]">09:15 AM</span>
                  </div>
                  <div className="text-[#E8E8E8] text-[13px] font-medium font-body leading-relaxed space-y-1">
                    <div className="font-bold text-white text-[14px] mb-2">BUY NIFTY 24800 CE</div>
                    <div>Entry: 140-145</div>
                    <div>SL: 110</div>
                    <div>Target 1: 180</div>
                    <div>Target 2: 240</div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="system-msg"
                >
                  Amit joined the group
                </motion.div>

                {/* Message 1 */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="msg-update relative"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[#C0392B] font-bold text-[11px]">Update</span>
                    <span className="text-text-muted text-[10px]">10:05 AM</span>
                  </div>
                  <div className="text-[#E8E8E8] text-[13px] font-medium font-body leading-snug flex gap-1 items-start">
                    <TriangleAlert className="w-[14px] h-[14px] shrink-0 text-[#ef4444] mt-0.5" />
                    <span>SL HIT in BankNifty. -60 pts. Risk Managed.</span>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="system-msg"
                >
                  Rahul joined using invite link
                </motion.div>

                {/* Message 2 */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                  className="msg-target relative"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[#2D7A4F] font-bold text-[11px]">Target Updated</span>
                    <span className="text-text-muted text-[10px]">10:15 AM</span>
                  </div>
                  <p className="text-[#E8E8E8] text-[13px] font-medium font-body leading-snug">
                    MASSIVE MOVEMENT. NIFTY Target 2 HIT. +100 Points Booked.
                  </p>
                </motion.div>

              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
