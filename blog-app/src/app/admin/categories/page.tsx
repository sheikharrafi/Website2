'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Toast from '@/components/ui/Toast';

export default function AdminCategoriesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: '', description: '', image: '' });
  const [saving, setSaving] = useState(false);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' | 'info' }>({ show: false, message: '', type: 'success' });

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/admin/login');
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') fetchCategories();
  }, [status]);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      setCategories(data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditing(null);
    setForm({ name: '', description: '', image: '' });
    setModalOpen(true);
  };

  const openEditModal = (cat: any) => {
    setEditing(cat);
    setForm({ name: cat.name, description: cat.description || '', image: cat.image || '' });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    setSaving(true);
    try {
      const url = editing ? `/api/categories/${editing.slug}` : '/api/categories';
      const method = editing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setToast({ show: true, message: editing ? 'Category updated!' : 'Category created!', type: 'success' });
        setModalOpen(false);
        fetchCategories();
      } else {
        const data = await res.json();
        setToast({ show: true, message: data.error || 'Error', type: 'error' });
      }
    } catch (error) {
      setToast({ show: true, message: 'Error saving category', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteSlug) return;
    try {
      const res = await fetch(`/api/categories/${deleteSlug}`, { method: 'DELETE' });
      if (res.ok) {
        setCategories(categories.filter((c: any) => c.slug !== deleteSlug));
        setDeleteSlug(null);
        setToast({ show: true, message: 'Category deleted', type: 'success' });
      }
    } catch (error) {
      setToast({ show: true, message: 'Error deleting', type: 'error' });
    }
  };

  if (status === 'loading' || loading) return <LoadingSpinner size="lg" />;
  if (!session) return null;

  return (
    <div>
      <Toast message={toast.message} type={toast.type} isVisible={toast.show} onClose={() => setToast({ ...toast, show: false })} />

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Categories</h1>
        <Button onClick={openCreateModal}>
          <HiPlus className="w-4 h-4" /> New Category
        </Button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat: any) => (
          <motion.div
            key={cat._id}
            whileHover={{ y: -3 }}
            className="glass-card p-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold truncate">{cat.name}</h3>
                <p className="text-gray-400 text-sm mt-1 line-clamp-2">{cat.description || 'No description'}</p>
                <span className="inline-block mt-2 text-xs text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">
                  {cat.postCount || 0} posts
                </span>
              </div>
              <div className="flex gap-1 ml-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => openEditModal(cat)}
                  className="p-2 text-gray-400 hover:text-purple-400 transition-colors"
                >
                  <HiPencil className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => setDeleteSlug(cat.slug)}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                >
                  <HiTrash className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="text-center py-16 glass-card">
          <p className="text-gray-500 mb-4">No categories yet</p>
          <Button onClick={openCreateModal} size="sm">Create First Category</Button>
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'New Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Category name"
              required
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Brief description"
              rows={3}
              className="input-field resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Image URL</label>
            <input
              type="text"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://..."
              className="input-field"
            />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {editing ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={!!deleteSlug} onClose={() => setDeleteSlug(null)} title="Delete Category" size="sm">
        <p className="text-gray-300 mb-6">Are you sure? This cannot be undone.</p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setDeleteSlug(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
