import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {products.length === 0 ? (
        <div className="col-span-full bg-[#191624] border border-gray-800 rounded-xl p-12 text-center">
          <p className="text-gray-400">No products available yet.</p>
          <p className="text-gray-500 text-sm mt-2">
            Add your first product using the form.
          </p>
        </div>
      ) : (
        products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}
