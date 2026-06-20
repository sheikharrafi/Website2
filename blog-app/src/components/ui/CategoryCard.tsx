'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface CategoryCardProps {
  name: string;
  slug: string;
  description: string;
  image: string;
  postCount: number;
  index?: number;
}

export default function CategoryCard({
  name,
  slug,
  description,
  image,
  postCount,
  index = 0,
}: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/categories/${slug}`}>
        <motion.div
          whileHover={{ y: -5, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative h-48 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-purple-500/30 transition-all"
        >
          {/* Background */}
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-purple-500/30 to-pink-500/30" />
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all" />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="text-white font-semibold text-lg group-hover:text-purple-400 transition-colors">
              {name}
            </h3>
            {description && (
              <p className="text-gray-300 text-sm mt-1 line-clamp-1">{description}</p>
            )}
            <span className="inline-block mt-2 text-xs text-gray-400 bg-gray-800/60 px-2.5 py-1 rounded-full">
              {postCount} {postCount === 1 ? 'post' : 'posts'}
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
