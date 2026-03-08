export default function ServicesComptaPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-gray-400 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
        Bientôt disponible
      </div>
      <h1
        className="text-3xl md:text-5xl text-white mb-4 text-center"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        Evolvia Compta
      </h1>
      <p className="text-gray-400 text-lg mb-4 text-center max-w-xl">
        Votre comptabilité, simplifiée par l&apos;IA. Lancement prévu Q3 2026.
      </p>
      <p className="text-gray-600 text-sm text-center">
        Inscrivez-vous à notre newsletter pour être informé du lancement.
      </p>
    </section>
  );
}
