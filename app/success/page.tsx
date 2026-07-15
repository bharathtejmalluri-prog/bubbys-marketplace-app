import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="bg-zinc-900 rounded-xl p-10 text-center max-w-lg">

        <div className="text-7xl mb-6">✅</div>

        <h1 className="text-4xl font-bold mb-4">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-400 mb-8">
          Thank you for shopping with Bubby's Marketplace.
          Your order has been received and will be processed soon.
        </p>

        <Link href="/">
          <button className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-bold hover:bg-yellow-400">
            Continue Shopping
          </button>
        </Link>

      </div>
    </div>
  );
}
