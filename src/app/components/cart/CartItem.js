export default function CartItem({ item }) {
  return (
    <div
      className="
        flex
        justify-between
        items-center
        bg-white
        rounded-xl
        p-4
        shadow-sm
      "
    >
      <div>
        <h3 className="font-semibold">{item.name}</h3>

        <p className="text-gray-500">Qty: {item.quantity}</p>
      </div>

      <p className="font-bold">₹{item.price}</p>
    </div>
  );
}
