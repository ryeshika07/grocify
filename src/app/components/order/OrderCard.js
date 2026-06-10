export default function OrderCard({ order }) {
  return (
    <div
      className="
        bg-white
        p-4
        rounded-xl
        shadow-sm
      "
    >
      <h3 className="font-semibold">Order #{order.id}</h3>

      <p className="mt-2 text-green-600">{order.status}</p>
    </div>
  );
}
