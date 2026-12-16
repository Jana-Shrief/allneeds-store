import { useEffect, useState } from 'react';
import axios from 'axios';

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    
    axios
      .get('https://dummyjson.com/products/categories')
      .then((res) => {
        setCategories(res.data || []);
      })
      .catch((err) => console.error('Error fetching categories:', err));
  }, []);

  return (
    <div className="flex flex-wrap gap-2 my-6">
      <button
        onClick={() => onSelectCategory('all')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition ${
          selectedCategory === 'all'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        All Products
      </button>

      {categories.map((cat) => {
    
        const categoryName = typeof cat === 'object' ? cat.name : cat;
        const categorySlug = typeof cat === 'object' ? cat.slug : cat;

        return (
          <button
            key={categorySlug}
            onClick={() => onSelectCategory(categorySlug)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition capitalize ${
              selectedCategory === categorySlug
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {categoryName}
          </button>
        );
      })}
    </div>
  );
}