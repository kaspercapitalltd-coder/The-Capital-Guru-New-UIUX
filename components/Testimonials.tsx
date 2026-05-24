"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "motion/react";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "I've tried 5 different premium groups before this. The Capital Guru is the only one where the SL is small and the targets are massive. Recovered my past losses in 3 weeks.",
      name: "Rohan D.",
      role: "Full-Time Trader"
    },
    {
      quote: "The signal quality is unlike anything I've seen. Entry, SL, and targets all clearly defined. Made back my subscription cost in the first trade.",
      name: "Priya M.",
      role: "Intraday Specialist, Pune"
    },
    {
      quote: "Institutional grade is not just a tagline here. The analysis behind each signal is real. Down to entry zones, not just rough levels.",
      name: "Vikram T.",
      role: "Options Trader, Mumbai"
    },
    {
      quote: "Risk management is what sets them apart. They called the SL hit transparently and moved on. That's integrity I've never seen in any paid group.",
      name: "Sanjay P.",
      role: "NSE Trader, Ahmedabad"
    }
  ];

  return (
    <section className="py-24 bg-bg-secondary border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-semibold font-display tracking-tight mb-4 text-text-primary">
            The Elite Consortium
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto font-body">
            Don&apos;t take our word for it. Hear from traders who upgraded their trading arsenal.
          </p>
        </motion.div>

        <div className="pb-12 max-w-2xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true, el: ".swiper-pagination-custom", bulletClass: "dot", bulletActiveClass: "active" }}
            autoplay={{ delay: 4000, disableOnInteraction: true }}
            className="w-full"
          >
            {testimonials.map((test, index) => (
              <SwiperSlide key={index}>
                <div className="testimonial-card">
                  <p className="testimonial-text">
                    &quot;{test.quote}&quot;
                  </p>
                  <div className="testimonial-attribution">
                    <div className="testimonial-avatar">
                      {test.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="testimonial-name">
                        {test.name}
                      </h4>
                      <p className="testimonial-role">{test.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-pagination-custom testimonial-dots" />
        </div>
      </div>
    </section>
  );
}
