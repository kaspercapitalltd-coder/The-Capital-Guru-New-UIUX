"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("hideAnnouncementBar") !== "true") {
      setIsVisible(true);
    }
  }, []);

  const hideBar = () => {
    setIsVisible(false);
    localStorage.setItem("hideAnnouncementBar", "true");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
          className="overflow-hidden"
        >
          <div className="announcement-bar">
            <span className="announcement-dot"></span>
            <span>
              Launch Offer &mdash; First 50 members get 25% OFF. Use code <strong>LAUNCH50</strong> at checkout.
            </span>
            <button onClick={hideBar} className="announcement-close" aria-label="Close announcement">
              <X size={12} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
