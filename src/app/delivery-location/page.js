"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeliveryLocationPage() {
  const router = useRouter();

  const [address, setAddress] = useState("");

  const saveLocation = () => {
    if (!address) {
      alert("Enter address");
      return;
    }

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold">Delivery Address</h1>

      <p className="text-gray-500 mt-2">
        Where should we deliver your groceries?
      </p>

      <textarea
        rows={5}
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter complete address"
        className="
          mt-8
          w-full
          border
          rounded-2xl
          p-4
          resize-none
          bg-white
        "
      />

      <button
        onClick={saveLocation}
        className="
          w-full
          bg-green-600
          text-white
          py-4
          rounded-2xl
          mt-6
          font-semibold
        "
      >
        Save Address
      </button>
    </div>
  );
}
