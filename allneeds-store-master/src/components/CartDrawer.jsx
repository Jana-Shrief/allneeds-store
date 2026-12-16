import { FaTimes, FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { useCartStore } from '../store/useCartStore';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQuantity } = useCartStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        onClick={closeCart}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-gray-900 shadow-2xl flex flex-col border-l border-gray-200 dark:border-gray-800 transition-all">
          <div className="p-6 flex items-center justify-between border-b border-gray-200 dark:border-gray-800">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Shopping Cart</h2>
            <button 
              onClick={closeCart}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white rounded-lg transition cursor-pointer"
            >
              <FaTimes className="text-lg" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
               
                Your cart is empty.
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700"
                >
                  <img 
                    src={item.thumbnail || item.images?.[0]} 
                    alt={item.title} 
                    className="w-16 h-16 object-contain bg-white dark:bg-gray-900 rounded-xl p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                      {item.title}
                    </h4>
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                      ${item.price}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition"
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      <span className="text-xs font-bold text-gray-900 dark:text-white px-2">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 p-2 rounded-lg transition"
                  >
                    <FaTrash className="text-sm" />
                  </button>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 space-y-4">
              <div className="flex justify-between items-center text-lg font-bold text-gray-900 dark:text-white">
                <span>Total:</span>
                <span className="text-blue-600 dark:text-blue-400">${total.toFixed(2)}</span>
              </div>
              <button
              onClick={() => {
                closeCart();
                navigate('/checkout');
              }}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors cursor-pointer"
            >
              Checkout
            </button>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}