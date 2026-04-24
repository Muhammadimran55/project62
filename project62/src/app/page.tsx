"use client";
import React from "react";

const product = {
  id: 1,
  name: "Luxury Wooden Door",
  price: "PKR 18,000",
  img: "/Luxury Wooden Door.jpeg", // apni image public folder me daal dein
};

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-r from-yellow-100 via-amber-50 to-white px-6 py-12 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl border border-amber-300 p-10 flex flex-col md:flex-row items-center gap-10 max-w-6xl w-full">
        
        {/* Text Left */}
        <div className="flex-1">
          <h1 className="text-5xl font-extrabold text-amber-800 mb-6 drop-shadow">
            {product.name}
          </h1>
          <p className="text-gray-700 text-xl mb-6">{product.price}</p>
          <button className="bg-amber-700 text-white px-8 py-3 rounded-lg text-lg hover:bg-amber-900 transition">
            Buy Now
          </button>
        </div>

        {/* Image Right */}
        <div className="flex-1 flex justify-center">
          <img
            src={product.img}
            alt={product.name}
            className="w-full max-w-md rounded-xl shadow-lg border border-amber-200"
          />
        </div>
      </div>
    </main>
  );
};

export default HomePage;
