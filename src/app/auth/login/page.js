"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const sendOTP = () => {
    if (phone.length !== 10) {
      alert("Enter valid mobile number");
      return;
    }

    router.push("/auth/otp");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Login</h1>

      <p className="mt-2 text-gray-500">Enter your mobile number</p>

      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="9876543210"
        className="
          w-full
          border
          p-4
          rounded-xl
          mt-6
        "
      />

      <button
        onClick={sendOTP}
        className="
          w-full
          bg-green-600
          text-white
          py-4
          rounded-xl
          mt-6
        "
      >
        Send OTP
      </button>
    </div>
  );
}
