'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/store/useCart';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartPage() {
  const { items, total, removeItem, updateQuantity } = useCart();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <h1 className="text-3xl font-black text-dark mb-8 flex items-center gap-3">
          <ShoppingBag className="text-primary" />
          سلة المشتريات
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.length > 0 ? (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-center"
                  >
                    <div className="flex-grow">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-gray-500 text-sm">
                        {item.options.breadType} • {item.options.additions.join('، ')}
                      </p>
                      <div className="text-primary font-black mt-1">
                        {item.totalPrice} ج.م
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-gray-50 p-1 rounded-xl border border-gray-100">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:text-primary transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:text-primary transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors p-2"
                    >
                      <Trash2 size={20} />
                    </button>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingBag size={40} className="text-gray-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">سلتك فارغة</h3>
                  <p className="text-gray-500 mb-6">لم تضف أي وجبات للسلة بعد</p>
                  <Link href="/menu" className="btn-primary inline-flex items-center gap-2">
                    عرض القائمة
                    <ArrowLeft size={18} />
                  </Link>
                </div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{total} ج.م</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>التوصيل</span>
                  <span className="text-egyptian-green">مجاني</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between font-black text-xl text-dark">
                  <span>الإجمالي</span>
                  <span>{total} ج.م</span>
                </div>
              </div>

              <Link
                href={items.length > 0 ? "/checkout" : "#"}
                className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
                  items.length > 0
                    ? 'bg-primary text-white shadow-primary/30 hover:bg-primary-dark'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                }`}
              >
                إتمام الطلب
                <ArrowLeft size={20} />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
