'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useParams } from 'next/navigation';
import { HiPhotograph, HiX } from 'react-icons/hi';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Toast from '@/components/ui/Toast';

export default function EditPostPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const [categories, setCategories] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' | 'info' }>({ show: false, message: '', type: 'success' });
  const [form, setForm] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: '',
    tags: '',
    featuredImage: '',
    status: 'draft' as 'draft' | 'published',
  });

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/admin/login');
  }, [status, router]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [postRes, catsRes] = await Promise.all([
          fetch(`/api/posts/${params.slug}`),
          fetch('/api/categories'),
        ]);

        if (postRes.ok) {
          const post = await postRes.json();
          setForm({
            title: post.title,
            content: post.content,
            excerpt: post.excerpt,
            category: post.category,
            tags: post.tags?.join(', ') || '',
            featuredImage: post.featuredImage || '',
            status: post.status,
          });
        }

        const cats = await catsRes.json();
        setCategories(cats || []);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
    if (params.slug) fetchData();
  }, [params.slug]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok) {
        setForm({ ...form, featuredImage: data.url });
      }
    } catch (error) {
      console.error('Upload error:', error);
    }
  };

  const handleSubmit = async (postStatus: 'draft' | 'published') => {
    if (!form.title || !form.content || !form.excerpt || !form.category) {
      setToast({ show: true, message: 'Please fill all required fields', type: 'error' });
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/posts/${params.slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          status: postStatus,
          tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        }),
      });

      if (res.ok) {
        setToast({ show: true, message: 'Post updated!', type: 'success' });
        setTimeout(() => router.push('/admin/posts'), 1500);
      } else {
        const data = await res.json();
        setToast({ show: true, message: data.error || 'Error updating post', type: 'error' });
      }
    } catch (error) {
      setToast({ show: true, message: 'Error updating post', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (status === 'loading' || loading) return <LoadingSpinner size="lg" />;
  if (!session) return null;

  return (
    <div>
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Edit Post</h1>
        <div className="flex gap-3 mt-4 sm:mt-0">
          <Button variant="secondary" onClick={() => handleSubmit('draft')} loading={saving}>
            Save Draft
          </Button>
          <Button onClick={() => handleSubmit('published')} loading={saving}>
            {form.status === 'published' ? 'Update' : 'Publish'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Enter post title..."
              className="input-field text-lg"
            />
          </div>

          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Content *</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Write your post content here..."
              rows={20}
              className="input-field resize-none font-mono text-sm"
            />
          </div>

          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Excerpt *</label>
            <textarea
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="Brief description..."
              rows={3}
              className="input-field resize-none"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">Featured Image</label>
            {form.featuredImage ? (
              <div className="relative rounded-xl overflow-hidden mb-3">
                <img src={form.featuredImage} alt="Featured" className="w-full h-40 object-cover" />
                <button
                  onClick={() => setForm({ ...form, featuredImage: '' })}
                  className="absolute top-2 right-2 p-1.5 bg-red-500 rounded-full text-white"
                >
                  <HiX className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-gray-700 rounded-xl cursor-pointer hover:border-purple-500/50 transition-colors">
                <HiPhotograph className="w-8 h-8 text-gray-500 mb-2" />
                <span className="text-gray-500 text-sm">Click to upload</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Category *</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="input-field"
            >
              <option value="">Select category</option>
              {categories.map((cat: any) => (
                <option key={cat._id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="glass-card p-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Tags</label>
            <input
              type="text"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="tag1, tag2, tag3"
              className="input-field"
            />
            <p className="text-gray-500 text-xs mt-2">Separate with commas</p>
          </div>
        </div>
      </div>
    </div>
  );
}
