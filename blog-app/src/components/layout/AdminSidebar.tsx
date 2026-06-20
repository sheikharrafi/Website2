'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { signOut } from 'next-auth/react';
import {
  HiHome,
  HiDocumentText,
  HiCollection,
  HiChat,
  HiCog,
  HiLogout,
  HiMenuAlt2,
  HiX,
  HiChartBar,
} from 'react-icons/hi';

const sidebarLinks = [
  { href: '/admin', label: 'Dashboard', icon: HiHome },
  { href: '/admin/posts', label: 'Posts', icon: HiDocumentText },
  { href: '/admin/categories', label: 'Categories', icon: HiCollection },
  { href: '/admin/comments', label: 'Comments', icon: HiChat },
  { href: '/admin/settings', label: 'Settings', icon: HiCog },
];

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
          >
            Admin Panel
          </motion.span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:block p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <HiMenuAlt2 className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href || 
            (link.href !== '/admin' && pathname.startsWith(link.href));
          return (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <link.icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : ''}`} />
                {!collapsed && <span className="font-medium text-sm">{link.label}</span>}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* View Site & Logout */}
      <div className="p-3 border-t border-gray-700 space-y-1">
        <Link href="/" onClick={() => setMobileOpen(false)}>
          <motion.div
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <HiChartBar className={`w-5 h-5 ${collapsed ? 'mx-auto' : ''}`} />
            {!collapsed && <span className="font-medium text-sm">View Site</span>}
          </motion.div>
        </Link>
        <motion.button
          whileHover={{ x: 4 }}
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <HiLogout className={`w-5 h-5 ${collapsed ? 'mx-auto' : ''}`} />
          {!collapsed && <span className="font-medium text-sm">Logout</span>}
        </motion.button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 rounded-lg text-white shadow-lg"
      >
        <HiMenuAlt2 className="w-6 h-6" />
      </button>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/60 z-40"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', bounce: 0.1 }}
              className="md:hidden fixed top-0 left-0 bottom-0 w-[260px] bg-gray-900 border-r border-gray-700 z-50"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white"
              >
                <HiX className="w-5 h-5" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 256 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden md:block fixed top-0 left-0 bottom-0 bg-gray-900 border-r border-gray-700 z-30"
      >
        <SidebarContent />
      </motion.aside>
    </>
  );
}
