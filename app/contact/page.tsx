import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | The Capital Guru",
};

import { Mail, MessageCircle, Send, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-[80vh] flex flex-col items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary to-bg-primary pointer-events-none" />
      
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-semibold font-display tracking-tight text-white mb-4">
            Contact Support
          </h1>
          <p className="text-text-secondary font-body max-w-xl mx-auto">
            We are here to help. Reach out to us via any of the channels below or send a direct message.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          <a
            href="mailto:mahir@thecapitalguru.net"
            className="flex items-center gap-4 bg-bg-card p-6 border border-border rounded-xl hover:border-accent-gold/40 transition-all group hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(201,168,76,0.05)]"
          >
            <div className="w-12 h-12 rounded-lg bg-bg-secondary border border-border flex items-center justify-center group-hover:scale-105 transition-transform group-hover:border-accent-gold/30">
              <Mail className="w-5 h-5 text-accent-gold" />
            </div>
            <div>
              <h3 className="text-white font-medium font-body tracking-wide mb-1">Email</h3>
              <p className="text-text-muted text-sm font-body">mahir@thecapitalguru.net</p>
            </div>
          </a>

          <a
            href="https://t.me/TheCapitalGuruSupport"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-bg-card p-6 border border-border rounded-xl hover:border-[#0088cc]/40 transition-all group hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,136,204,0.05)]"
          >
            <div className="w-12 h-12 rounded-lg bg-bg-secondary border border-border flex items-center justify-center group-hover:scale-105 transition-transform group-hover:border-[#0088cc]/30">
              <Send className="w-5 h-5 text-[#0088cc]" />
            </div>
            <div>
              <h3 className="text-white font-medium font-body tracking-wide mb-1">Telegram Support</h3>
              <p className="text-text-muted text-sm font-body">@TheCapitalGuruSupport</p>
            </div>
          </a>

          <a
            href="https://wa.me/919106713107"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-bg-card p-6 border border-border rounded-xl hover:border-[#25D366]/40 transition-all group hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(37,211,102,0.05)]"
          >
            <div className="w-12 h-12 rounded-lg bg-bg-secondary border border-border flex items-center justify-center group-hover:scale-105 transition-transform group-hover:border-[#25D366]/30">
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
            </div>
            <div>
              <h3 className="text-white font-medium font-body tracking-wide mb-1">WhatsApp</h3>
              <p className="text-text-muted text-sm font-body">+91 9106713107</p>
            </div>
          </a>

          <a
            href="tel:+919106713107"
            className="flex items-center gap-4 bg-bg-card p-6 border border-border rounded-xl hover:border-accent-gold/40 transition-all group hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(201,168,76,0.05)]"
          >
            <div className="w-12 h-12 rounded-lg bg-bg-secondary border border-border flex items-center justify-center group-hover:scale-105 transition-transform group-hover:border-accent-gold/30">
              <Phone className="w-5 h-5 text-accent-gold" />
            </div>
            <div>
              <h3 className="text-white font-medium font-body tracking-wide mb-1">Phone Inquiry</h3>
              <p className="text-text-muted text-sm font-body">+91 9106713107</p>
            </div>
          </a>
        </div>

        <div className="bg-bg-card border border-border rounded-xl p-8 max-w-2xl mx-auto shadow-2xl">
          <h3 className="text-2xl font-display font-medium text-white tracking-tight border-b border-border pb-4 mb-6">
            Send a Quick Message
          </h3>

          <ContactForm />
        </div>
      </div>
    </div>
  );
}
