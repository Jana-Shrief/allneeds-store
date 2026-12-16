import { FaTimes, FaStar, FaShoppingCart } from 'react-icons/fa';
import { useCartStore } from '../store/useCartStore';

export default function ProductModal() {
  const { selectedProduct, closeProductModal, addToCart } = useCartStore();

  if (!selectedProduct) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="relative bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 md:p-8 overflow-hidden border border-gray-200 dark:border-gray-800">
        <button
          onClick={closeProductModal}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white rounded-full bg-gray-100 dark:bg-gray-800 transition cursor-pointer"
        >
          <FaTimes className="text-lg" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="bg-gray-50 dark:bg-gray-950 rounded-2xl p-4 flex items-center justify-center h-64">
            <img
              src={selectedProduct.thumbnail || selectedProduct.images?.[0]}
              alt={selectedProduct.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="space-y-4">
            <span className="text-xs font-semibold px-2.5 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 rounded-lg uppercase tracking-wider">
              {selectedProduct.category}
            </span>
            <h2 className="text-2xl font-bold">{selectedProduct.title}</h2>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center text-yellow-500 gap-1 text-sm font-semibold">
                <FaStar />
                <span>{selectedProduct.rating}</span>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">
              {selectedProduct.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
              <span className="text-3xl font-extrabold">${selectedProduct.price}</span>

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  closeProductModal();
                }}
                className="flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition cursor-pointer"
              >
                <FaShoppingCart />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}