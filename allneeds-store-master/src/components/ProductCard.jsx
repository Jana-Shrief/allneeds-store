import { FaShoppingCart } from 'react-icons/fa';
import { useCartStore } from '../store/useCartStore';

export default function ProductCard({ product }) {
  const { addToCart, setSelectedProduct } = useCartStore();

  return (
    <div 
      onClick={() => setSelectedProduct(product)}
      className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-xl transition duration-300 cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="relative h-48 w-full bg-gray-50 dark:bg-gray-950 rounded-xl overflow-hidden mb-4 flex items-center justify-center p-2">
          <img 
            src={product.thumbnail || product.images?.[0]} 
            alt={product.title}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300" 
          />
        </div>
        <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider">
          {product.category}
        </span>
        <h3 className="text-base font-bold text-gray-900 dark:text-white mt-1 line-clamp-1">
          {product.title}
        </h3>
      </div>

      <div className="mt-4 flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
        <span className="text-lg font-extrabold text-gray-900 dark:text-white">
          ${product.price}
        </span>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition cursor-pointer"
        >
          <FaShoppingCart className="text-sm" />
        </button>
      </div>
    </div>
  );
}