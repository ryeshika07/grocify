"use client";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder="Search products..."
      className="
        w-full
        p-4
        border
        rounded-xl
        shadow-sm
        focus:ring-2
        focus:ring-green-500
        outline-none
      "
    />
  );
}
