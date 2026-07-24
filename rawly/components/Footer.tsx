export default function Footer() {
  return (
    <footer id="contact" className="border-t border-rawly-green/10 bg-rawly-green-dark px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl" aria-hidden="true">
                🌱
              </span>
              <span className="text-xl font-bold">Rawly</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Plateforme numérique de mise en marché de produits agricoles.
              Intermédiaire de confiance entre producteurs et acheteurs.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Notre promesse</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>✓ Transparence totale sur chaque offre</li>
              <li>✓ Contrôles qualité rigoureux</li>
              <li>✓ Prise en charge complète de la transaction</li>
              <li>✓ Reversement sécurisé aux producteurs</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>📧 contact@rawly.sn</li>
              <li>📞 +221 33 000 00 00</li>
              <li>📍 Dakar, Sénégal</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/50">
          © {new Date().getFullYear()} Rawly — Démonstration · Tous droits réservés
        </div>
      </div>
    </footer>
  );
}
