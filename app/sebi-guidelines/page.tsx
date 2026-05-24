import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'SEBI Guidelines',
  alternates: { canonical: 'https://thecapitalguru.net/sebi-guidelines' },
};

export default function SebiGuidelinesPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-[70vh] relative">
      <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] opacity-[0.02] mix-blend-screen pointer-events-none" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="font-display font-medium text-4xl sm:text-5xl tracking-tight text-white mb-8 border-b border-border pb-6">
          SEBI Guidelines
        </h1>

        <div className="prose prose-invert max-w-none text-text-secondary leading-relaxed font-body space-y-6">
          <p className="text-lg font-medium text-white p-6 bg-accent-gold/10 border border-accent-gold/30 rounded-lg">
            The Capital Guru is NOT registered with the Securities and Exchange
            Board of India (SEBI) as an Investment Adviser or Research Analyst.
          </p>

          <h3 className="text-white text-xl font-medium font-display mt-8">
            Educational Nature of Services
          </h3>
          <p>
            All content, signals, and setups provided by The Capital Guru are
            strictly for educational and learning purposes. We analyze the
            market based on publicly available data, technical analysis, and
            proprietary models to help our community understand market dynamics.
          </p>

          <h3 className="text-white text-xl font-medium font-display mt-8">
            Risk Disclosures (As per SEBI standards)
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Trading in derivatives (Futures and Options) involves substantial
              risk and may lead to a complete loss of capital.
            </li>
            <li>
              Past performance of any trading system, methodology, or signal
              does not guarantee future results.
            </li>
            <li>You should not trade with capital you cannot afford to lose.</li>
          </ul>

          <h3 className="text-white text-xl font-medium font-display mt-8">
            No Liability
          </h3>
          <p>
            We strongly advise all users to consult with a qualified,
            SEBI-registered financial advisor before making any investment
            decisions. The Capital Guru assumes no responsibility or liability
            for any financial losses, trading errors, or damages resulting from
            the use of our educational content.
          </p>

          <p className="border-t border-border pt-6 mt-8">
            <strong className="text-text-primary">Contact:</strong>{" "}
            <a
              href="mailto:mahir@thecapitalguru.net"
              className="text-accent-gold hover:text-white transition-colors"
            >
              mahir@thecapitalguru.net
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
