export default function AddressCard({ address }) {
  return (
    <div
      className="
        bg-white
        rounded-xl
        shadow-sm
        p-4
      "
    >
      <h3 className="font-semibold">{address.name}</h3>

      <p className="text-gray-500 mt-2">{address.address}</p>
    </div>
  );
}
