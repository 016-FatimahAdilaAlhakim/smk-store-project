import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p className="text-center py-20 text-[#6b7280]">Belum ada produk yang dijual.</p>;
  }

  return (
    <div className="w-full px-6 md:px-12 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8 w-full">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;