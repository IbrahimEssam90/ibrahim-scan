import { CONFIG } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-12 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-black text-primary mb-4">{CONFIG.restaurantName}</h3>
            <p className="text-gray-300 leading-relaxed">
              نقدم لكم أجود أنواع الفول والطعمية المصرية الأصيلة بجودة عالية وطعم لا يقاوم منذ سنوات.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/menu" className="hover:text-primary transition-colors">قائمة الطعام</a></li>
              <li><a href="/cart" className="hover:text-primary transition-colors">سلة المشتريات</a></li>
              <li><a href="/login" className="hover:text-primary transition-colors">حسابي</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">اتصل بنا</h4>
            <p className="text-gray-400">{CONFIG.address}</p>
            <p className="text-gray-400" dir="ltr">{CONFIG.phone1}</p>
            <p className="text-gray-400" dir="ltr">{CONFIG.phone2}</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} {CONFIG.restaurantName}. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
