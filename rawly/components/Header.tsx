export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rawly-green/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">
            🌱
          </span>
          <span className="text-xl font-bold tracking-tight text-rawly-green-dark">
            Rawly
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-rawly-green-dark/70 sm:flex">
          <a href="#catalogue" className="transition-colors hover:text-rawly-green">
            Catalogue
          </a>
          <a href="#comment-ca-marche" className="transition-colors hover:text-rawly-green">
            Comment ça marche
          </a>
          <a href="#contact" className="transition-colors hover:text-rawly-green">
            Contact
          </a>
        </nav>

        <a
          href="#catalogue"
          className="rounded-full bg-rawly-green px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rawly-green-dark"
        >
          Voir les offres
        </a>
      </div>
    </header>
  );
}
