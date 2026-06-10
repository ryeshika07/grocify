"use client";

import { useRouter } from "next/navigation";

export default function NotificationPage() {
  const router = useRouter();

  const continueApp = async () => {
    if ("Notification" in window) {
      await Notification.requestPermission();
    }

    router.push("/delivery-location");
  };

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col justify-center">
      <div className="text-center">
        <div className="text-7xl">🔔</div>

        <h1 className="text-3xl font-bold mt-5">Notifications</h1>

        <p className="text-gray-500 mt-3">Stay updated with your orders.</p>
      </div>

      <button
        onClick={continueApp}
        className="
          mt-10
          bg-green-600
          text-white
          py-4
          rounded-2xl
          font-semibold
        "
      >
        Continue
      </button>
    </div>
  );
}
