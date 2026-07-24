"use client";

import { useEffect, useState } from "react";
import { formatPrice, type Product } from "@/data/products";

type OrderModalProps = {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
};

export default function OrderModal({ product, isOpen, onClose }: OrderModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setSubmitted(false);
    }
  }, [isOpen, product]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const total = product.price * quantity;

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-rawly-green-dark/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Fermer la modale"
      />

      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        {!submitted ? (
          <>
            <div className="border-b border-rawly-green/10 bg-rawly-cream px-6 py-5">
              <div className="flex items-center gap-4">
                <span className="text-4xl" aria-hidden="true">
                  {product.emoji}
                </span>
                <div>
                  <h2 id="order-modal-title" className="text-lg font-bold text-rawly-green-dark">
                    {product.name}
                  </h2>
                  <p className="text-sm text-rawly-green-dark/60">{product.packaging}</p>
                </div>
              </div>
            </div>

            <div className="space-y-5 px-6 py-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-rawly-green-dark/60">Prix unitaire</span>
                <span className="font-semibold text-rawly-green-dark">
                  {formatPrice(product.price)}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-rawly-green-dark/60">Origine</span>
                <span className="font-semibold text-rawly-green-dark">{product.origin}</span>
              </div>

              <div>
                <label
                  htmlFor="quantity"
                  className="mb-2 block text-sm font-medium text-rawly-green-dark"
                >
                  Quantité
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-rawly-green/20 text-lg font-bold text-rawly-green transition-colors hover:bg-rawly-cream"
                    aria-label="Diminuer la quantité"
                  >
                    −
                  </button>
                  <input
                    id="quantity"
                    type="number"
                    min={1}
                    max={999}
                    value={quantity}
                    onChange={(e) => {
                      const value = parseInt(e.target.value, 10);
                      if (!isNaN(value) && value >= 1) setQuantity(value);
                    }}
                    className="w-full rounded-lg border border-rawly-green/20 px-4 py-2 text-center text-lg font-semibold text-rawly-green-dark focus:border-rawly-green focus:outline-none focus:ring-2 focus:ring-rawly-green/20"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-rawly-green/20 text-lg font-bold text-rawly-green transition-colors hover:bg-rawly-cream"
                    aria-label="Augmenter la quantité"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-rawly-green/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-rawly-green-dark">Total estimé</span>
                  <span className="text-2xl font-bold text-rawly-green">
                    {formatPrice(total)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-rawly-green-dark/50">
                  Livraison incluse · Transaction sécurisée par Rawly
                </p>
              </div>
            </div>

            <div className="flex gap-3 border-t border-rawly-green/10 px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-rawly-green/20 py-3 text-sm font-semibold text-rawly-green-dark transition-colors hover:bg-rawly-cream"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="flex-1 rounded-xl bg-rawly-green py-3 text-sm font-semibold text-white transition-colors hover:bg-rawly-green-dark"
              >
                Confirmer la demande
              </button>
            </div>
          </>
        ) : (
          <div className="px-6 py-10 text-center">
            <span className="text-5xl" aria-hidden="true">
              ✅
            </span>
            <h2 className="mt-4 text-xl font-bold text-rawly-green-dark">
              Demande enregistrée !
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-rawly-green-dark/60">
              Votre demande de {quantity} × {product.name} ({formatPrice(total)})
              a été transmise. Notre équipe vous contactera pour finaliser la
              transaction sécurisée.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-rawly-green py-3 text-sm font-semibold text-white transition-colors hover:bg-rawly-green-dark"
            >
              Fermer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
