"use client";

import { formatPrice, type Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  onOrder: (product: Product) => void;
};

export default function ProductCard({ product, onOrder }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-rawly-green/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-center bg-rawly-cream px-6 py-10">
        <span className="text-6xl transition-transform group-hover:scale-110" aria-hidden="true">
          {product.emoji}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-1 flex items-center gap-2">
          <span className="rounded-full bg-rawly-green/10 px-2.5 py-0.5 text-xs font-medium text-rawly-green">
            Vérifié
          </span>
        </div>

        <h3 className="text-lg font-semibold text-rawly-green-dark">{product.name}</h3>

        <p className="mt-1 text-sm text-rawly-green-dark/60">
          📍 {product.origin}
        </p>

        <p className="mt-1 text-sm text-rawly-green-dark/60">
          📦 {product.packaging}
        </p>

        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-2xl font-bold text-rawly-green">
            {formatPrice(product.price)}
          </span>
          <span className="text-sm text-rawly-green-dark/50">/ unité</span>
        </div>

        <button
          type="button"
          onClick={() => onOrder(product)}
          className="mt-auto pt-6 w-full rounded-xl bg-rawly-green py-3 text-sm font-semibold text-white transition-colors hover:bg-rawly-green-dark"
        >
          Passer commande
        </button>
      </div>
    </article>
  );
}
