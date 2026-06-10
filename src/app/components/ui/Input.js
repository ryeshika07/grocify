export default function Input(props) {
  return (
    <input
      {...props}
      className="
        w-full
        border
        border-gray-300
        rounded-xl
        p-3
        outline-none
        focus:ring-2
        focus:ring-green-500
      "
    />
  );
}
