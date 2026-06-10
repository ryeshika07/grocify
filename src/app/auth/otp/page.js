"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OTPPage() {
  const router = useRouter();
  const [otp, setOtp] = useState("");

  const verifyOTP = () => {
    if (otp.length !== 6) {
      alert("Enter valid OTP");
      return;
    }

    router.push("/delivery-location");
  };

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-5">
      <div className="bg-white w-full rounded-3xl shadow-xl p-6">
        <div className="text-center">
          <div className="text-6xl">🔐</div>

          <h1 className="text-3xl font-bold mt-4">Verify OTP</h1>

          <p className="text-gray-500 mt-2">
            Enter the 6 digit code sent to your phone
          </p>
        </div>

        <input
          type="text"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          placeholder="123456"
          className="
            w-full
            border-2
            border-gray-200
            rounded-2xl
            p-4
            text-center
            text-2xl
            tracking-[10px]
            mt-8
          "
        />

        <button
          onClick={verifyOTP}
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
          Verify OTP
        </button>

        <button
          className="
            w-full
            mt-4
            text-green-600
            font-semibold
          "
        >
          Resend OTP
        </button>
      </div>
    </main>
  );
}
