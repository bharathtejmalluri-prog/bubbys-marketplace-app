"use client";

import { useCart } from "../../context/CartContext";
import { useState } from "react";
import Image from "next/image";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const { cart } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    if (!name || !email || !phone || !address) {
      alert("Please fill in all shipping details.");
      return;
    }

    try {
      const response = await fetch("/api/create-order", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    amount: total,
  }),
});

      const order = await response.json();

      if (!order.id) {
        alert("Unable to create Razorpay order.");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Bubby's Marketplace",
        description: "Order Payment",
        order_id: order.id,

        handler: function () {
          alert("Payment Successful!");
          window.location.href = "/success";
        },

        prefill: {
          name,
          email,
          contact: phone,
        },

        theme: {
          color: "#facc15",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error(error);
      alert("Payment failed.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-10">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Shipping Form */}
        <div className="bg-zinc-900 rounded-xl p-6">

          <h2 className="text-2xl font-bold mb-6">
            Shipping Details
          </h2>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded bg-zinc-800 mb-4"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded bg-zinc-800 mb-4"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-3 rounded bg-zinc-800 mb-4"
          />

          <textarea
            placeholder="Shipping Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full p-3 rounded bg-zinc-800 h-32"
          />

        </div>

        {/* Order Summary */}
        <div className="bg-zinc-900 rounded-xl p-6">

          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-400">
              Your cart is empty.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 mb-6"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="rounded-lg"
                />

                <div className="flex-1">
                  <h3>{item.name}</h3>

                  <p className="text-gray-400">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p>
                  ₹{(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            ))
          )}

          <hr className="my-6 border-zinc-700" />

          <div className="flex justify-between text-2xl font-bold">
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="mt-8 w-full bg-yellow-500 text-black py-4 rounded-lg font-bold hover:bg-yellow-400"
          >
            Place Order
          </button>

        </div>

      </div>
    </div>
  );
}