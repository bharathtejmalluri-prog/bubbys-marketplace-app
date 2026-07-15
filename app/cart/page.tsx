"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const {
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = useCart();

  const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-10">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-400">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-zinc-900 p-4 rounded-xl"
              >
                <div className="flex items-center gap-6">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={100}
                    height={100}
                    className="rounded-lg"
                  />

                  <div>
                    <h2 className="text-xl font-semibold">
  {item.name}
</h2>

<p className="text-yellow-400">
  ₹{item.price} × {item.quantity}
</p>

<div className="flex items-center gap-3 mt-3">
  <button
    onClick={() => decreaseQuantity(item.id)}
    className="bg-gray-700 px-3 py-1 rounded"
  >
    −
  </button>

  <span className="text-lg font-bold">
    {item.quantity}
  </span>

  <button
    onClick={() => increaseQuantity(item.id)}
    className="bg-gray-700 px-3 py-1 rounded"
  >
    +
  </button>
</div>

</div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-500"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-gray-700 pt-6">
            <h2 className="text-3xl font-bold">
              Total: ₹{total}
            </h2>

            <Link href="/checkout">
  <button className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-bold hover:bg-yellow-400">
    Proceed to Checkout
  </button>
</Link>
          </div>
        </>
      )}
    </div>
  );
}