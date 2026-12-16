import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 
  useEffect(() => {
    axios
      .get('https://dummyjson.com/products/category-list')
      .then((res) => setCategories(res.data))
      .catch((err) => console.error('Error fetching categories:', err));
  }, []);

 
  const fetchProducts = (isInitial = false) => {
    if (isInitial) {
      setLoading(true);
    }
    setError(null);

    const url =
      selectedCategory === 'all'
        ? 'https://dummyjson.com/products?limit=100'
        : `https://dummyjson.com/products/category/${encodeURIComponent(selectedCategory)}`;

    axios
      .get(url)
      .then((res) => {
        setProducts(res.data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setTimeout(() => {
          setError(
            err.response?.data?.message ||
              err.message ||
              'Failed to load products. Please check the API URL or your connection.'
          );
          setProducts([]);
          setLoading(false);
        }, 1000);
      });
  };

 
  useEffect(() => {
    fetchProducts(true);
  }, []);
  useEffect(() => {
    fetchProducts(false);
  }, [selectedCategory]);

  return (
    <div className="space-y-6">
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {loading && (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-300 font-medium animate-pulse">
            Loading products...
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="flex flex-col items-center justify-center min-h-[40vh] text-center p-6 bg-red-50 dark:bg-red-950/30 rounded-2xl border border-red-200 dark:border-red-900/50 my-8">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center text-red-500 mb-4 text-2xl font-bold">
            !
          </div>
          <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">
            Something went wrong
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md text-sm">
            {error}
          </p>
          <button
            onClick={() => fetchProducts(true)}
            className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors shadow-lg shadow-red-500/20 cursor-pointer text-sm"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}