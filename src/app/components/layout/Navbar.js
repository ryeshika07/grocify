"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      className="
        sticky
        top-0
        z-50
        bg-white
        shadow-md
        px-5
        py-4
        flex
        justify-between
        items-center
      "
    >
      <Link href="/" className="text-2xl font-bold text-green-600">
        Grocify
      </Link>

      <Link
        href="/cart"
        className="
          bg-green-600
          text-white
          px-4
          py-2
          rounded-lg
        "
      >
        Cart
      </Link>
    </nav>
  );
}
