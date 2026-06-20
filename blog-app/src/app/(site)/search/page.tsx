'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { HiSearch } from 'react-icons/hi';
import BlogCard from '@/components/ui/BlogCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import FadeIn from '@/components/animations/FadeIn';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState(query);

  useEffect(() => {
    if (query) {
      setSearchInput(query);
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/posts?search=${encodeURIComponent(q)}&limit=20`);
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      window.history.pushState(null, '', `/search?q=${encodeURIComponent(searchInput)}`);
      performSearch(searchInput);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <FadeIn>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Search
          </h1>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2.5 bg-purple-500 text-white rounded-xl text-sm font-medium hover:bg-purple-600 transition-colors"
              >
                Search
              </motion.button>
            </div>
          </form>
        </div>
      </FadeIn>

      {query && (
        <FadeIn delay={0.1}>
          <p className="text-gray-400 mb-8">
            {loading ? 'Searching...' : `${posts.length} result${posts.length !== 1 ? 's' : ''} for "${query}"`}
          </p>
        </FadeIn>
      )}

      {loading ? (
        <LoadingSpinner text="Searching..." />
      ) : posts.length > 0 ? (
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
      ) : query ? (
        <div className="text-center py-20 glass-card">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-gray-400 text-lg">No results found for &quot;{query}&quot;</p>
          <p className="text-gray-500 text-sm mt-2">Try different keywords</p>
        </div>
      ) : null}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading..." />}>
      <SearchContent />
    </Suspense>
  );
}
