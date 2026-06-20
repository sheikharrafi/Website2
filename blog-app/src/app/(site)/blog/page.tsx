'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import BlogCard from '@/components/ui/BlogCard';
import Pagination from '@/components/ui/Pagination';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import FadeIn from '@/components/animations/FadeIn';

function BlogContent() {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('');

  const categoryFromParams = searchParams.get('category') || '';

  useEffect(() => {
    setSelectedCategory(categoryFromParams);
  }, [categoryFromParams]);

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: currentPage.toString(),
          limit: '9',
        });
        if (selectedCategory) params.set('category', selectedCategory);

        const res = await fetch(`/api/posts?${params}`);
        const data = await res.json();
        setPosts(data.posts || []);
        setTotalPages(data.pagination?.pages || 1);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, [currentPage, selectedCategory]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        setCategories(data || []);
      } catch (error) {
        console.error('Error:', error);
      }
    }
    fetchCategories();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <FadeIn>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Blog
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore all articles about technology, development, and more.
          </p>
        </div>
      </FadeIn>

      {/* Category Filter */}
      {categories.length > 0 && (
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setSelectedCategory(''); setCurrentPage(1); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedCategory
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:text-white border border-gray-700'
              }`}
            >
              All
            </motion.button>
            {categories.map((cat: any) => (
              <motion.button
                key={cat._id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setSelectedCategory(cat.name); setCurrentPage(1); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.name
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white border border-gray-700'
                }`}
              >
                {cat.name}
              </motion.button>
            ))}
          </div>
        </FadeIn>
      )}

      {/* Posts Grid */}
      {loading ? (
        <LoadingSpinner text="Loading posts..." />
      ) : posts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post: any, index: number) => (
              <BlogCard
                key={post._id}
                title={post.title}
                slug={post.slug}
                excerpt={post.excerpt}
                featuredImage={post.featuredImage}
                category={post.category}
                readTime={post.readTime}
                views={post.views}
                createdAt={post.createdAt}
                index={index}
              />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <FadeIn>
          <div className="text-center py-20 glass-card">
            <p className="text-5xl mb-4">📭</p>
            <p className="text-gray-400 text-lg">No posts found</p>
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory('')}
                className="mt-4 text-purple-400 hover:text-purple-300 font-medium"
              >
                Clear filter
              </button>
            )}
          </div>
        </FadeIn>
      )}
    </div>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading..." />}>
      <BlogContent />
    </Suspense>
  );
}
