"use client";

import { useState } from "react";
import { products, type Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import OrderModal from "@/components/OrderModal";

export default function ProductCatalog() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrder = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <section id="catalogue" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-rawly-green/10 px-4 py-1.5 text-sm font-medium text-rawly-green">
            Offres vérifiées
          </span>
          <h2 className="text-3xl font-bold text-rawly-green-dark sm:text-4xl">
            Catalogue produits
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-rawly-green-dark/60">
            Chaque offre a été identifiée, contrôlée et publiée par notre équipe
            terrain. Cliquez sur &laquo;&nbsp;Passer commande&nbsp;&raquo; pour
            simuler une demande d&apos;achat.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onOrder={handleOrder} />
          ))}
        </div>
      </div>

      <OrderModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
