'use client';

import { SessionProvider } from 'next-auth/react';
import AdminSidebar from '@/components/layout/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-gray-950">
        <AdminSidebar />
        <main className="md:ml-64 min-h-screen p-4 md:p-8 pt-16 md:pt-8">
          {children}
        </main>
      </div>
    </SessionProvider>
  );
}
