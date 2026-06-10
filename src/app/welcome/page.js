"use client";

import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="h-screen flex flex-col justify-center p-6">
      <h1 className="text-4xl font-bold">Welcome to Grocify</h1>

      <p className="mt-4 text-gray-600">
        Order fresh groceries from your nearby stores.
      </p>

      <button
        onClick={() => router.push("/auth/login")}
        className="
          mt-10
          bg-green-600
          text-white
          py-4
          rounded-xl
        "
      >
        Get Started
      </button>
    </div>
  );
}
