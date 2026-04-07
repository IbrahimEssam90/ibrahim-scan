'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Utensils, ClipboardList, Users, LogOut, Store } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  const menuItems = [
    { name: 'الطلبات', href: '/admin/orders', icon: ClipboardList },
    { name: 'قائمة الطعام', href: '/admin/menu', icon: Utensils },
    { name: 'العملاء', href: '/admin/customers', icon: Users },
  ];

  if (pathname === '/admin/login') return <>{children}</>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-dark text-white hidden md:flex flex-col">
        <div className="p-6">
          <Link href="/admin/orders" className="text-2xl font-black text-primary flex items-center gap-2">
            <span className="bg-primary text-white p-1 rounded">البركة</span>
            <span>لوحة التحكم</span>
          </Link>
        </div>

        <nav className="flex-grow mt-6">
          <ul className="space-y-2 px-4">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    pathname === item.href ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="font-bold">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white mb-2">
            <Store size={20} />
            <span>عرض المتجر</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 w-full transition-colors"
          >
            <LogOut size={20} />
            <span className="font-bold">تسجيل خروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow">
        <header className="bg-white h-16 shadow-sm flex items-center justify-between px-8 md:hidden">
            <span className="font-black text-primary">البركة - أدمن</span>
            <button className="p-2 bg-gray-100 rounded-lg">
                <ClipboardList size={20} />
            </button>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
