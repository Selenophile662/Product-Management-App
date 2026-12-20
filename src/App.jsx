import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import ProductForm from "./Components/ProductForm";
import ProductList from "./Components/ProductList";

export default function App() {
  const [products, setProducts] = useState([]);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const [product, setProduct] = useState({
    id: null,
    model: "",
    vendor: "",
    price: "",
    imageUrl: "",
  });

  const [sortOrder, setSortOrder] = useState("asc");

  const handleAdd = (newProduct) => {
    setProducts([...products, { ...newProduct, id: Date.now() }]);

    setProduct({
      id: null,
      model: "",
      vendor: "",
      price: "",
      imageUrl: "",
    });
  };

  const handleEdit = (selectedProduct) => {
    setProduct({ ...selectedProduct });
  };

  const handleUpdate = () => {
    if (product.id === null) return;

    setProducts(
      products.map((item) => (item.id === product.id ? product : item)),
    );

    setProduct({
      id: null,
      model: "",
      vendor: "",
      price: "",
      imageUrl: "",
    });
  };

  const handleDelete = (id) => {
    setProducts(products.filter((item) => item.id !== id));

    if (product.id === id) {
      setProduct({
        id: null,
        model: "",
        vendor: "",
        price: "",
        imageUrl: "",
      });
    }
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (sortOrder === "asc") {
      return Number(a.price) - Number(b.price);
    }

    return Number(b.price) - Number(a.price);
  });

  return (
    <div className="min-h-screen bg-[#0c0b12] text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-purple-300">
            Product Management
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your products in one place.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6 gap-4">
              <div>
                <h2 className="text-xl font-semibold">Products</h2>

                <p className="text-sm text-gray-400 mt-1">
                  {products.length} products available
                </p>
              </div>

              <div className="relative w-52">
                <button
                  type="button"
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="w-full flex justify-between items-center bg-[#191624] border border-purple-900/60 text-purple-200 px-4 py-3 rounded-xl text-sm cursor-pointer transition-all duration-300 hover:border-purple-500 hover:bg-[#211c30] active:scale-95"
                >
                  {sortOrder === "asc"
                    ? "Price: Low to High"
                    : "Price: High to Low"}

                  <FaChevronDown
                    className={`transition-transform duration-300 ${
                      isSortOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`absolute top-full left-0 w-full mt-2 bg-[#191624] border border-purple-900/60 rounded-xl p-1 shadow-xl z-50 transition-all duration-300 origin-top ${
                    isSortOpen
                      ? "opacity-100 scale-100 visible translate-y-0"
                      : "opacity-0 scale-95 invisible -translate-y-2"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSortOrder("asc");
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 mb-2 rounded-lg text-sm cursor-pointer transition-all duration-200 ${
                      sortOrder === "asc"
                        ? "bg-purple-600 text-white"
                        : "text-gray-300 hover:bg-purple-600 hover:text-white"
                    }`}
                  >
                    Price: Low to High
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSortOrder("desc");
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm cursor-pointer transition-all duration-200 ${
                      sortOrder === "desc"
                        ? "bg-purple-600 text-white"
                        : "text-gray-300 hover:bg-purple-600 hover:text-white"
                    }`}
                  >
                    Price: High to Low
                  </button>
                </div>
              </div>
            </div>

            <ProductList
              products={sortedProducts}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>

          <div className="lg:col-span-1">
            <ProductForm
              product={product}
              setProduct={setProduct}
              onAdd={handleAdd}
              onUpdate={handleUpdate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
