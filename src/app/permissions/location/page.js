"use client";

import { useRouter } from "next/navigation";

export default function LocationPermissionPage() {
  const router = useRouter();

  const allowLocation = () => {
    navigator.geolocation.getCurrentPosition(
      () => {
        router.push("/permissions/notification");
      },
      () => {
        alert("Location access denied");
      },
    );
  };

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col justify-center">
      <div className="text-center">
        <div className="text-7xl">📍</div>

        <h1 className="text-3xl font-bold mt-5">Enable Location</h1>

        <p className="text-gray-500 mt-3">
          We use your location to show nearby stores.
        </p>
      </div>

      <button
        onClick={allowLocation}
        className="
          mt-10
          bg-green-600
          text-white
          py-4
          rounded-2xl
          font-semibold
        "
      >
        Allow Location
      </button>
    </div>
  );
}
