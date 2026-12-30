import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  ShoppingCart,
  Printer,
  BookOpen,
  Package,
  QrCode,
  Sparkles,
  CheckCircle2,
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Truck,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { SplashScreen } from './components/SplashScreen';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  badge?: string;
}

interface CartItem extends Product {
  quantity: number;
}

const WHATSAPP_NUMBER = '966557914190';
const DISPLAY_PHONE = '0557914190';

const PRODUCTS: Product[] = [
  { id: 1, name: 'رزمة ورق طباعة A4 (80 جرام - 500 ورقة)', category: 'ورق وطباعة', price: 22, unit: 'رزمة', badge: 'الأكثر مبيعاً' },
  { id: 2, name: 'باقة أدوات مدرسية متكاملة للمرحلة الابتدائية', category: 'مستلزمات الطلاب', price: 65, unit: 'باقة', badge: 'عرض موسمي' },
  { id: 3, name: 'دفاتر سلك جامعي (100 ورقة - طقم 5 دفاتر)', category: 'دفاتر وكراسات', price: 35, unit: 'طقم' },
  { id: 4, name: 'أقلام جاف زرقاء وسوداء (علبة 12 قلم)', category: 'أقلام وألوان', price: 18, unit: 'علبة' },
  { id: 5, name: 'طقم ألوان فلوماستر وخشبية (24 لون)', category: 'أقلام وألوان', price: 28, unit: 'طقم' },
  { id: 6, name: 'ملفات وحافظات بلاستيكية مقسمة (طقم 10 ملفات)', category: 'تنظيم ومكاتب', price: 24, unit: 'طقم' },
  { id: 7, name: 'طباعة ملونة وتغليف حراري / سلك (10 صفحات)', category: 'ورق وطباعة', price: 15, unit: 'خدمة' },
  { id: 8, name: 'موسوعة أدوات المكتب للموظفين والشركات', category: 'تنظيم ومكاتب', price: 85, unit: 'باقة', badge: 'خصم كميات' },
];

const CATEGORIES = ['الكل', 'ورق وطباعة', 'مستلزمات الطلاب', 'دفاتر وكراسات', 'أقلام وألوان', 'تنظيم ومكاتب'];

export function App() {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts =
    activeCategory === 'الكل' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const buildWhatsAppLink = (customMessage?: string) => {
    if (customMessage) {
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage)}`;
    }
    const lines = cart.map(
      (item) => `• ${item.name} (${item.quantity} × ${item.price} ر.س = ${item.quantity * item.price} ر.س)`
    );
    const msg = `مرحباً مكتبة اليوم المشرق، أرغب بطلب:\n${lines.join('\n')}\n\nالإجمالي التقريبي: ${totalPrice} ر.س`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7FA] text-[#132A4A]">
      {/* شاشة التحميل الافتتاحية (3 ثوانٍ) */}
      <SplashScreen durationMs={3000} />

      {/* الهيدر */}
      <header className="sticky top-0 z-40 bg-[#0B192E]/95 backdrop-blur-md border-b border-[#D49B35]/30 text-white no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#top" className="shrink-0">
            <BrandLogo light />
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-200">
            <a href="#catalog" className="hover:text-[#F0C76B] transition-colors">المنتجات</a>
            <a href="#services" className="hover:text-[#F0C76B] transition-colors">خدمات الطباعة</a>
            <a href="#wholesale" className="hover:text-[#F0C76B] transition-colors">المدارس والشركات</a>
            <a href="#qrSection" className="hover:text-[#F0C76B] transition-colors">باركود الكاونتر</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppLink('مرحباً مكتبة اليوم المشرق، أود الاستفسار عن توفر منتجاتكم.')}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D49B35] hover:bg-[#F0C76B] text-[#0B192E] font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>واتساب سريع</span>
            </a>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="فتح سلة الطلبات"
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-[#D49B35]/50 transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-[#F0C76B]" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -left-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#D49B35] text-[#0B192E] text-xs font-extrabold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* القسم الرئيسي (Hero) */}
      <main id="top" className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-bl from-[#0B192E] via-[#132A4A] to-[#0B192E] text-white py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D49B35]/20 border border-[#D49B35]/50 text-[#F0C76B] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>المدينة المنورة • خدمة سريعة للطلاب والمدارس</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-tight">
                كل ما تحتاجه من <span className="text-[#F0C76B]">القرطاسية والطباعة</span> في مكان واحد
              </h1>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl">
                نوفر مستلزمات المدارس والجامعات، أدوات المكاتب، وخدمات الطباعة والتغليف بجودة عالية وأسعار مناسبة مع تجهيز فوري عبر واتساب.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#D49B35] hover:bg-[#F0C76B] text-[#0B192E] font-extrabold text-sm sm:text-base shadow-lg transition-colors"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>تصفح المنتجات</span>
                </a>
                <a
                  href={buildWhatsAppLink('مرحباً، أود إرسال ملف للطباعة والتغليف.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm sm:text-base transition-colors"
                >
                  <Printer className="w-5 h-5 text-[#F0C76B]" />
                  <span>أرسل ملفك للطباعة</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm space-y-2">
                <Truck className="w-7 h-7 text-[#F0C76B]" />
                <div className="font-extrabold text-lg">تجهيز سريع</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  اطلب عبر واتساب واستلم طلبك جاهزاً بدون انتظار داخل المدينة المنورة.
                </p>
              </div>
              <div className="p-5 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm space-y-2">
                <Building2 className="w-7 h-7 text-[#F0C76B]" />
                <div className="font-extrabold text-lg">خصم 15%</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  أسعار خاصة للمدارس، الجامعات، والشركات للطلبات من 20 فأكثر.
                </p>
              </div>
              <div className="p-5 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm space-y-2">
                <Printer className="w-7 h-7 text-[#F0C76B]" />
                <div className="font-extrabold text-lg">طباعة وتغليف</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  طباعة ملونة وعادية، تغليف حراري وسلك، وتصوير مستندات بدقة عالية.
                </p>
              </div>
              <div className="p-5 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm space-y-2">
                <ShieldCheck className="w-7 h-7 text-[#F0C76B]" />
                <div className="font-extrabold text-lg">جودة مضمونة</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  تشكيلة مختارة من أشهر الماركات المدرسية والمكتبية بأسعار تنافسية.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* الكتالوج */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold text-[#D49B35]">تصفح حسب القسم</span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#132A4A] mt-1">
                أبرز المنتجات والباقات
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border ${
                    activeCategory === cat
                      ? 'bg-[#132A4A] text-white border-[#132A4A]'
                      : 'bg-white text-[#132A4A] border-slate-200 hover:border-[#D49B35]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-slate-200/80 p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#D49B35]/70 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#F6F7FA] text-[#132A4A]">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#D49B35]/20 text-[#9A6E1B]">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-base text-[#132A4A] leading-snug">
                    {product.name}
                  </h3>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xl font-black text-[#132A4A]">{product.price}</span>
                    <span className="text-xs font-semibold text-slate-500 mr-1">ر.س / {product.unit}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#132A4A] hover:bg-[#D49B35] text-white hover:text-[#0B192E] text-xs font-bold transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>أضف للسلة</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* خدمات الطباعة */}
        <section id="services" className="bg-white border-y border-slate-200/80 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#F6F7FA] border border-slate-200/80 space-y-3">
              <Printer className="w-8 h-8 text-[#D49B35]" />
              <h3 className="font-extrabold text-lg">طباعة الأبحاث والملازم</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                طباعة ملونة وأبيض وأسود بجودة واضحة، مع إمكانية إرسال الملف PDF عبر واتساب والاستلام السريع.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-[#F6F7FA] border border-slate-200/80 space-y-3">
              <Package className="w-8 h-8 text-[#D49B35]" />
              <h3 className="font-extrabold text-lg">تجهيز الحقائب المدرسية</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                أرسل قائمة المدرسة عبر واتساب ونجهز لك كل الأصناف المطلوبة بدقة وتغليف مرتب.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-[#F6F7FA] border border-slate-200/80 space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#D49B35]" />
              <h3 className="font-extrabold text-lg">التغليف الحراري والسلك</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                تجليد وتغليف المذكرات، البطاقات، والشهادات بمقاسات متنوعة ولمسة احترافية.
              </p>
            </div>
          </div>
        </section>

        {/* قسم الجملة والمدارس */}
        <section id="wholesale" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="rounded-3xl bg-gradient-to-l from-[#132A4A] to-[#0B192E] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#D49B35]/40">
            <div className="space-y-3 text-right max-w-2xl">
              <span className="inline-block text-xs font-extrabold px-3 py-1 rounded-full bg-[#D49B35]/20 text-[#F0C76B]">
                للمدارس والجامعات والجهات
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">
                خصم 15% لطلبات الكميات (من 20 فأكثر)
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                نوفر عروض أسعار رسمية وتجهيز متكامل لرزم الورق، الأقلام، الدفاتر، وملفات المكاتب في المدينة المنورة.
              </p>
            </div>

            <a
              href={buildWhatsAppLink('مرحباً، أود طلب عرض سعر خاص بالكميات/المدارس في المدينة المنورة.')}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#D49B35] hover:bg-[#F0C76B] text-[#0B192E] font-extrabold text-sm sm:text-base shadow-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>اطلب عرض سعر الآن</span>
            </a>
          </div>
        </section>

        {/* قسم باركود الكاونتر */}
        <section id="qrSection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-white rounded-3xl border-2 border-dashed border-[#D49B35]/70 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-right max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#D49B35]">
                <QrCode className="w-4 h-4" />
                <span>جاهز للطباعة على الكاونتر</span>
              </div>
              <h2 className="text-2xl font-black text-[#132A4A]">
                امسح الباركود واطلب أو أرسل ملفك مباشرة
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                يمكنك طباعة هذه البطاقة ووضعها عند مدخل المكتبة أو كاونتر المحاسبة لتسهيل وصول العملاء إلى الكتالوج وواتساب.
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#132A4A] hover:bg-[#0B192E] text-white text-xs font-bold transition-colors"
              >
                <Printer className="w-4 h-4 text-[#F0C76B]" />
                <span>طباعة ملصق الكاونتر</span>
              </button>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-[#F6F7FA] border border-[#D49B35]/50 shrink-0">
              <div className="w-32 h-32 rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
                <QrCode className="w-24 h-24 text-[#132A4A]" />
              </div>
              <div className="text-center">
                <div className="font-extrabold text-sm text-[#132A4A]">مكتبة اليوم المشرق</div>
                <div className="text-xs font-bold text-[#D49B35]" dir="ltr">{DISPLAY_PHONE}</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* الفوتر */}
      <footer className="bg-[#0B192E] text-slate-300 border-t border-[#D49B35]/30 py-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <BrandLogo light />

          <div className="flex flex-wrap gap-6 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D49B35]" />
              <span>المدينة المنورة، المملكة العربية السعودية</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D49B35]" />
              <span dir="ltr">{DISPLAY_PHONE}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D49B35]" />
              <span>يومياً: 8 صباحاً – 11 مساءً</span>
            </div>
          </div>
        </div>
      </footer>

      {/* سلة الطلبات الجانبية */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end no-print">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsCartOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="p-5 bg-[#0B192E] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold">
                <ShoppingCart className="w-5 h-5 text-[#F0C76B]" />
                <span>سلة الطلبات ({totalItems})</span>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-slate-400 space-y-2">
                  <ShoppingCart className="w-10 h-10 mx-auto opacity-40" />
                  <p className="text-sm font-semibold">سلتك فارغة حالياً</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#132A4A] truncate">{item.name}</div>
                      <div className="text-xs text-[#D49B35] font-bold mt-0.5">
                        {item.price * item.quantity} ر.س
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-extrabold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="w-7 h-7 rounded-lg text-rose-500 hover:bg-rose-50 flex items-center justify-center mr-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-[#F6F7FA] space-y-3">
                <div className="flex items-center justify-between text-base font-black text-[#132A4A]">
                  <span>الإجمالي التقريبي</span>
                  <span>{totalPrice} ر.س</span>
                </div>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#D49B35] hover:bg-[#F0C76B] text-[#0B192E] font-extrabold text-sm shadow-md transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>إتمام الطلب عبر واتساب</span>
                </a>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
