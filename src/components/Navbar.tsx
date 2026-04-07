'use client';

import Link from 'next/link';
import { ShoppingCart, User, Menu as MenuIcon, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/store/useCart';
import { CONFIG } from '@/lib/config';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const cartItemsCount = useCart(state => state.items.length);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-black text-primary flex items-center gap-2">
              <span className="bg-primary text-white p-1 rounded">البركة</span>
              <span className="hidden sm:inline">{CONFIG.restaurantName}</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <Link href="/" className="font-medium hover:text-primary transition-colors">الرئيسية</Link>
            <Link href="/menu" className="font-medium hover:text-primary transition-colors">المنيو</Link>
            <Link href="/cart" aria-label="سلة المشتريات" className="relative p-2 text-gray-600 hover:text-primary transition-colors">
              <ShoppingCart size={24} />
              {mounted && cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartItemsCount}
                </span>
              )}
            </Link>
            <Link href="/login" className="bg-primary text-white px-4 py-2 rounded-full font-bold hover:bg-primary-dark transition-all flex items-center gap-2">
              <User size={18} />
              <span>دخول</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link href="/cart" aria-label="سلة المشتريات" className="relative p-2 text-gray-600">
              <ShoppingCart size={24} />
              {mounted && cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartItemsCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-lg">
          <Link href="/" onClick={() => setIsOpen(false)} className="block font-bold text-lg">الرئيسية</Link>
          <Link href="/menu" onClick={() => setIsOpen(false)} className="block font-bold text-lg">المنيو</Link>
          <Link href="/login" onClick={() => setIsOpen(false)} className="block font-bold text-lg text-primary">تسجيل الدخول</Link>
        </div>
      )}
    </nav>
  );
}
