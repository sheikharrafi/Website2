'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { HiCheck, HiX, HiTrash } from 'react-icons/hi';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Button from '@/components/ui/Button';
import Toast from '@/components/ui/Toast';

export default function AdminCommentsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' | 'info' }>({ show: false, message: '', type: 'success' });

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/admin/login');
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') fetchComments();
  }, [status, filter]);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? `?status=${filter}` : '';
      const res = await fetch(`/api/comments${params}`);
      const data = await res.json();
      setComments(data.comments || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const res = await fetch(`/api/comments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isApproved: true }),
      });
      if (res.ok) {
        setComments(comments.map((c: any) => c._id === id ? { ...c, isApproved: true } : c));
        setToast({ show: true, message: 'Comment approved', type: 'success' });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleReject = async (id: string) => {
    try {
      const res = await fetch(`/api/comments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isApproved: false }),
      });
      if (res.ok) {
        setComments(comments.map((c: any) => c._id === id ? { ...c, isApproved: false } : c));
        setToast({ show: true, message: 'Comment rejected', type: 'info' });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/comments/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setComments(comments.filter((c: any) => c._id !== id));
        setToast({ show: true, message: 'Comment deleted', type: 'success' });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (status === 'loading') return <LoadingSpinner size="lg" />;
  if (!session) return null;

  return (
    <div>
      <Toast message={toast.message} type={toast.type} isVisible={toast.show} onClose={() => setToast({ ...toast, show: false })} />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Comments</h1>
        <div className="flex gap-2 mt-4 sm:mt-0">
          {(['all', 'pending', 'approved'] as const).map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-800 text-gray-400 border border-gray-700 hover:text-white'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : comments.length > 0 ? (
        <div className="space-y-4">
          {comments.map((comment: any) => (
            <motion.div
              key={comment._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {comment.name[0]?.toUpperCase()}
                    </div>
                    <div>
                      <span className="text-white font-medium text-sm">{comment.name}</span>
                      <span className="text-gray-500 text-xs ml-2">{comment.email}</span>
                    </div>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      comment.isApproved
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {comment.isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{comment.content}</p>
                  <p className="text-gray-500 text-xs mt-2">
                    {format(new Date(comment.createdAt), 'MMM dd, yyyy - HH:mm')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {!comment.isApproved && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => handleApprove(comment._id)}
                      className="p-2 text-green-400 hover:bg-green-500/20 rounded-lg transition-colors"
                      title="Approve"
                    >
                      <HiCheck className="w-5 h-5" />
                    </motion.button>
                  )}
                  {comment.isApproved && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => handleReject(comment._id)}
                      className="p-2 text-yellow-400 hover:bg-yellow-500/20 rounded-lg transition-colors"
                      title="Reject"
                    >
                      <HiX className="w-5 h-5" />
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => handleDelete(comment._id)}
                    className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <HiTrash className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 glass-card">
          <p className="text-gray-500">No comments found</p>
        </div>
      )}
    </div>
  );
}
