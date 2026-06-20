'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Toast from '@/components/ui/Toast';

export default function AdminSettingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' | 'info' }>({ show: false, message: '', type: 'success' });
  const [form, setForm] = useState({
    siteName: '',
    siteDescription: '',
    aboutText: '',
    contactEmail: '',
    socialLinks: {
      twitter: '',
      github: '',
      linkedin: '',
      website: '',
    },
  });

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/admin/login');
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') fetchSettings();
  }, [status]);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        setForm({
          siteName: data.siteName || '',
          siteDescription: data.siteDescription || '',
          aboutText: data.aboutText || '',
          contactEmail: data.contactEmail || '',
          socialLinks: {
            twitter: data.socialLinks?.twitter || '',
            github: data.socialLinks?.github || '',
            linkedin: data.socialLinks?.linkedin || '',
            website: data.socialLinks?.website || '',
          },
        });
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setToast({ show: true, message: 'Settings saved!', type: 'success' });
      } else {
        setToast({ show: true, message: 'Error saving settings', type: 'error' });
      }
    } catch (error) {
      setToast({ show: true, message: 'Error saving settings', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (status === 'loading' || loading) return <LoadingSpinner size="lg" />;
  if (!session) return null;

  return (
    <div>
      <Toast message={toast.message} type={toast.type} isVisible={toast.show} onClose={() => setToast({ ...toast, show: false })} />

      <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        {/* General */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">General</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Site Name</label>
              <input
                type="text"
                value={form.siteName}
                onChange={(e) => setForm({ ...form, siteName: e.target.value })}
                className="input-field"
                placeholder="My Blog"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Site Description</label>
              <textarea
                value={form.siteDescription}
                onChange={(e) => setForm({ ...form, siteDescription: e.target.value })}
                rows={3}
                className="input-field resize-none"
                placeholder="A brief description of your blog"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Contact Email</label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="input-field"
                placeholder="your@email.com"
              />
            </div>
          </div>
        </div>

        {/* About */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">About Page</h2>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">About Text</label>
            <textarea
              value={form.aboutText}
              onChange={(e) => setForm({ ...form, aboutText: e.target.value })}
              rows={6}
              className="input-field resize-none"
              placeholder="Tell visitors about yourself..."
            />
          </div>
        </div>

        {/* Social Links */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Social Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Twitter</label>
              <input
                type="url"
                value={form.socialLinks.twitter}
                onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, twitter: e.target.value } })}
                className="input-field"
                placeholder="https://twitter.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">GitHub</label>
              <input
                type="url"
                value={form.socialLinks.github}
                onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, github: e.target.value } })}
                className="input-field"
                placeholder="https://github.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">LinkedIn</label>
              <input
                type="url"
                value={form.socialLinks.linkedin}
                onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, linkedin: e.target.value } })}
                className="input-field"
                placeholder="https://linkedin.com/in/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Website</label>
              <input
                type="url"
                value={form.socialLinks.website}
                onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, website: e.target.value } })}
                className="input-field"
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg" loading={saving}>
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
