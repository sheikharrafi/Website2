'use client';

import { useState, useEffect } from 'react';
import CategoryCard from '@/components/ui/CategoryCard';
import FadeIn from '@/components/animations/FadeIn';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        setCategories(data || []);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <FadeIn>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Categories
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Browse content organized by topic
          </p>
        </div>
      </FadeIn>

      {loading ? (
        <LoadingSpinner text="Loading categories..." />
      ) : categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat: any, index: number) => (
            <CategoryCard
              key={cat._id}
              name={cat.name}
              slug={cat.slug}
              description={cat.description}
              image={cat.image}
              postCount={cat.postCount}
              index={index}
            />
          ))}
        </div>
      ) : (
        <FadeIn>
          <div className="text-center py-20 glass-card">
            <p className="text-5xl mb-4">📂</p>
            <p className="text-gray-400 text-lg">No categories yet</p>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
