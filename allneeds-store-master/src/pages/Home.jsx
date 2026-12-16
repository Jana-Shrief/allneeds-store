import { Link } from 'react-router-dom';
import { FaShoppingBag, FaShippingFast, FaShieldAlt, FaHeadset } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="space-y-16 py-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 md:p-16 shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-6">
          <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider">
            Welcome to AllNeeds Store
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            Everything You Need, <br /> All in One Place.
          </h1>
          <p className="text-blue-100 text-base md:text-lg leading-relaxed">
            Explore our curated collection of top-quality products—from electronics and fashion to everyday essentials. Fast delivery and best prices guaranteed.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-700 font-bold rounded-2xl shadow-lg hover:bg-blue-50 transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <FaShoppingBag className="text-xl" />
              <span>Explore Products</span>
            </Link>
          </div>
        </div>

        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl">
            <FaShippingFast className="text-2xl" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Fast & Free Shipping</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">On all orders over $50</p>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl">
            <FaShieldAlt className="text-2xl" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Secure Payment</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">100% secure checkout</p>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl flex items-center gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl">
            <FaHeadset className="text-2xl" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">24/7 Support</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Dedicated support team</p>
          </div>
        </div>
      </section>
    </div>
  );
}