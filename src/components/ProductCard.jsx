import React from "react";

function ProductCard({ item, onAddToCart }) {
  const formatRupiah = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-xs border border-black/[0.04] flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-[220px] object-cover"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
        }}
      />
      <div className="p-6 flex-grow flex flex-col">
        <span className="text-blue-900 text-[0.75rem] uppercase tracking-widest text-[#4f46e5] font-bold mb-2">
          {item.category}
        </span>
        <h3 className="text-[1.1rem] font-bold text-[#111827] mb-2 leading-tight">{item.name}</h3>
        <p className="text-[0.9rem] text-[#6b7280] leading-relaxed line-clamp-2 mb-6 h-[48px]">
          {item.desc}
        </p>

        <div className="mt-auto flex justify-between items-center">
          <span className="text-blue-900 text-[1.2rem] font-extrabold">
            {formatRupiah(item.price)}
          </span>
          <button 
            className="bg-[#f3f4f6] text-gray-600 px-4 py-2.5 rounded-lg font-bold transition-all hover:bg-blue-900 hover:text-white cursor-pointer" 
            onClick={() => onAddToCart(item)}
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;