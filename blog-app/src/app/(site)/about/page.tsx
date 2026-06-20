'use client';

import { motion } from 'framer-motion';
import { FaTwitter, FaGithub, FaLinkedin, FaGlobe } from 'react-icons/fa';
import { HiMail, HiCode, HiBookOpen, HiLightBulb } from 'react-icons/hi';
import FadeIn from '@/components/animations/FadeIn';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <FadeIn>
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.4, delay: 0.2 }}
            className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1"
          >
            <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-4xl">
              👋
            </div>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Hi! I&apos;m a passionate developer and writer who loves sharing knowledge
            about technology, web development, and creative problem solving.
          </p>
        </div>
      </FadeIn>

      {/* Story */}
      <FadeIn delay={0.1}>
        <div className="glass-card p-8 mb-10">
          <h2 className="text-2xl font-bold text-white mb-4">My Story</h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              Welcome to my personal corner of the internet! This blog is where I document
              my journey as a developer, share tutorials, and explore ideas that fascinate me.
            </p>
            <p>
              I believe in the power of sharing knowledge. Every article I write is aimed at
              helping others learn something new or see things from a different perspective.
              Whether it&apos;s a deep-dive into a new framework, a thought piece on software
              architecture, or tips for productivity - I hope you find value here.
            </p>
            <p>
              When I&apos;m not coding or writing, you can find me exploring new technologies,
              contributing to open-source projects, or enjoying a good cup of coffee while
              reading about the latest in tech.
            </p>
          </div>
        </div>
      </FadeIn>

      {/* What I Do */}
      <FadeIn delay={0.2}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { icon: HiCode, title: 'Development', description: 'Full-stack development with modern technologies' },
            { icon: HiBookOpen, title: 'Writing', description: 'Technical articles and tutorials' },
            { icon: HiLightBulb, title: 'Learning', description: 'Constantly exploring new ideas and tools' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -5 }}
              className="glass-card p-6 text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <item.icon className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </FadeIn>

      {/* Social Links */}
      <FadeIn delay={0.3}>
        <div className="glass-card p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-6">Connect With Me</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {[
              { icon: FaTwitter, label: 'Twitter', href: '#', color: 'hover:text-blue-400' },
              { icon: FaGithub, label: 'GitHub', href: '#', color: 'hover:text-white' },
              { icon: FaLinkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-500' },
              { icon: FaGlobe, label: 'Website', href: '#', color: 'hover:text-green-400' },
              { icon: HiMail, label: 'Email', href: 'mailto:hello@blog.com', color: 'hover:text-red-400' },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className={`flex items-center gap-2 px-5 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-400 ${social.color} transition-colors`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <social.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{social.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
