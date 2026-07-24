export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rawly-green-dark via-rawly-green to-rawly-green-light px-6 py-20 text-white">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/5" />

      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
            Intermédiaire de confiance
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Des produits agricoles vérifiés, de la terre à votre entrepôt
          </h1>

          <p className="mb-8 text-lg leading-relaxed text-white/85">
            Rawly n&apos;est pas une marketplace classique. Notre équipe identifie,
            vérifie, négocie et publie chaque offre après contrôle qualité
            rigoureux — pour simplifier les échanges entre producteurs et
            acheteurs.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#catalogue"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-rawly-green-dark transition-colors hover:bg-rawly-cream"
            >
              Parcourir le catalogue
            </a>
            <a
              href="#comment-ca-marche"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Notre modèle
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            {
              step: "01",
              title: "Identification terrain",
              description:
                "Nous repérons les producteurs et évaluons la qualité sur place.",
            },
            {
              step: "02",
              title: "Vérification & négociation",
              description:
                "Contrôles qualité, prix négociés et offres publiées par notre équipe.",
            },
            {
              step: "03",
              title: "Transaction sécurisée",
              description:
                "Collecte, livraison incluse et reversement des fonds au producteur.",
            },
          ].map((item) => (
            <div
              key={item.step}
              id={item.step === "01" ? "comment-ca-marche" : undefined}
              className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
            >
              <span className="text-sm font-bold text-rawly-gold">{item.step}</span>
              <h3 className="mt-2 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
