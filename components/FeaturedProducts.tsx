import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Premium Sneakers",
    price: "₹3,999",
    image: "/images/shoe.jpg",
    discount: "20% OFF",
  },
  {
    id: 2,
    name: "Luxury Handbag",
    price: "₹2,799",
    image: "/images/bag.jpg",
    discount: "15% OFF",
  },
  {
    id: 3,
    name: "Classic Blazer",
    price: "₹4,999",
    image: "/images/blazzer.jpg",
    discount: "30% OFF",
  },
  {
    id: 4,
    name: "Shopping Collection",
    price: "₹1,999",
    image: "/images/shopping.jpg",
    discount: "10% OFF",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-black text-white py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-zinc-900 rounded-2xl overflow-hidden hover:scale-105 transition duration-300 shadow-lg"
            >
              <div className="relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={350}
                  className="w-full h-64 object-cover"
                />

                <span className="absolute top-3 left-3 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
                  {product.discount}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2">
                  {product.name}
                </h3>

                <p className="text-yellow-400 mb-3">
                  ★★★★★
                </p>

                <div className="flex justify-between items-center">
                  <p className="text-2xl font-bold">
                    {product.price}
                  </p>

                  <button className="bg-white text-black px-4 py-2 rounded-lg hover:bg-yellow-500 hover:text-white transition">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
