'use client';

import { useState, useEffect } from 'react';
import { User, Phone, MapPin, Search, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Customer {
  id: string;
  full_name: string;
  phone: string;
  address: string;
  created_at: string;
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching customers:', error);
    } else {
      setCustomers(data || []);
    }
    setLoading(false);
  };

  const filteredCustomers = customers.filter(c =>
    c.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone?.includes(searchQuery)
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-dark">إدارة العملاء</h1>
        <p className="text-gray-500">عرض وقائمة بيانات العملاء المسجلين</p>
      </div>

      <div className="mb-8 relative max-w-md">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="ابحث عن عميل بالاسم أو الهاتف..."
          className="w-full pr-10 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Loader2 className="animate-spin mb-4" size={40} />
            <p>جاري تحميل العملاء...</p>
          </div>
        ) : (
          <table className="w-full text-right">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 font-bold text-gray-600">الاسم</th>
                <th className="px-6 py-4 font-bold text-gray-600">الهاتف</th>
                <th className="px-6 py-4 font-bold text-gray-600">العنوان</th>
                <th className="px-6 py-4 font-bold text-gray-600">تاريخ التسجيل</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                          <User size={16} />
                        </div>
                        <span className="font-bold">{customer.full_name || 'غير معروف'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4" dir="ltr">{customer.phone}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <MapPin size={14} />
                        <span className="line-clamp-1">{customer.address}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {new Date(customer.created_at).toLocaleDateString('ar-EG')}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                    لا يوجد عملاء مطابقين للبحث
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
