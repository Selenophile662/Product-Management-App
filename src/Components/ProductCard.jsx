import React from "react";

export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="bg-[#191624] border border-gray-800 rounded-xl overflow-hidden hover:border-purple-700 transition">
      <div className="bg-[#211c2c] h-48 w-full overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.model}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5">
        <p className="text-purple-400 text-sm mb-2">{product.vendor}</p>

        <h3 className="text-lg font-semibold text-white truncate">
          {product.model}
        </h3>

        <p className="text-xl font-bold text-purple-300 mt-3">
          {product.price} ₼
        </p>

        <div className="flex gap-3 mt-5">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 bg-purple-600 hover:bg-purple-500 py-2 rounded-lg text-sm font-semibold transition cursor-pointer"
          >
            EDIT
          </button>

          <button
            onClick={() => onDelete(product.id)}
            className="flex-1 bg-[#493477] hover:bg-[#6845a8] text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300 cursor-pointer active:scale-95"
          >
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
}
