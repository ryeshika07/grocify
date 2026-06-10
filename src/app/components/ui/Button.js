export default function Button({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="
        w-full
        bg-green-600
        hover:bg-green-700
        text-white
        py-3
        rounded-xl
        font-semibold
        transition-all
      "
    >
      {children}
    </button>
  );
}
