import React from "react";

export default function ProductForm({ product, setProduct, onAdd, onUpdate }) {
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(product);
  };

  return (
    <div className="bg-[#191624] border border-purple-900/50 rounded-2xl p-6 sticky top-6">
      <h2 className="text-xl font-bold text-purple-300 mb-2">
        {product.id !== null ? "Edit Product" : "Add New Product"}
      </h2>

      <p className="text-gray-400 text-sm mb-7">
        Fill in the product information below.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm text-gray-300 mb-2">Model</label>
          <input
            type="text"
            name="model"
            placeholder="Enter product model"
            value={product.model}
            onChange={handleChange}
            required
            className="w-full bg-[#0f0d17] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-2">Vendor</label>
          <input
            type="text"
            name="vendor"
            placeholder="Enter vendor"
            value={product.vendor}
            onChange={handleChange}
            required
            className="w-full bg-[#0f0d17] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-2">Price</label>
          <input
            type="number"
            name="price"
            placeholder="Enter price"
            value={product.price}
            onChange={handleChange}
            min="0"
            required
            className="w-full bg-[#0f0d17] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-2">Image URL</label>
          <input
            type="text"
            name="imageUrl"
            placeholder="Enter image URL"
            value={product.imageUrl}
            onChange={handleChange}
            required
            className="w-full bg-[#0f0d17] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 rounded-lg transition cursor-pointer"
        >
          ADD PRODUCT
        </button>

        <button
          type="button"
          onClick={onUpdate}
          disabled={product.id === null}
          className="w-full bg-[#493477] hover:bg-[#6845a8] text-white font-semibold py-3 rounded-lg transition-all duration-300 cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          UPDATE PRODUCT
        </button>
      </form>
    </div>
  );
}
