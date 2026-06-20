'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiLocationMarker, HiPhone } from 'react-icons/hi';
import FadeIn from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <FadeIn>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Have a question, suggestion, or just want to say hello? I&apos;d love to hear from you.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <FadeIn delay={0.1} className="lg:col-span-1">
          <div className="space-y-6">
            {[
              { icon: HiMail, title: 'Email', info: 'hello@myblog.com', subtitle: 'Send me an email anytime' },
              { icon: HiLocationMarker, title: 'Location', info: 'Dhaka, Bangladesh', subtitle: 'Working remotely' },
              { icon: HiPhone, title: 'Social', info: '@myblog', subtitle: 'Available on social media' },
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ x: 5 }}
                className="glass-card p-5 flex items-start gap-4"
              >
                <div className="p-3 bg-purple-500/20 rounded-xl">
                  <item.icon className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.info}</p>
                  <p className="text-gray-500 text-xs mt-1">{item.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeIn>

        {/* Contact Form */}
        <FadeIn delay={0.2} className="lg:col-span-2">
          <div className="glass-card p-6 md:p-8">
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400"
              >
                Message sent successfully! I&apos;ll get back to you soon.
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="Your name"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    placeholder="your@email.com"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  required
                  placeholder="What's this about?"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={6}
                  placeholder="Write your message..."
                  className="input-field resize-none"
                />
              </div>

              <Button type="submit" size="lg" loading={submitting} fullWidth>
                Send Message
              </Button>
            </form>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
