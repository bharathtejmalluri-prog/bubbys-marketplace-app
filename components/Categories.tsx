const categories = [
  "Men",
  "Women",
  "Shoes",
  "Watches",
  "Bags",
  "Accessories",
];

export default function Categories() {
  return (
    <section className="bg-black text-white py-16 px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((item) => (
            <div
              key={item}
              className="bg-zinc-900 rounded-2xl p-10 text-center hover:bg-yellow-500 hover:text-black transition duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}