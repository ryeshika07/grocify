import Link from "next/link";

export default function CategoryCard({ category }) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="
        flex
        flex-col
        items-center
        bg-white
        p-4
        rounded-xl
        shadow-sm
        hover:shadow-md
        transition
      "
    >
      <img
        src={category.image}
        alt={category.name}
        className="
          h-16
          w-16
          object-cover
          rounded-full
        "
      />

      <span className="mt-2 font-medium">{category.name}</span>
    </Link>
  );
}
