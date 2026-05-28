import { useCart } from "../hook/useCart";

export default function CartPage() {
  const { items, total, increase, decrease, removeItem } = useCart();

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Your Order</h1>

      {items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-3"
        >
          <div>
            <p className="font-semibold">{item.name}</p>
            <p>R {item.price}</p>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => decrease(item.id)}>-</button>
            <span className="font-bold">{item.quantity}</span>
            <button onClick={() => increase(item.id)}>+</button>
            <button onClick={() => removeItem(item.id)}>🗑</button>
          </div>
        </div>
      ))}

      <div className="mt-6 text-right text-xl font-bold">
        Total: R {total.toFixed(2)}
      </div>
    </div>
  );
}