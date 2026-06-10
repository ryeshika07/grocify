"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/permissions/location");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-600 via-emerald-500 to-green-800 flex items-center justify-center">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300/20 rounded-full blur-3xl"></div>

      {/* Floating Grocery Icons */}
      <div className="absolute top-20 left-10 text-5xl animate-bounce">🥦</div>

      <div className="absolute top-28 right-10 text-5xl animate-pulse">🍎</div>

      <div className="absolute bottom-24 left-16 text-5xl animate-bounce">
        🥕
      </div>

      <div className="absolute bottom-28 right-16 text-5xl animate-pulse">
        🥛
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6">
        {/* Logo Section */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-52 h-52 bg-white/20 rounded-full blur-2xl animate-pulse"></div>

          <div className="relative bg-white/10 backdrop-blur-xl p-4 rounded-full border border-white/20 shadow-2xl">
            <Image
              src="/grocify-logo.jpeg"
              alt="Grocify Logo"
              width={180}
              height={180}
              priority
              className="rounded-full object-cover animate-float"
            />
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="mt-8 text-6xl font-extrabold text-white tracking-wide">
          Grocify
        </h1>

        {/* Tagline */}
        <p className="mt-3 text-lg text-green-100">
          Groceries delivered to your doorstep in minutes
        </p>

        {/* Delivery Badge */}
        <div className="mt-6 inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
          <span className="w-2 h-2 rounded-full bg-lime-300 animate-ping"></span>
          <span className="text-white text-sm font-medium">
            10-Minute Delivery
          </span>
        </div>

        {/* Loader */}
        <div className="mt-12 w-64 mx-auto">
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="loading-bar h-full bg-white rounded-full"></div>
          </div>

          <p className="mt-3 text-sm text-green-100">
            Preparing your fresh groceries...
          </p>
        </div>
      </div>

      <style jsx>{`
        .loading-bar {
          width: 100%;
          animation: loading 3s linear forwards;
          transform: translateX(-100%);
        }

        @keyframes loading {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0%);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
