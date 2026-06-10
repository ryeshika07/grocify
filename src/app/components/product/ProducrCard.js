"use client";

export default function ProductCard({ product }) {
  return (
    <div
      className="
        bg-white
        rounded-2xl
        shadow-sm
        p-4
        hover:shadow-lg
        transition
      "
    >
      <img
        src={product.image}
        alt={product.name}
        className="
          h-40
          w-full
          object-cover
          rounded-xl
        "
      />

      <h3 className="font-semibold mt-3">{product.name}</h3>

      <p className="text-green-600 font-bold mt-1">₹{product.price}</p>

      <button
        className="
          mt-3
          w-full
          bg-green-600
          text-white
          py-2
          rounded-xl
        "
      >
        Add to Cart
      </button>
    </div>
  );
}
