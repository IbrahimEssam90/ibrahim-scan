'use client';

import { useState, useEffect } from 'react';
import { ClipboardList, Clock, CheckCircle2, MapPin, Phone, User as UserIcon, Loader2, Map as MapIcon, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';

interface OrderItem {
  id: string;
  product_id: string;
  quantity: number;
  price: number;
  options: any;
  products: {
    name: string;
  };
}

interface Order {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  latitude: number;
  longitude: number;
  total_amount: number;
  status: string;
  created_at: string;
  order_items: OrderItem[];
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  useEffect(() => {
    fetchOrders();

    // Real-time subscription
    const channel = supabase
      .channel('public:orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        fetchOrders();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          *,
          products (name)
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching orders:', error);
    } else {
      setOrders(data as Order[]);
    }
    setLoading(false);
  };

  const updateStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', id);

    if (error) {
      console.error('Error updating status:', error);
    } else {
      fetchOrders();
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new': return 'جديد';
      case 'preparing': return 'جاري التحضير';
      case 'delivered': return 'تم التوصيل';
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'preparing': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'delivered': return 'bg-green-50 text-green-600 border-green-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-black text-dark">إدارة الطلبات</h1>
          <p className="text-gray-500">تابع الطلبات الواردة وحالتها في الوقت الفعلي</p>
        </div>
        <div className="flex bg-white rounded-xl p-1 border border-gray-100 shadow-sm">
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${viewMode === 'list' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-dark'}`}
          >
            <List size={18} />
            قائمة
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${viewMode === 'map' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-dark'}`}
          >
            <MapIcon size={18} />
            خريطة
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                    <ClipboardList size={24} />
                </div>
                <span className="text-3xl font-black">{orders.filter(o => o.status === 'new').length}</span>
            </div>
            <h3 className="font-bold text-gray-500 uppercase text-xs">طلبات جديدة</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl">
                    <Clock size={24} />
                </div>
                <span className="text-3xl font-black">{orders.filter(o => o.status === 'preparing').length}</span>
            </div>
            <h3 className="font-bold text-gray-500 uppercase text-xs">جاري التحضير</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-2xl">
                    <CheckCircle2 size={24} />
                </div>
                <span className="text-3xl font-black">{orders.filter(o => o.status === 'delivered').length}</span>
            </div>
            <h3 className="font-bold text-gray-500 uppercase text-xs">تم التوصيل اليوم</h3>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="space-y-6 min-h-[400px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Loader2 className="animate-spin mb-4" size={40} />
              <p>جاري تحميل الطلبات...</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {orders.map((order) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={order.id}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row justify-between gap-6">
                  <div className="flex-grow space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="font-black text-lg">#{order.id.slice(0, 8)}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                      <span className="text-gray-400 text-xs">{new Date(order.created_at).toLocaleString('ar-EG')}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <UserIcon size={16} className="text-primary" />
                        <span className="font-bold text-sm">{order.customer_name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone size={16} className="text-primary" />
                        <span className="text-sm" dir="ltr">{order.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 sm:col-span-2">
                        <MapPin size={16} className="text-primary" />
                        <span className="text-sm">{order.address}</span>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-2xl">
                      <h4 className="font-bold text-sm mb-2">الأصناف:</h4>
                      <ul className="text-sm text-gray-500 list-disc list-inside">
                        {order.order_items.map((item, i) => (
                          <li key={i}>
                            {item.products?.name} (x{item.quantity}) - {item.options?.breadType || 'عادي'}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:w-48 flex flex-col justify-between items-end border-r border-gray-50 pr-6 mr-6 h-auto">
                    <div className="text-center w-full">
                      <div className="text-gray-400 text-xs mb-1">الإجمالي</div>
                      <div className="text-3xl font-black text-primary">{order.total_amount} <span className="text-sm">ج.م</span></div>
                    </div>

                    <div className="w-full space-y-2 mt-4">
                      {order.status === 'new' && (
                        <button
                          onClick={() => updateStatus(order.id, 'preparing')}
                          className="w-full py-2 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors"
                        >
                          بدء التحضير
                        </button>
                      )}
                      {order.status === 'preparing' && (
                        <button
                          onClick={() => updateStatus(order.id, 'delivered')}
                          className="w-full py-2 bg-green-500 text-white rounded-xl text-sm font-bold hover:bg-green-600 transition-colors"
                        >
                          تأكيد التوصيل
                        </button>
                      )}
                      <button className="w-full py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-200 transition-colors">
                        تفاصيل كاملة
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm h-[600px] relative">
          <div className="absolute inset-0 z-0">
             {/* Approximate map centered in Cairo with markers for each order location */}
            <iframe
              title="Orders Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d110502.60389531102!2d31.185301!3d30.0442889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg`}
            ></iframe>
          </div>
          <div className="absolute top-4 right-4 z-10 space-y-2">
            {orders.filter(o => o.status !== 'delivered').map(order => (
              <div key={order.id} className="bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-primary/20 max-w-[200px]">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(order.status).split(' ')[0]}`}></div>
                  <span className="text-[10px] font-black">{order.customer_name}</span>
                </div>
                <p className="text-[10px] text-gray-500 line-clamp-1">{order.address}</p>
              </div>
            ))}
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md p-4 rounded-2xl z-10 text-center text-sm font-bold text-gray-600">
            تم عرض {orders.filter(o => o.status !== 'delivered').length} طلب نشط على الخريطة
          </div>
        </div>
      )}
    </div>
  );
}
