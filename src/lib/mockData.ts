import { supabase } from './supabase';

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string;
  base_price: number;
  image_url: string;
  available: boolean;
}

export const getCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase.from('categories').select('*').order('name');
  if (error || !data || data.length === 0) return MOCK_CATEGORIES;
  return data;
};

export const getProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
  if (error || !data || data.length === 0) return MOCK_PRODUCTS;
  return data;
};

export const MOCK_CATEGORIES: Category[] = [
  { id: '1', name: 'سندوتشات الفول', slug: 'foul-sandwiches' },
  { id: '2', name: 'سندوتشات الطعمية', slug: 'falafel-sandwiches' },
  { id: '3', name: 'سندوتشات البطاطس', slug: 'potato-sandwiches' },
  { id: '4', name: 'العلب', slug: 'boxes' },
  { id: '5', name: 'المقبلات والإضافات', slug: 'appetizers' },
];

export const MOCK_PRODUCTS: Product[] = [
  // Foul Sandwiches
  {
    id: 'f1',
    category_id: '1',
    name: 'ساندوتش فول',
    description: 'فول مدمس بالخلطة الأصلية',
    base_price: 11,
    image_url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'f2',
    category_id: '1',
    name: 'فول البركة',
    description: 'فول مدمس بخلطة البركة الخاصة',
    base_price: 20,
    image_url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'f3',
    category_id: '1',
    name: 'فول إسكندراني',
    description: 'فول مدمس مع البصل والطماطم والفلفل',
    base_price: 13,
    image_url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },

  // Falafel Sandwiches
  {
    id: 't1',
    category_id: '2',
    name: 'ساندوتش طعمية',
    description: 'طعمية مقلية مقرمشة',
    base_price: 11,
    image_url: 'https://images.unsplash.com/photo-1593001874117-c99c5edbb81f?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: 't2',
    category_id: '2',
    name: 'طعمية مخصوص',
    description: 'طعمية مع إضافات خاصة',
    base_price: 13,
    image_url: 'https://images.unsplash.com/photo-1593001874117-c99c5edbb81f?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: 't3',
    category_id: '2',
    name: 'طعمية محشية',
    description: 'طعمية محشوة بخلطة حارة',
    base_price: 13,
    image_url: 'https://images.unsplash.com/photo-1593001874117-c99c5edbb81f?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },

  // Potato Sandwiches
  {
    id: 'b1',
    category_id: '3',
    name: 'بطاطس صوابع',
    description: 'بطاطس مقلية صوابع مقرمشة',
    base_price: 15,
    image_url: 'https://images.unsplash.com/photo-1573016608244-7d5fb097eeea?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'b2',
    category_id: '3',
    name: 'بطاطس شيبسي',
    description: 'بطاطس شيبسي منزلية',
    base_price: 15,
    image_url: 'https://images.unsplash.com/photo-1573016608244-7d5fb097eeea?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },

  // Boxes (using middle price for simplicity)
  {
    id: 'box1',
    category_id: '4',
    name: 'علبة فول سادة',
    description: 'علبة فول مدمس تكفي لعدة أشخاص',
    base_price: 26,
    image_url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'box2',
    category_id: '4',
    name: 'علبة طعمية',
    description: 'عدد ١٠ أقراص طعمية',
    base_price: 25,
    image_url: 'https://images.unsplash.com/photo-1593001874117-c99c5edbb81f?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },

  // Appetizers
  {
    id: 'a1',
    category_id: '5',
    name: 'طحينة',
    description: 'سلطة طحينة مميزة',
    base_price: 12,
    image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'a2',
    category_id: '5',
    name: 'باذنجان مخلل',
    description: 'باذنجان بالخل والثوم',
    base_price: 10,
    image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=300&h=200&auto=format&fit=crop',
    available: true,
  },
];
