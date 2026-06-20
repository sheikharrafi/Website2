'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { HiClock, HiEye, HiCalendar } from 'react-icons/hi';
import { format } from 'date-fns';

interface BlogCardProps {
  title: string;
  slug: string;
  excerpt: string;
  featuredImage: string;
  category: string;
  readTime: number;
  views: number;
  createdAt: string;
  index?: number;
}

export default function BlogCard({
  title,
  slug,
  excerpt,
  featuredImage,
  category,
  readTime,
  views,
  createdAt,
  index = 0,
}: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/blog/${slug}`}>
        <motion.div
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
          className="group bg-gray-800/50 border border-gray-700/50 rounded-2xl overflow-hidden hover:border-purple-500/30 hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300"
        >
          {/* Image */}
          <div className="relative h-48 sm:h-52 overflow-hidden">
            {featuredImage ? (
              <Image
                src={featuredImage}
                alt={title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <span className="text-4xl">📝</span>
              </div>
            )}
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 bg-purple-500/90 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                {category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors line-clamp-2 mb-2">
              {title}
            </h3>
            <p className="text-gray-400 text-sm line-clamp-2 mb-4">
              {excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <HiCalendar className="w-3.5 h-3.5" />
                  {format(new Date(createdAt), 'MMM dd, yyyy')}
                </span>
                <span className="flex items-center gap-1">
                  <HiClock className="w-3.5 h-3.5" />
                  {readTime} min
                </span>
              </div>
              <span className="flex items-center gap-1">
                <HiEye className="w-3.5 h-3.5" />
                {views}
              </span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.article>
  );
}
