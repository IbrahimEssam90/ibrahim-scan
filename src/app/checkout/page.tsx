'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';
import { useCart, CartItem } from '@/store/useCart';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MapPin, Phone, User, MessageCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONFIG } from '@/lib/config';

const schema = z.object({
  fullName: z.string().min(3, { message: 'الاسم يجب أن يكون 3 أحرف على الأقل' }),
  phone: z.string().min(11, { message: 'رقم الهاتف يجب أن يكون 11 رقم' }),
  address: z.string().min(10, { message: 'العنوان يجب أن يكون مفصلاً' }),
});

type FormData = z.infer<typeof schema>;

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const [gettingLocation, setGettingLocation] = useState(false);

  const handleGetLocation = () => {
    setGettingLocation(true);
    if (!navigator.geolocation) {
      alert('متصفحك لا يدعم تحديد الموقع');
      setGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=ar`
          );
          const data = await response.json();
          if (data.display_name) {
            setValue('address', data.display_name);
          }
        } catch (error) {
          console.error('Error fetching address:', error);
          setValue('address', `${latitude}, ${longitude}`);
        } finally {
          setGettingLocation(false);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        alert('حدث خطأ أثناء تحديد الموقع. برجاء التأكد من تفعيل الـ GPS');
        setGettingLocation(false);
      }
    );
  };

  const formatWhatsAppMessage = (data: FormData, cartItems: CartItem[], totalAmount: number) => {
    let message = `*طلب جديد من مطعم البركة*\n\n`;
    message += `*العميل:* ${data.fullName}\n`;
    message += `*الهاتف:* ${data.phone}\n`;
    message += `*العنوان:* ${data.address}\n\n`;
    message += `*الطلبات:*\n`;

    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.quantity}x)\n`;
      message += `   - عيش: ${item.options.breadType}\n`;
      message += `   - إضافات: ${item.options.additions.join('، ')}\n`;
      message += `   - السعر: ${item.totalPrice} ج.م\n\n`;
    });

    message += `*الإجمالي: ${totalAmount} ج.م*`;

    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      // Save order to Supabase
      const { data: userData } = await supabase.auth.getUser();

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          customer_id: userData.user?.id || null,
          customer_name: data.fullName,
          customer_phone: data.phone,
          customer_address: data.address,
          total_amount: total,
          status: 'new'
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Save order items
      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.productId,
        quantity: item.quantity,
        price: item.totalPrice,
        options: item.options
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      const whatsappUrl = formatWhatsAppMessage(data, items, total);
      window.open(whatsappUrl, '_blank');
      setIsSubmitted(true);
      clearCart();
    } catch (error) {
      console.error('Error saving order:', error);
      alert('حدث خطأ أثناء حفظ الطلب. برجاء المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
          >
            <div className="w-20 h-20 bg-egyptian-green/10 text-egyptian-green rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h1 className="text-3xl font-black mb-4">تم إرسال طلبك!</h1>
            <p className="text-gray-600 mb-8">شكراً لثقتك بمطعم البركة. سنقوم بتجهيز طلبك وتوصيله في أسرع وقت. تم توجيهك للواتساب لتأكيد الطلب.</p>
            <a href="/" className="btn-primary inline-block w-full">العودة للرئيسية</a>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Order Summary */}
          <div className="order-2 lg:order-1">
            <h2 className="text-2xl font-black mb-6">مراجعة الطلب</h2>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <h4 className="font-bold">{item.name} <span className="text-gray-400 text-sm">x{item.quantity}</span></h4>
                    <p className="text-xs text-gray-500">{item.options.breadType} • {item.options.additions.join('، ')}</p>
                  </div>
                  <span className="font-bold">{item.totalPrice} ج.م</span>
                </div>
              ))}
              <div className="pt-4 flex justify-between font-black text-xl text-primary">
                <span>الإجمالي</span>
                <span>{total} ج.م</span>
              </div>
            </div>

            {/* Google Maps Integration */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold flex items-center gap-2">
                  <MapPin className="text-primary" size={20} />
                  تحديد الموقع
                </h3>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={gettingLocation}
                  className="text-xs bg-primary text-white px-3 py-1.5 rounded-full font-bold hover:bg-primary-dark transition-all disabled:bg-gray-300"
                >
                  {gettingLocation ? 'جاري التحديد...' : 'حدد موقعي التلقائي'}
                </button>
              </div>
              <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
                <iframe
                  title="Google Maps"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.128712345678!2d31.336423!3d30.089423!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa60b21beeb%3A0x79dfb296efaaad!2zMTMyINi02KfYsdi5INin2YTZhtmK2YfYp9iMINmF2YrYr9in2YYg2KrYsdmK2YjZhdmB!5e0!3m2!1sar!2seg!4v1700000000000!5m2!1sar!2seg`}
                ></iframe>
                <div className="p-4 bg-primary/5 text-primary text-xs font-bold text-center">
                  يمكنك استخدام زر &quot;حدد موقعي&quot; لملء العنوان تلقائياً أو كتابته يدوياً بالتفصيل
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl font-black mb-6">بيانات التوصيل</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-bold mb-2 flex items-center gap-2">
                  <User size={16} className="text-primary" />
                  الاسم بالكامل
                </label>
                <input
                  id="fullName"
                  {...register('fullName')}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="مثال: محمد أحمد علي"
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold mb-2 flex items-center gap-2">
                  <Phone size={16} className="text-primary" />
                  رقم الهاتف
                </label>
                <input
                  id="phone"
                  {...register('phone')}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="01xxxxxxxxx"
                  dir="ltr"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-bold mb-2 flex items-center gap-2">
                  <MapPin size={16} className="text-primary" />
                  العنوان بالتفصيل
                </label>
                <textarea
                  id="address"
                  {...register('address')}
                  rows={3}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="رقم العقار، اسم الشارع، المنطقة، علامة مميزة..."
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading || items.length === 0}
                className="w-full bg-egyptian-green text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-xl shadow-egyptian-green/20 hover:bg-green-700 transition-all disabled:bg-gray-300 disabled:shadow-none"
              >
                {loading ? (
                  'جاري الطلب...'
                ) : (
                  <>
                    <MessageCircle size={24} />
                    إتمام الطلب عبر واتساب
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-gray-400">
                بالنقر على الزر، سيتم فتح تطبيق واتساب لإرسال تفاصيل الطلب للمطعم
              </p>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
