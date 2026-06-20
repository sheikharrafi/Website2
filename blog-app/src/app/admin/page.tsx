'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import Link from 'next/link';
import {
  HiDocumentText,
  HiEye,
  HiChat,
  HiCollection,
  HiPencil,
  HiClock,
  HiTrendingUp,
} from 'react-icons/hi';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import FadeIn from '@/components/animations/FadeIn';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [recentComments, setRecentComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchStats();
    }
  }, [status]);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
        setRecentPosts(data.recentPosts || []);
        setRecentComments(data.recentComments || []);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return <LoadingSpinner size="lg" text="Loading dashboard..." />;
  }

  if (!session) return null;

  const statCards = [
    { label: 'Total Posts', value: stats?.totalPosts || 0, icon: HiDocumentText, color: 'from-purple-500 to-indigo-500' },
    { label: 'Total Views', value: stats?.totalViews || 0, icon: HiEye, color: 'from-blue-500 to-cyan-500' },
    { label: 'Comments', value: stats?.totalComments || 0, icon: HiChat, color: 'from-green-500 to-emerald-500' },
    { label: 'Categories', value: stats?.totalCategories || 0, icon: HiCollection, color: 'from-orange-500 to-amber-500' },
  ];

  return (
    <div>
      {/* Header */}
      <FadeIn>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-gray-400 mt-1">Welcome back, {session.user?.name || 'Admin'}</p>
          </div>
          <Link href="/admin/posts/new">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-shadow"
            >
              <HiPencil className="w-4 h-4" />
              New Post
            </motion.button>
          </Link>
        </div>
      </FadeIn>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -3 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} bg-opacity-20`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-4 flex items-center gap-3"
        >
          <div className="p-2 bg-green-500/20 rounded-lg">
            <HiTrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Published</p>
            <p className="text-lg font-bold text-white">{stats?.publishedPosts || 0}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-4 flex items-center gap-3"
        >
          <div className="p-2 bg-yellow-500/20 rounded-lg">
            <HiClock className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Drafts</p>
            <p className="text-lg font-bold text-white">{stats?.draftPosts || 0}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-4 flex items-center gap-3"
        >
          <div className="p-2 bg-red-500/20 rounded-lg">
            <HiChat className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Pending Comments</p>
            <p className="text-lg font-bold text-white">{stats?.pendingComments || 0}</p>
          </div>
        </motion.div>
      </div>

      {/* Recent Posts & Comments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <FadeIn delay={0.3}>
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Recent Posts</h2>
              <Link href="/admin/posts" className="text-purple-400 text-sm hover:text-purple-300">
                View all
              </Link>
            </div>
            {recentPosts.length > 0 ? (
              <div className="space-y-3">
                {recentPosts.map((post: any) => (
                  <Link key={post._id} href={`/admin/posts/${post.slug}`}>
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-800/50 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">{post.title}</p>
                        <p className="text-gray-500 text-xs mt-0.5">
                          {format(new Date(post.createdAt), 'MMM dd, yyyy')}
                        </p>
                      </div>
                      <span className={`ml-3 px-2 py-0.5 text-xs rounded-full ${
                        post.status === 'published'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {post.status}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm text-center py-6">No posts yet</p>
            )}
          </div>
        </FadeIn>

        {/* Recent Comments */}
        <FadeIn delay={0.4}>
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Recent Comments</h2>
              <Link href="/admin/comments" className="text-purple-400 text-sm hover:text-purple-300">
                View all
              </Link>
            </div>
            {recentComments.length > 0 ? (
              <div className="space-y-3">
                {recentComments.map((comment: any) => (
                  <div key={comment._id} className="p-3 rounded-lg bg-gray-800/30">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm font-medium">{comment.name}</span>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        comment.isApproved
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {comment.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs line-clamp-2">{comment.content}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm text-center py-6">No comments yet</p>
            )}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
