'use client';

import { useState, useEffect } from 'react';
import { getCategories, getProducts, Category, Product } from '@/lib/mockData';
import { Plus, Edit2, Trash2, Search, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { useForm } from 'react-hook-form';

export default function AdminMenuPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [cats, prods] = await Promise.all([getCategories(), getProducts()]);
    setCategories(cats);
    setProducts(prods);
    setLoading(false);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const deleteProduct = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذه الوجبة؟')) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) {
        alert('حدث خطأ أثناء الحذف');
      } else {
        setProducts(products.filter(p => p.id !== id));
      }
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-dark">إدارة قائمة الطعام</h1>
          <p className="text-gray-500">أضف، عدل أو احذف الوجبات والأقسام</p>
        </div>
        <button onClick={openAddModal} className="btn-primary flex items-center gap-2 px-6">
          <Plus size={20} />
          إضافة وجبة جديدة
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="ابحث عن وجبة..."
              className="w-full pr-10 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg font-bold hover:bg-gray-100 transition-all">الأقسام</button>
            <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg font-bold hover:bg-gray-100 transition-all">ترتيب حسب</button>
          </div>
        </div>

        <div className="overflow-x-auto min-h-[300px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Loader2 className="animate-spin mb-4" size={40} />
              <p>جاري تحميل القائمة...</p>
            </div>
          ) : (
            <table className="w-full text-right">
              <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
                <tr>
                  <th className="px-6 py-4 font-bold">الوجبة</th>
                  <th className="px-6 py-4 font-bold">القسم</th>
                  <th className="px-6 py-4 font-bold">السعر</th>
                  <th className="px-6 py-4 font-bold">الحالة</th>
                  <th className="px-6 py-4 font-bold">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.tr
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={product.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={product.image_url} alt="" className="w-12 h-12 rounded-lg object-cover" />
                          <span className="font-bold">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">
                          {categories.find(c => c.id === product.category_id)?.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-black">{product.base_price} ج.م</td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center gap-1.5 ${product.available ? 'text-egyptian-green' : 'text-red-500'}`}>
                          <span className={`w-2 h-2 rounded-full ${product.available ? 'bg-egyptian-green' : 'bg-red-500'}`}></span>
                          {product.available ? 'متوفر' : 'غير متوفر'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEditModal(product)}
                            className="p-2 text-gray-400 hover:text-primary transition-colors"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <ProductFormModal
            categories={categories}
            product={editingProduct}
            onClose={() => setIsModalOpen(false)}
            onSuccess={() => {
              setIsModalOpen(false);
              loadData();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ProductFormModal({ categories, product, onClose, onSuccess }: {
  categories: Category[],
  product: Product | null,
  onClose: () => void,
  onSuccess: () => void
}) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: product ? {
      name: product.name,
      description: product.description,
      base_price: product.base_price,
      category_id: product.category_id,
      image_url: product.image_url,
      available: product.available
    } : {
      available: true
    }
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      if (product) {
        const { error } = await supabase
          .from('products')
          .update(data)
          .eq('id', product.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('products')
          .insert(data);
        if (error) throw error;
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('حدث خطأ أثناء الحفظ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
      >
        <button onClick={onClose} className="absolute top-4 left-4 text-gray-400 hover:text-dark">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-black mb-6">{product ? 'تعديل وجبة' : 'إضافة وجبة جديدة'}</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-right">
          <div>
            <label className="block text-sm font-bold mb-1">اسم الوجبة</label>
            <input {...register('name', { required: true })} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">الوصف</label>
            <textarea {...register('description')} className="w-full p-2 border rounded-lg" rows={2} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">السعر (ج.م)</label>
              <input type="number" {...register('base_price', { required: true, valueAsNumber: true })} className="w-full p-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">القسم</label>
              <select {...register('category_id', { required: true })} className="w-full p-2 border rounded-lg">
                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">رابط الصورة</label>
            <input {...register('image_url')} className="w-full p-2 border rounded-lg" dir="ltr" />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" {...register('available')} id="available" />
            <label htmlFor="available" className="text-sm font-bold">متوفر في القائمة</label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-xl font-bold mt-4 hover:bg-primary-dark transition-all disabled:bg-gray-400"
          >
            {loading ? 'جاري الحفظ...' : 'حفظ الوجبة'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
