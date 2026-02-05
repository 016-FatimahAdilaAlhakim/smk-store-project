import React from "react";

function Header({ cartCount, onOpenCart }) {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 md:px-12 py-4 flex justify-between items-center">
      <div className="text-2xl font-extrabold text-blue-900">SMK Store</div>

      <button 
        className="bg-blue-900 text-white px-4 py-2 rounded-full font-semibold transition-transform hover:scale-105 active:scale-95 flex items-center gap-2" 
        onClick={onOpenCart}
      >
        🛒 <span className="text-[10px] px-2 py-0.5 rounded-full">{cartCount}</span>
      </button>
    </nav>
  );
}

export default Header;