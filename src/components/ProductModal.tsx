'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/lib/mockData';
import { X, Check } from 'lucide-react';
import { useCart } from '@/store/useCart';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const BREAD_TYPES = [
  { id: 'shami', name: 'شامي', price: 0 },
  { id: 'baladi', name: 'بلدي', price: 0 },
  { id: 'fino', name: 'فينو', price: 3 },
];

const ADDITIONS = [
  { id: 'plain', name: 'ساده' },
  { id: 'no-tahina', name: 'بدون طحينة' },
  { id: 'no-salad', name: 'بدون سلطة' },
  { id: 'salad-tahina', name: 'سلطة + طحينة' },
];

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [breadType, setBreadType] = useState(BREAD_TYPES[0]);
  const [selectedAdditions, setSelectedAdditions] = useState<string[]>(['salad-tahina']);
  const [totalPrice, setTotalPrice] = useState(product.base_price);
  const addItem = useCart(state => state.addItem);

  useEffect(() => {
    setTotalPrice(product.base_price + breadType.price);
  }, [breadType, product.base_price]);

  const toggleAddition = (id: string) => {
    if (selectedAdditions.includes(id)) {
      setSelectedAdditions(selectedAdditions.filter(a => a !== id));
    } else {
      setSelectedAdditions([...selectedAdditions, id]);
    }
  };

  const handleAddToCart = () => {
    addItem({
      id: Math.random().toString(36).substr(2, 9),
      productId: product.id,
      name: product.name,
      basePrice: product.base_price,
      totalPrice: totalPrice,
      quantity: 1,
      options: {
        breadType: breadType.name,
        additions: selectedAdditions.map(id => ADDITIONS.find(a => a.id === id)?.name || ''),
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 bg-white/80 backdrop-blur-md p-2 rounded-full text-gray-500 hover:text-dark z-10 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="h-56 relative">
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>

        <div className="p-6 -mt-12 relative bg-white rounded-t-3xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-black text-dark">{product.name}</h2>
              <p className="text-gray-500 text-sm mt-1">{product.description}</p>
            </div>
            <div className="text-2xl font-black text-primary">
              {totalPrice} <span className="text-sm">ج.م</span>
            </div>
          </div>

          <div className="space-y-6">
            {/* Bread Type Selection */}
            <div>
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                نوع العيش
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {BREAD_TYPES.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setBreadType(type)}
                    className={`p-3 rounded-xl border-2 text-sm font-bold transition-all ${
                      breadType.id === type.id
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-gray-200'
                    }`}
                  >
                    {type.name}
                    {type.price > 0 && <span className="block text-[10px] mt-0.5">(+{type.price}ج.م)</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Additions Selection */}
            <div>
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                الإضافات
              </h3>
              <div className="flex flex-wrap gap-2">
                {ADDITIONS.map((add) => (
                  <button
                    key={add.id}
                    onClick={() => toggleAddition(add.id)}
                    className={`px-4 py-2 rounded-full border-2 text-sm font-bold transition-all flex items-center gap-2 ${
                      selectedAdditions.includes(add.id)
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-100 bg-gray-50 text-gray-600'
                    }`}
                  >
                    {selectedAdditions.includes(add.id) && <Check size={14} />}
                    {add.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg mt-8 shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all active:scale-[0.98]"
          >
            إضافة للسلة - {totalPrice} ج.م
          </button>
        </div>
      </motion.div>
    </div>
  );
}
