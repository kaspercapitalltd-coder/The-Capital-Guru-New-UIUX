import Link from "next/link";
import Image from "next/image";
import { Mail, Send, MessageCircle } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-8 h-8">
                <Image
                  src="https://i.ibb.co/kgZG4DDQ/122151.png"
                  alt="The Capital Guru"
                  fill
                  sizes="32px"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <span className="footer-brand-name">
                THE CAPITAL GURU
              </span>
            </Link>
            <p className="footer-tagline">
              Institutional-grade NSE/BSE F&O signals delivered in real-time. Built for the elite top 1% of traders.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Pricing", path: "/plans" },
                { name: "About Us", path: "/#about" },
                { name: "Market Intel", path: "/#intelligence" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="footer-link"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">
              Legal
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Terms of Service", path: "/terms" },
                { name: "Privacy Policy", path: "/privacy-policy" },
                { name: "Disclaimer", path: "/disclaimer" },
                { name: "Refund Policy", path: "/refund-policy" },
                { name: "SEBI Guidelines", path: "/sebi-guidelines" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="footer-link"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">SUPPORT</h4>
            <div className="flex flex-col space-y-3 mt-4">
              <a href="mailto:mahir@thecapitalguru.net" className="footer-contact-item">
                <Mail size={16} strokeWidth={1.5} />
                mahir@thecapitalguru.net
              </a>
              <a href="https://t.me/TheCapitalGuruSupport" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                <Send size={16} strokeWidth={1.5} />
                @TheCapitalGuruSupport
              </a>
              <a href="https://wa.me/919106713107?text=Hi%2C%20I%20want%20to%20know%20more%20about%20The%20Capital%20Guru%20signals" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                <MessageCircle size={16} strokeWidth={1.5} />
                +91 91067 13107
              </a>
            </div>
          </div>
        </div>

        <div className="footer-disclaimer">
          <p className="mb-2">
            &copy; {currentYear} The Capital Guru. All rights reserved. | thecapitalguru.net
          </p>
          <p>
            NOT SEBI REGISTERED. ALL SIGNALS FOR EDUCATIONAL PURPOSES ONLY.
          </p>
        </div>
      </div>
    </footer>
  );
}
