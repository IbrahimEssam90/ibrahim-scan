'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ArrowLeft, Utensils, Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center overflow-hidden bg-dark">
          <div className="absolute inset-0 z-0 opacity-50">
            <img
              src="https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=1200"
              alt="Egyptian Food"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-l from-dark/80 to-transparent z-10"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl text-white"
            >
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                أطعم <span className="text-primary">فول وطعمية</span> في مصر
              </h1>
              <p className="text-xl mb-8 text-gray-200">
                خبرة سنوات في تقديم وجبات الإفطار المصرية الأصيلة. نستخدم أجود المكونات لنضمن لك طعماً لا ينسى.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/menu" className="btn-primary text-lg px-8 py-3 flex items-center gap-2 group">
                  اطلب الآن
                  <ArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                </Link>
                <Link href="/about" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3 rounded-md font-bold hover:bg-white/20 transition-all text-lg">
                  تعرف علينا
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                  <Utensils size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">جودة عالية</h3>
                <p className="text-gray-600">نختار أفضل أنواع الفول والخضروات الطازجة يومياً.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                  <Clock size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">خدمة سريعة</h3>
                <p className="text-gray-600">وجبتك ستكون جاهزة في أسرع وقت ممكن.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                  <MapPin size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">توصيل للمنازل</h3>
                <p className="text-gray-600">نصلك أينما كنت في القاهرة بأمان وسرعة.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Items */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-2">أشهر الوجبات</h2>
                <div className="w-20 h-1 bg-primary rounded"></div>
              </div>
              <Link href="/menu" className="text-primary font-bold hover:underline">عرض المنيو بالكامل</Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: 'ساندوتش فول بالزيت الحار', price: 10, img: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=500' },
                { name: 'ساندوتش طعمية محشية', price: 12, img: 'https://images.unsplash.com/photo-1593001874117-c99c5edbb81f?q=80&w=500' },
                { name: 'وجبة البركة العائلية', price: 85, img: 'https://images.unsplash.com/photo-1573016608244-7d5fb097eeea?q=80&w=500' }
              ].map((item, i) => (
                <div key={i} className="card group cursor-pointer hover:shadow-xl transition-shadow">
                  <div className="h-48 overflow-hidden relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-xl mb-2">{item.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-primary font-black text-lg">{item.price} ج.م</span>
                      <button className="bg-primary/10 text-primary p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                        <Utensils size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
