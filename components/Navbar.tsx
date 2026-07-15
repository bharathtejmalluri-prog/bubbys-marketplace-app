"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="bg-black text-white px-8 py-5 flex justify-between items-center">
      <Link href="/" className="text-3xl font-bold">
        BUBBY'S
      </Link>

      <div className="flex gap-8">
        <Link href="/">Home</Link>
        <Link href="/cart">
          Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
}