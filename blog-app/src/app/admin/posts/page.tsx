'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import {
  HiPencil,
  HiTrash,
  HiEye,
  HiPlus,
  HiSearch,
} from 'react-icons/hi';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';

export default function AdminPostsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/admin/login');
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') fetchPosts();
  }, [status]);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts?status=all&limit=100');
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteSlug) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/posts/${deleteSlug}`, { method: 'DELETE' });
      if (res.ok) {
        setPosts(posts.filter((p: any) => p.slug !== deleteSlug));
        setDeleteSlug(null);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setDeleting(false);
    }
  };

  const filteredPosts = posts.filter((post: any) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  if (status === 'loading' || loading) return <LoadingSpinner size="lg" />;
  if (!session) return null;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Posts</h1>
        <Link href="/admin/posts/new">
          <Button className="mt-4 sm:mt-0">
            <HiPlus className="w-4 h-4" /> New Post
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search posts..."
          className="input-field pl-11"
        />
      </div>

      {/* Posts Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Title</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400 hidden md:table-cell">Category</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400 hidden sm:table-cell">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400 hidden lg:table-cell">Views</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400 hidden lg:table-cell">Date</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post: any) => (
                <motion.tr
                  key={post._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <p className="text-white font-medium text-sm truncate max-w-[200px] lg:max-w-[300px]">
                      {post.title}
                    </p>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="text-gray-400 text-sm">{post.category}</span>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <span className={`px-2.5 py-1 text-xs rounded-full font-medium ${
                      post.status === 'published'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <span className="text-gray-400 text-sm flex items-center gap-1">
                      <HiEye className="w-3.5 h-3.5" /> {post.views}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <span className="text-gray-500 text-sm">
                      {format(new Date(post.createdAt), 'MMM dd, yyyy')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/blog/${post.slug}`} target="_blank">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                        >
                          <HiEye className="w-4 h-4" />
                        </motion.button>
                      </Link>
                      <Link href={`/admin/posts/${post.slug}`}>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          className="p-2 text-gray-400 hover:text-purple-400 transition-colors"
                        >
                          <HiPencil className="w-4 h-4" />
                        </motion.button>
                      </Link>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => setDeleteSlug(post.slug)}
                        className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                      >
                        <HiTrash className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No posts found</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Modal */}
      <Modal
        isOpen={!!deleteSlug}
        onClose={() => setDeleteSlug(null)}
        title="Delete Post"
        size="sm"
      >
        <p className="text-gray-300 mb-6">
          Are you sure you want to delete this post? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setDeleteSlug(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} loading={deleting}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
