import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-gray-900 via-black to-black text-white">
      <div className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid md:grid-cols-2 items-center gap-10">

          <div>

            <p className="uppercase tracking-[8px] text-yellow-500 mb-6">
              Luxury Marketplace
            </p>

            <h1 className="text-6xl font-bold leading-tight mb-8">
              Premium Fashion.
              <br />
              Premium Lifestyle.
            </h1>

            <p className="text-gray-300 text-xl mb-10">
              Shop clothing, shoes, watches, bags and accessories from trusted sellers across India.
            </p>

            <button className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:bg-yellow-500 hover:text-white transition">
              Shop Now
            </button>

          </div>

          <div className="flex justify-center">

            <Image
              src="/hero.png"
              alt="Hero"
              width={600}
              height={650}
              className="rounded-3xl"
            />

          </div>

        </div>

      </div>
    </section>
  );
}
