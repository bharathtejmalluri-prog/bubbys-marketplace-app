import Image from "next/image";
import { products } from "../../../lib/products";
import { notFound } from "next/navigation";
import AddToCartButton from "../../../components/AddToCartButton";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          className="rounded-xl"
        />

        <div>
          <p className="text-yellow-500">Product #{product.id}</p>

          <h1 className="text-5xl font-bold mt-2">
            {product.name}
          </h1>

          <p className="text-yellow-400 mt-4">
            ★★★★★ ({product.rating})
          </p>

          <h2 className="text-4xl font-bold mt-4">
            ₹{product.price}
          </h2>

          <p className="text-gray-300 mt-6">
            {product.description}
          </p>

          <div className="mt-8 flex gap-4">
            <AddToCartButton
  id={product.id}
  name={product.name}
  price={product.price}
  image={product.image}
/>
            

            <button className="border border-white px-6 py-3 rounded-lg">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}