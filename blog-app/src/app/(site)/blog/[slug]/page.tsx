'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { HiClock, HiEye, HiCalendar, HiArrowLeft, HiTag } from 'react-icons/hi';
import { format } from 'date-fns';
import FadeIn from '@/components/animations/FadeIn';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Button from '@/components/ui/Button';

export default function SinglePostPage() {
  const params = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [commentForm, setCommentForm] = useState({ name: '', email: '', content: '' });
  const [comments, setComments] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [commentSuccess, setCommentSuccess] = useState(false);

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(`/api/posts/${params.slug}`);
        if (res.ok) {
          const data = await res.json();
          setPost(data);
          // Fetch comments
          const commentsRes = await fetch(`/api/comments?postId=${data._id}&status=approved`);
          const commentsData = await commentsRes.json();
          setComments(commentsData.comments || []);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
    if (params.slug) fetchPost();
  }, [params.slug]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...commentForm, postId: post._id }),
      });
      if (res.ok) {
        setCommentSuccess(true);
        setCommentForm({ name: '', email: '', content: '' });
        setTimeout(() => setCommentSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner size="lg" text="Loading post..." />;

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-6xl mb-4">404</p>
        <p className="text-gray-400 text-xl mb-6">Post not found</p>
        <Link href="/blog">
          <Button variant="primary">Back to Blog</Button>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <FadeIn>
        <Link href="/blog" className="inline-flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors mb-8">
          <HiArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>
      </FadeIn>

      {/* Header */}
      <FadeIn delay={0.1}>
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Link href={`/blog?category=${post.category}`}>
              <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm font-medium rounded-full border border-purple-500/30">
                {post.category}
              </span>
            </Link>
            <span className="flex items-center gap-1 text-gray-500 text-sm">
              <HiCalendar className="w-4 h-4" />
              {format(new Date(post.createdAt), 'MMMM dd, yyyy')}
            </span>
            <span className="flex items-center gap-1 text-gray-500 text-sm">
              <HiClock className="w-4 h-4" />
              {post.readTime} min read
            </span>
            <span className="flex items-center gap-1 text-gray-500 text-sm">
              <HiEye className="w-4 h-4" />
              {post.views} views
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            {post.title}
          </h1>

          <p className="text-gray-400 text-lg">{post.excerpt}</p>
        </header>
      </FadeIn>

      {/* Featured Image */}
      {post.featuredImage && (
        <FadeIn delay={0.2}>
          <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden mb-10">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </FadeIn>
      )}

      {/* Content */}
      <FadeIn delay={0.3}>
        <div
          className="prose-blog max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </FadeIn>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <FadeIn delay={0.4}>
          <div className="mt-10 pt-8 border-t border-gray-800">
            <div className="flex flex-wrap items-center gap-2">
              <HiTag className="w-5 h-5 text-gray-500" />
              {post.tags.map((tag: string) => (
                <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-400 text-sm rounded-full border border-gray-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      )}

      {/* Comments Section */}
      <FadeIn delay={0.5}>
        <section className="mt-16 pt-10 border-t border-gray-800">
          <h2 className="text-2xl font-bold text-white mb-8">
            Comments ({comments.length})
          </h2>

          {/* Comment List */}
          {comments.length > 0 && (
            <div className="space-y-6 mb-10">
              {comments.map((comment: any) => (
                <motion.div
                  key={comment._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-gray-800/50 border border-gray-700/50 rounded-xl"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {comment.name[0]?.toUpperCase()}
                      </div>
                      <span className="font-medium text-white">{comment.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {format(new Date(comment.createdAt), 'MMM dd, yyyy')}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{comment.content}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* Comment Form */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Leave a Comment</h3>

            {commentSuccess && (
              <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">
                Comment submitted! It will appear after approval.
              </div>
            )}

            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={commentForm.name}
                  onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                  required
                  className="input-field"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={commentForm.email}
                  onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
                  required
                  className="input-field"
                />
              </div>
              <textarea
                placeholder="Write your comment..."
                value={commentForm.content}
                onChange={(e) => setCommentForm({ ...commentForm, content: e.target.value })}
                required
                rows={4}
                className="input-field resize-none"
              />
              <Button type="submit" loading={submitting}>
                Submit Comment
              </Button>
            </form>
          </div>
        </section>
      </FadeIn>
    </article>
  );
}
