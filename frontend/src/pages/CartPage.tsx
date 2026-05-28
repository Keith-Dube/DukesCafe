import { useCart } from "../hook/useCart";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const { items, total, increase, decrease, removeItem } = useCart();
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-3xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">Your Order</h1>

      {/* EMPTY STATE */}
      {items.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          Your cart is empty ☕
        </div>
      )}

      {/* ITEMS */}
      {items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-3"
        >
          <div>
            <p className="font-semibold">{item.name}</p>
            <p className="text-gray-600">R {item.price.toFixed(2)}</p>
          </div>

          <div className="flex items-center gap-2 border rounded-lg px-2 py-1 overflow-hidden">
            <button
              onClick={() => decrease(item.id)}
              className="px-2 py-1 hover:bg-gray-100 rounded"
            >
              -
            </button>

            <span className="font-bold min-w-6 text-center">
              {item.quantity}
            </span>

            <button
              onClick={() => increase(item.id)}
              className="px-2 py-1 hover:bg-gray-100 rounded"
            >
              +
            </button>

            <button
              onClick={() => removeItem(item.id)}
              className="px-2 py-1 hover:bg-red-100 rounded"
            >
              🗑
            </button>
          </div>
        </div>
      ))}

      {/* TOTAL + CHECKOUT */}
      {items.length > 0 && (
        <div className="mt-8 flex flex-col gap-4">

          <div className="text-right text-xl font-bold">
            Total: R {total.toFixed(2)}
          </div>

          <div className="flex justify-between w-full">

            <Button
              text="← Back"
              size="lg"
              onClick={() => navigate(-1)}
              variant="secondary"
            />

            <Button
              text="Proceed to Checkout"
              size="lg"
              onClick={() => navigate("/checkout")}
              variant="primary"
            />

          </div>

        </div>
      )}

    </div>
  );
}