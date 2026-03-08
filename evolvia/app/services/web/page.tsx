import Link from "next/link";

export default function ServicesWebPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1
        className="text-3xl md:text-5xl text-white mb-4 text-center"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        Création de sites web
      </h1>
      <p className="text-gray-400 text-lg mb-8 text-center max-w-xl">
        Des sites professionnels livrés en 3 jours. Mobile-first, IA native,
        résultats garantis.
      </p>
      <Link
        href="/pricing"
        className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-full text-sm font-medium transition-all btn-glow"
      >
        Voir nos offres →
      </Link>
    </section>
  );
}
