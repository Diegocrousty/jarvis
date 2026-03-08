import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "Sites web", href: "/services/web" },
    { label: "IA & Chatbot", href: "/pricing" },
    { label: "Retainer mensuel", href: "/pricing" },
    { label: "Evolvia Compta", href: "/services/compta" },
  ],
  Pages: [
    { label: "Accueil", href: "/" },
    { label: "Pourquoi Evolvia", href: "/pourquoi" },
    { label: "Réalisations", href: "/realisations" },
    { label: "Offres", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
  Légal: [
    { label: "Mentions légales", href: "#" },
    { label: "CGV", href: "#" },
    { label: "Politique de confidentialité", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-dark">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-0.5 mb-4">
              <span
                className="text-xl tracking-tight text-white"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                EVOLVIA
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mb-3" />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Votre présence en ligne.
              <br />
              En 3 jours.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-medium text-white mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © 2026 Evolvia. Fait avec IA en France.
          </p>
          <p className="text-xs text-gray-600">
            contact@evolvia.fr
          </p>
        </div>
      </div>
    </footer>
  );
}
