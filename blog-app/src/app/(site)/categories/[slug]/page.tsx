'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { HiArrowLeft } from 'react-icons/hi';
import BlogCard from '@/components/ui/BlogCard';
import Pagination from '@/components/ui/Pagination';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import FadeIn from '@/components/animations/FadeIn';

export default function CategoryPostsPage() {
  const params = useParams();
  const [category, setCategory] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchData() {
      try {
        const catRes = await fetch(`/api/categories/${params.slug}`);
        if (catRes.ok) {
          const catData = await catRes.json();
          setCategory(catData);

          const postsRes = await fetch(`/api/posts?category=${catData.name}&page=${currentPage}&limit=9`);
          const postsData = await postsRes.json();
          setPosts(postsData.posts || []);
          setTotalPages(postsData.pagination?.pages || 1);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
    if (params.slug) fetchData();
  }, [params.slug, currentPage]);

  if (loading) return <LoadingSpinner size="lg" text="Loading..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <FadeIn>
        <Link href="/categories" className="inline-flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors mb-8">
          <HiArrowLeft className="w-4 h-4" />
          All Categories
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {category?.name || 'Category'}
          </h1>
          {category?.description && (
            <p className="text-gray-400 text-lg">{category.description}</p>
          )}
        </div>
      </FadeIn>

      {posts.length > 0 ? (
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
        <div className="text-center py-20 glass-card">
          <p className="text-gray-400 text-lg">No posts in this category yet</p>
        </div>
      )}
    </div>
  );
}
