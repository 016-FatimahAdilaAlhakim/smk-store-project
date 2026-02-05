// import React from "react";


// function CartSidebar({ isOpen, closeCart, cartItems, updateQty, removeItem }) {
//   // Hitung Total Harga
//   const totalPrice = cartItems.reduce(
//     (total, item) => total + item.price * item.qty,
//     0,
//   );


//   const formatRupiah = (num) => {
//     return new Intl.NumberFormat("id-ID", {
//       style: "currency",
//       currency: "IDR",
//       minimumFractionDigits: 0,
//     }).format(num);
//   };


//   return (
//     <>
//       {/* Overlay Gelap */}
//       <div
//         className={`cart-overlay ${isOpen ? "open" : ""}`}
//         onClick={closeCart}
//       ></div>


//       {/* Sidebar Putih */}
//       <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
//         <div className="cart-header">
//           <h2>Keranjang Belanja</h2>
//           <button className="close-btn" onClick={closeCart}>
//             &times;
//           </button>
//         </div>


//         <div className="cart-items">
//           {cartItems.length === 0 ? (
//             <p
//               style={{ textAlign: "center", marginTop: "50px", color: "#999" }}
//             >
//               Keranjang masih kosong 😢
//             </p>
//           ) : (
//             cartItems.map((item) => (
//               <div key={item.id} className="cart-item">
//                 <img src={item.image} alt={item.name} className="cart-img" />
//                 <div className="item-info">
//                   <h4>{item.name}</h4>
//                   <div style={{ fontSize: "0.85rem", color: "#666" }}>
//                     {formatRupiah(item.price)}
//                   </div>
//                 </div>


//                 {/* Kontrol Jumlah Barang */}
//                 <div className="qty-control">
//                   <button
//                     className="qty-btn"
//                     onClick={() => updateQty(item.id, -1)}
//                   >
//                     -
//                   </button>
//                   <span style={{ fontSize: "0.9rem" }}>{item.qty}</span>
//                   <button
//                     className="qty-btn"
//                     onClick={() => updateQty(item.id, 1)}
//                   >
//                     +
//                   </button>
//                 </div>


//                 {/* Tombol Hapus */}
//                 <button
//                   onClick={() => removeItem(item.id)}
//                   style={{
//                     border: "none",
//                     background: "transparent",
//                     color: "red",
//                     cursor: "pointer",
//                     marginLeft: "10px",
//                   }}
//                 >
//                   🗑️
//                 </button>
//               </div>
//             ))
//           )}
//         </div>


//         {/* Footer Sidebar (Total & Checkout) */}
//         {cartItems.length > 0 && (
//           <div className="cart-footer">
//             <div className="total-row">
//               <span>Total:</span>
//               <span>{formatRupiah(totalPrice)}</span>
//             </div>
//             <button
//               className="checkout-btn"
//               onClick={() =>
//                 alert(
//                   "Terima kasih sudah berbelanja! Fitur Payment belum tersedia.",
//                 )
//               }
//             >
//               Checkout Sekarang
//             </button>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }


// export default CartSidebar;

import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function CartSidebar({ isOpen, closeCart, cartItems = [], updateQty }) {
  const [view, setView] = useState("cart");

  const totalPrice = cartItems.reduce(
    (total, item) => total + (item.price || 0) * (item.qty || 0),
    0,
  );

  const formatRupiah = (num) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  const handleCloseSidebar = () => {
    setView("cart");
    closeCart();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-[99] transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={handleCloseSidebar}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[400px] bg-white z-[100] shadow-2xl transition-all duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#111827]">
            {view === "cart" && "Keranjang"}
            {view === "qr" && "Pembayaran"}
            {view === "struk" && "Struk Digital"}
          </h2>
          <button 
            className="text-2xl text-gray-400 hover:text-red-500 cursor-pointer" 
            onClick={handleCloseSidebar}
          >
            &times;
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5 pb-32">
          {/* VIEW 1: CART */}
          {view === "cart" && (
            cartItems.length === 0 ? (
              <p className="text-center mt-12 text-gray-500">Keranjang kosong</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 mb-4 border-b border-gray-50 pb-4 items-center">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-[#111827] leading-tight">{item.name}</h4>
                    <small className="text-indigo-600 font-medium">{formatRupiah(item.price)}</small>
                  </div>
                  <div className="flex items-center gap-3 bg-gray-100 px-3 py-1 rounded-md">
                    <button className="font-bold cursor-pointer" onClick={() => updateQty(item.id, -1)}>-</button>
                    <span className="text-sm font-bold">{item.qty}</span>
                    <button className="font-bold cursor-pointer" onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                </div>
              ))
            )
          )}

          {/* VIEW 2: QR CODE */}
          {view === "qr" && (
            <div className="text-center mt-4">
              <p className="mb-4 text-gray-600">Scan QRIS SMK Store:</p>
              <div className="inline-block bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <QRCodeCanvas
                  value={`PAYMENT-SMK-STORE-${totalPrice}`}
                  size={200}
                  includeMargin={true}
                />
              </div>
              <h3 className="text-2xl font-extrabold text-[#27ae60] mt-6">
                {formatRupiah(totalPrice)}
              </h3>
              <button
                className="w-full mt-8 bg-[#27ae60] text-white py-4 rounded-xl font-bold hover:bg-[#219150] transition-colors cursor-pointer"
                onClick={() => setView("struk")}
              >
                Konfirmasi Sudah Bayar
              </button>
            </div>
          )}

          {/* VIEW 3: STRUK */}
          {view === "struk" && (
            <div className="bg-[#fffef0] p-6 border border-dashed border-gray-800 font-mono shadow-md">
              <div className="text-center mb-4">
                <strong className="block text-lg">SMK STORE PROJECT</strong>
                <small className="text-gray-600">Bukti Pembayaran Lunas</small>
                <p className="my-2">=========================</p>
              </div>
              
              <div className="space-y-2 mb-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs">
                    <span>{item.name} (x{item.qty})</span>
                    <span>{formatRupiah(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              
              <p className="my-2 text-center">=========================</p>
              <div className="flex justify-between font-bold text-sm">
                <span>TOTAL</span>
                <span>{formatRupiah(totalPrice)}</span>
              </div>
              
              <div className="text-center mt-8">
                <small className="block mb-4 italic text-gray-600 text-[10px]">Terima kasih sudah berbelanja!</small>
                <button
                  onClick={handleCloseSidebar}
                  className="w-full border border-gray-800 py-2 text-xs font-bold hover:bg-gray-800 hover:text-white transition-all cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Area (Sticky) */}
        {view === "cart" && cartItems.length > 0 && (
          <div className="absolute bottom-0 w-full p-5 bg-white border-t border-gray-100">
            <div className="flex justify-between items-center mb-4 font-bold text-lg">
              <span className="text-gray-500">Total:</span>
              <span className="text-[#111827]">{formatRupiah(totalPrice)}</span>
            </div>
            <button
              className="w-full bg-[#4f46e5] text-white py-4 rounded-xl font-bold hover:bg-[#4338ca] transition-all cursor-pointer shadow-lg shadow-indigo-100"
              onClick={() => setView("qr")}
            >
              Bayar Sekarang
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartSidebar;
