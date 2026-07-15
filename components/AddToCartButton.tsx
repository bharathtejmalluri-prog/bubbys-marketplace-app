"use client";

import { useCart } from "../context/CartContext";

type Props = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function AddToCartButton({
  id,
  name,
  price,
  image,
}: Props) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => {
        addToCart({
          id,
          name,
          price,
          image,
          quantity: 1,
        });
      }}
      className="bg-yellow-500 text-black px-6 py-3 rounded-lg hover:bg-yellow-400"
    >
      Add to Cart
    </button>
  );
}