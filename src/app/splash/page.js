"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/welcome");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="h-screen bg-gradient-to-br from-green-500 to-emerald-700 flex flex-col justify-center items-center">
      <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-2xl">
        <span className="text-5xl">🛒</span>
      </div>

      <h1 className="text-white text-5xl font-bold mt-6">Grocify</h1>

      <p className="text-green-100 mt-2">Fresh groceries in minutes</p>
    </div>
  );
}
