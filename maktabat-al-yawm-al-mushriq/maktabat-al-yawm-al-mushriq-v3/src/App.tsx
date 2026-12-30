import React, { useEffect, useMemo, useState } from 'react';
import {
  Search, ShoppingCart, Printer, QrCode, Sparkles, Truck, ShieldCheck,
  X, Plus, Minus, Send, PhoneCall, MapPin, CheckCircle2
} from 'lucide-react';
import {
  BRAND_CONFIG, BRAND_LOGOS, CategoryKey, PRODUCTS, Product, STUDENT_BUNDLES
} from './data/catalog';
import { BrandLogo } from './components/BrandLogo';
import { ProductCard } from './components/ProductCard';
import { SplashScreen } from './components/SplashScreen';

interface CartEntry {
  id: string;
  title: string;
  price: number;
  qty: number;
}

interface HeroSlide {
  id: string;
  durationMs: number;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  ctaText: string;
  ctaHref: string;
}

const CATEGORIES: CategoryKey[] = [
  'الكل',
  'الأدوات المدرسية',
  'الأدوات المكتبية',
  'الرسم والفنون',
  'الشنط والمستلزمات',
  'الكتب والروايات',
  'الملحقات المكتبية',
  'الألعاب التعليمية',
  'عروض التوفير',
];

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'basket',
    durationMs: 5500,
    badge: 'سلة العودة الدراسية • المدينة المنورة',
    title: 'كل مستلزماتك في عربة واحدة',
    highlight: 'بأصالة وجودة',
    description: 'دفاتر، أقلام، حاسبات، وأدوات هندسية مختارة بعناية للطلاب والمكاتب.',
    image: '/assets/hero-basket.jpg',
    ctaText: 'تصفح المنتجات',
    ctaHref: '#productsSection',
  },
  {
    id: 'pens',
    durationMs: 6000,
    badge: 'أقلام وألوان يومية',
    title: 'كتابة سلسة وتنظيم',
    highlight: 'يفرق في يومك',
    description: 'تشكيلة واسعة من الأقلام الملونة، أقلام التحديد، وأدوات المكتب العملية.',
    image: '/assets/hero-pens.jpg',
    ctaText: 'اكتشف الأدوات',
    ctaHref: '#productsSection',
  },
  {
    id: 'shelves',
    durationMs: 6500,
    badge: 'أرفف الكتب والدفاتر',
    title: 'مكتبة متكاملة للكتب',
    highlight: 'والإصدارات المميزة',
    description: 'تنسيق واضح وألوان متعددة تسهل عليك اختيار المراجع والدفاتر المناسبة.',
    image: '/assets/hero-shelves.jpg',
    ctaText: 'حاسبة الطباعة',
    ctaHref: '#printSection',
  },
  {
    id: 'notes',
    durationMs: 7000,
    badge: 'تصاميم عصرية للدفاتر',
    title: 'دفاتر ملاحظات بطابع',
    highlight: 'مختلف ومبهج',
    description: 'دفاتر يوميات وملاحظات بتصاميم متنوعة مثالية للهدايا والباقات الجاهزة.',
    image: '/assets/hero-notes.jpg',
    ctaText: 'استعرض الباقات',
    ctaHref: '#bundlesSection',
  },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('الكل');
  const [activeTag, setActiveTag] = useState<'all' | 'bestseller' | 'new' | 'deal'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartEntry[]>([
    { id: 'uni-12', title: 'طقم أقلام حبر جاف يوني بول (12 قلم)', price: 28.5, qty: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [slidePaused, setSlidePaused] = useState(false);

  const [pages, setPages] = useState(25);
  const [copies, setCopies] = useState(1);
  const [colorMode, setColorMode] = useState<'bw' | 'color'>('bw');
  const [bindingFee, setBindingFee] = useState(0);

  const [orgCount, setOrgCount] = useState(35);
  const [orgRate, setOrgRate] = useState(110);

  useEffect(() => {
    if (slidePaused || cartOpen || quickProduct) return;
    const currentDuration = HERO_SLIDES[activeSlide]?.durationMs ?? 6000;
    const timer = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, currentDuration);
    return () => window.clearTimeout(timer);
  }, [activeSlide, slidePaused, cartOpen, quickProduct]);

  const currentSlide = HERO_SLIDES[activeSlide];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'الكل' || p.category === selectedCategory;
      const tagMatch = activeTag === 'all' || p.tag === activeTag;
      const q = searchQuery.trim().toLowerCase();
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && tagMatch && qMatch;
    });
  }, [selectedCategory, activeTag, searchQuery]);

  const addToCart = (item: { id: string; title: string; price: number }) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === item.id);
      if (existing) {
        return prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const printUnitRate = colorMode === 'bw' ? 0.25 : 1.5;
  const printTotal = pages * copies * printUnitRate + bindingFee;

  const orgSubtotal = orgCount * orgRate;
  const orgDiscount = orgCount >= 20 ? 0.15 : 0;
  const orgEstimate = orgSubtotal * (1 - orgDiscount);

  const checkoutWhatsApp = () => {
    if (!cart.length) return;
    const lines = cart.map((i) => `• ${i.title} ×${i.qty} = ${(i.price * i.qty).toFixed(2)} ر.س`).join('%0A');
    const msg = `مرحباً ${BRAND_CONFIG.name}، أود إتمام الطلب:%0A${lines}%0Aالإجمالي: ${cartTotal.toFixed(2)} ر.س`;
    window.open(`https://wa.me/${BRAND_CONFIG.whatsapp}?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7FA] text-[#132A4A]">
      <SplashScreen durationMs={3000} />

      <div className="bg-[#0B192E] text-slate-200 text-xs py-2 px-4 border-b border-[#D49B35]/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#D49B35]" /> توصيل سريع بالمدينة المنورة</span>
            <span className="hidden sm:inline text-[#F0C76B] font-semibold">عروض العودة الدراسية والطباعة الفورية</span>
          </div>
          <a href={`https://wa.me/${BRAND_CONFIG.whatsapp}`} target="_blank" rel="noreferrer" className="text-[#F0C76B] font-bold hover:underline">
            واتساب: {BRAND_CONFIG.whatsappDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#132A4A]/95 backdrop-blur-md text-white border-b-2 border-[#D49B35] shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="#top"><BrandLogo /></a>

          <div className="hidden md:flex items-center flex-1 max-w-md bg-white/10 border border-white/15 rounded-xl px-3 py-2 focus-within:border-[#D49B35]">
            <Search className="w-4 h-4 text-[#F0C76B] ml-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن دفتر، قلم، حاسبة، أو ماركة..."
              className="bg-transparent text-sm text-white placeholder:text-slate-300 w-full outline-none"
            />
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold">
            <a href="#productsSection" className="hover:text-[#F0C76B] transition">المتجر</a>
            <a href="#bundlesSection" className="hover:text-[#F0C76B] transition">الباقات</a>
            <a href="#printSection" className="hover:text-[#F0C76B] transition">الطباعة</a>
            <a href="#qrSection" className="hover:text-[#F0C76B] transition">الباركود</a>
          </nav>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-l from-[#D49B35] to-[#F0C76B] text-[#0B192E] font-extrabold px-4 py-2.5 rounded-xl shadow hover:brightness-105 transition shrink-0"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm">السلة ({cartCount})</span>
          </button>
        </div>
      </header>

      <section
        id="top"
        onMouseEnter={() => setSlidePaused(true)}
        onMouseLeave={() => setSlidePaused(false)}
        className="relative overflow-hidden hero-morning-bg text-white py-14 sm:py-20"
      >
        {/* صور السلايدر بوضوح أعلى مع انتقال Crossfade + Ken Burns */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden="true"
              style={{ backgroundImage: `url('${slide.image}')` }}
              className={`absolute inset-0 bg-cover bg-center contrast-105 brightness-105 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-65 hero-ken-burns' : 'opacity-0 scale-105'
              }`}
            />
          );
        })}

        {/* تدرج كحلي متوازن: يحفظ وضوح النصوص دون طمس الصورة */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0B192E]/80 via-[#132A4A]/45 to-[#0B192E]/30"
        />
        <div
          aria-hidden="true"
          className="hero-glow-orb pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#D49B35]/15 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-10 items-center">
          <div key={currentSlide.id} className="lg:col-span-7 space-y-5 hero-text-reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B192E]/75 border border-[#D49B35]/55 text-[#F0C76B] text-xs font-bold backdrop-blur-sm">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{currentSlide.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              {currentSlide.title} <span className="text-[#F0C76B]">{currentSlide.highlight}</span>
            </h1>

            <p className="text-slate-100 text-base sm:text-lg max-w-2xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
              {currentSlide.description}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={currentSlide.ctaHref}
                className="cta-shimmer px-6 py-3.5 rounded-xl bg-gradient-to-l from-[#D49B35] to-[#F0C76B] text-[#0B192E] font-extrabold shadow-lg hover:-translate-y-0.5 transition"
              >
                {currentSlide.ctaText}
              </a>
              <a
                href="#printSection"
                className="px-6 py-3.5 rounded-xl bg-[#0B192E]/70 border border-white/30 font-bold hover:bg-[#0B192E]/85 hover:border-[#D49B35]/65 transition backdrop-blur-sm"
              >
                حاسبة الطباعة
              </a>
            </div>

            {/* مؤشرات التنقل + إيقاف مؤقت */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`الانتقال إلى الشريحة ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeSlide ? 'w-8 bg-[#F0C76B]' : 'w-2.5 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSlidePaused((p) => !p)}
                className="text-xs text-slate-200 hover:text-[#F0C76B] transition drop-shadow"
              >
                {slidePaused ? 'تشغيل' : 'إيقاف مؤقت'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-3 max-w-lg">
              <div className="bg-[#0B192E]/75 border border-[#D49B35]/40 rounded-2xl p-3 text-center backdrop-blur-sm hover:border-[#F0C76B]/75 transition">
                <div className="text-xl font-black text-[#F0C76B]">+450</div>
                <div className="text-xs text-slate-200">صنف قرطاسية</div>
              </div>
              <div className="bg-[#0B192E]/75 border border-[#D49B35]/40 rounded-2xl p-3 text-center backdrop-blur-sm hover:border-[#F0C76B]/75 transition">
                <div className="text-xl font-black text-[#F0C76B]">15 د</div>
                <div className="text-xs text-slate-200">تجهيز الطباعة</div>
              </div>
              <div className="bg-[#0B192E]/75 border border-[#D49B35]/40 rounded-2xl p-3 text-center backdrop-blur-sm hover:border-[#F0C76B]/75 transition">
                <div className="text-xl font-black text-[#F0C76B]">100%</div>
                <div className="text-xs text-slate-200">أصناف أصلية</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="animate-float-slow bg-[#F6EFE2] text-[#132A4A] rounded-3xl p-6 border-2 border-[#D49B35] shadow-[0_20px_50px_rgba(0,0,0,0.45)] max-w-sm mx-auto text-center space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#9A6712]">بطاقة الكاونتر الذكية</div>
              <div className="w-44 h-44 mx-auto rounded-2xl border-4 border-[#132A4A] p-3 bg-white flex items-center justify-center">
                <div className="w-full h-full qr-pattern rounded-lg opacity-95" />
              </div>
              <div className="font-black text-lg">امسح الباركود لفتح المتجر</div>
              <p className="text-xs text-slate-600">اطلب الباقات أو أرسل ملفات الطباعة مباشرة عبر واتساب</p>
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-[#132A4A] text-[#F0C76B] text-xs font-extrabold hover:bg-[#0B192E] transition"
              >
                إرسال ملف طباعة سريع
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          {BRAND_LOGOS.map((brand) => (
            <span key={brand} className="px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-xs sm:text-sm font-bold text-[#132A4A] hover:border-[#D49B35] transition">
              {brand}
            </span>
          ))}
        </div>
      </section>

      <section id="productsSection" className="max-w-7xl w-full mx-auto px-4 py-14 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-[#B67E1E]">كتالوج المتجر</span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#132A4A]">اكتشف أفضل اختياراتنا</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['all', 'bestseller', 'new', 'deal'] as const).map((tag) => {
              const labels = { all: 'الكل', bestseller: 'الأكثر مبيعاً', new: 'وصل حديثاً', deal: 'عروض الأسبوع' };
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                    activeTag === tag
                      ? 'bg-[#132A4A] text-[#F0C76B]'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#D49B35]'
                  }`}
                >
                  {labels[tag]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                selectedCategory === cat
                  ? 'bg-gradient-to-l from-[#D49B35] to-[#F0C76B] text-[#0B192E] shadow'
                  : 'bg-white text-[#132A4A] border border-slate-200 hover:border-[#D49B35]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onAdd={(p) => addToCart({ id: p.id, title: p.title, price: p.price })}
              onQuickView={(p) => setQuickProduct(p)}
            />
          ))}
        </div>
      </section>

      <section id="bundlesSection" className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <div>
            <span className="text-xs font-extrabold text-[#B67E1E]">توفير فوري</span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#132A4A]">باقات العودة الدراسية الجاهزة</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {STUDENT_BUNDLES.map((b) => (
              <div key={b.id} className="rounded-3xl border border-slate-200 bg-[#F9FAFC] p-6 flex flex-col justify-between hover:border-[#D49B35] hover:shadow-xl transition">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#132A4A] text-[#F0C76B]">{b.stage}</span>
                    <span className="text-xs font-extrabold text-[#B67E1E]">{b.badge}</span>
                  </div>
                  <h3 className="text-xl font-black text-[#132A4A]">{b.title}</h3>
                  <p className="text-sm text-slate-600">{b.subtitle}</p>
                  <ul className="space-y-1.5 pt-2 text-sm text-slate-700">
                    {b.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D49B35] shrink-0" /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="text-xl font-black text-[#132A4A]">{b.price.toFixed(2)} ر.س</div>
                    <div className="text-xs line-through text-slate-400">{b.oldPrice.toFixed(2)} ر.س</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({ id: b.id, title: b.title, price: b.price });
                      setCartOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#132A4A] text-white text-sm font-bold hover:bg-[#D49B35] hover:text-[#0B192E] transition"
                  >
                    أضف الباقة
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="printSection" className="max-w-7xl w-full mx-auto px-4 py-14 grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#132A4A] text-[#F0C76B] flex items-center justify-center shrink-0">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#132A4A]">حاسبة الطباعة والتغليف</h2>
              <p className="text-xs text-slate-500">أبحاث، ملازم، عروض تقديمية، وتجليد حراري</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="space-y-1 text-sm font-bold">
              <span>عدد الصفحات</span>
              <input type="number" min={1} value={pages} onChange={(e) => setPages(Math.max(1, Number(e.target.value)))} className="w-full rounded-xl border border-slate-300 px-3 py-2.5" />
            </label>
            <label className="space-y-1 text-sm font-bold">
              <span>عدد النسخ</span>
              <input type="number" min={1} value={copies} onChange={(e) => setCopies(Math.max(1, Number(e.target.value)))} className="w-full rounded-xl border border-slate-300 px-3 py-2.5" />
            </label>
            <label className="space-y-1 text-sm font-bold">
              <span>نوع الطباعة</span>
              <select value={colorMode} onChange={(e) => setColorMode(e.target.value as 'bw' | 'color')} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white">
                <option value="bw">أبيض وأسود (0.25 ر.س / صفحة)</option>
                <option value="color">ملون عالي الجودة (1.50 ر.س / صفحة)</option>
              </select>
            </label>
            <label className="space-y-1 text-sm font-bold">
              <span>التجليد</span>
              <select value={bindingFee} onChange={(e) => setBindingFee(Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white">
                <option value={0}>بدون تجليد</option>
                <option value={8}>تغليف حراري / سلك (+8 ر.س)</option>
                <option value={18}>تجليد فاخر (+18 ر.س)</option>
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between bg-[#F6F7FA] rounded-2xl p-4">
            <div>
              <div className="text-xs text-slate-500">التكلفة التقديرية</div>
              <div className="text-2xl font-black text-[#132A4A]">{printTotal.toFixed(2)} ر.س</div>
            </div>
            <button
              type="button"
              onClick={() => {
                addToCart({
                  id: `print-${pages}-${copies}-${colorMode}-${bindingFee}`,
                  title: `طباعة ${pages} صفحة ×${copies} (${colorMode === 'bw' ? 'أبيض وأسود' : 'ملون'})`,
                  price: printTotal,
                });
                setCartOpen(true);
              }}
              className="px-5 py-3 rounded-xl bg-gradient-to-l from-[#D49B35] to-[#F0C76B] text-[#0B192E] font-extrabold shadow"
            >
              إضافة للسلة
            </button>
          </div>
        </div>

        <div className="bg-[#132A4A] text-white rounded-3xl p-6 sm:p-8 shadow-lg space-y-5">
          <div>
            <span className="text-xs font-extrabold text-[#F0C76B]">طلبات المدارس والجهات</span>
            <h2 className="text-xl sm:text-2xl font-black mt-1">حاسبة التوريد والكميات</h2>
            <p className="text-sm text-slate-300 mt-1">خصم تلقائي 15% للطلبات من 20 طالباً أو موظفاً فأكثر.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="space-y-1 text-sm font-bold">
              <span className="text-slate-200">العدد</span>
              <input type="number" min={1} value={orgCount} onChange={(e) => setOrgCount(Math.max(1, Number(e.target.value)))} className="w-full rounded-xl bg-white/10 border border-white/20 px-3 py-2.5 text-white" />
            </label>
            <label className="space-y-1 text-sm font-bold">
              <span className="text-slate-200">الفئة</span>
              <select value={orgRate} onChange={(e) => setOrgRate(Number(e.target.value))} className="w-full rounded-xl bg-[#0B192E] border border-white/20 px-3 py-2.5 text-white">
                <option value={85}>ابتدائي / متوسط (85 ر.س)</option>
                <option value={110}>ثانوي / جامعي (110 ر.س)</option>
                <option value={140}>توريد مكتبي (140 ر.س)</option>
              </select>
            </label>
          </div>

          <div className="bg-white/10 border border-[#D49B35]/40 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-[#F0C76B]">التقدير الأولي {orgDiscount > 0 ? '(بعد خصم 15%)' : ''}</div>
              <div className="text-2xl font-black">{orgEstimate.toFixed(2)} ر.س</div>
            </div>
            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsapp}?text=${encodeURIComponent(
                `طلب تسعيرة توريد: العدد ${orgCount}، التقدير الأولي ${orgEstimate.toFixed(2)} ر.س`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F0C76B] text-[#0B192E] font-extrabold text-sm"
            >
              <Send className="w-4 h-4" /> إرسال التسعيرة
            </a>
          </div>
        </div>
      </section>

      <section id="qrSection" className="max-w-7xl w-full mx-auto px-4 pb-16">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-right">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#B67E1E]">
              <QrCode className="w-4 h-4" /> تكامل الفرع مع المتجر
            </div>
            <h2 className="text-2xl font-black text-[#132A4A]">لوحة باركود جاهزة للطباعة عند الكاونتر</h2>
            <p className="text-sm text-slate-600 max-w-xl">
              تمكّن العملاء من فتح الكتالوج أو إرسال ملفات الطباعة لواتساب ({BRAND_CONFIG.whatsappDisplay}) خلال ثوانٍ.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print mt-2 px-5 py-2.5 rounded-xl bg-[#132A4A] text-white text-sm font-bold hover:bg-[#D49B35] hover:text-[#0B192E] transition"
            >
              طباعة اللوحة
            </button>
          </div>
          <div className="w-40 h-40 rounded-2xl border-4 border-[#132A4A] p-3 bg-white shrink-0">
            <div className="w-full h-full qr-pattern rounded-lg" />
          </div>
        </div>
      </section>

      <footer className="mt-auto bg-[#0B192E] text-slate-300 border-t-4 border-[#D49B35] py-10">
        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-3 gap-8 text-sm">
          <div className="space-y-3">
            <BrandLogo />
            <p className="text-slate-400">
              متجر متكامل للكتب، القرطاسية، مستلزمات الطلاب، والطباعة في {BRAND_CONFIG.city}.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white">المزايا</div>
            <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-[#D49B35]" /> توصيل سريع واستلام من الفرع</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#D49B35]" /> منتجات أصلية وفواتير جهات</div>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white">التواصل</div>
            <a href={`https://wa.me/${BRAND_CONFIG.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#F0C76B] font-bold">
              <PhoneCall className="w-4 h-4" /> واتساب: {BRAND_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
      </footer>

      {quickProduct && (
        <div className="modal-backdrop fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setQuickProduct(null)}>
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[16/10] bg-slate-100">
              <img src={quickProduct.image} alt={quickProduct.title} className="w-full h-full object-cover" />
              <button type="button" onClick={() => setQuickProduct(null)} className="absolute top-3 left-3 p-2 rounded-full bg-white shadow">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#B67E1E]">{quickProduct.brand} • {quickProduct.category}</span>
                <span className="text-lg font-black text-[#132A4A]">{quickProduct.price.toFixed(2)} ر.س</span>
              </div>
              <h3 className="text-xl font-black text-[#132A4A]">{quickProduct.title}</h3>
              <p className="text-sm text-slate-600">{quickProduct.description}</p>
              <ul className="space-y-1 text-xs text-slate-700">
                {quickProduct.specs.map((s) => <li key={s}>• {s}</li>)}
              </ul>
              <button
                type="button"
                onClick={() => {
                  addToCart({ id: quickProduct.id, title: quickProduct.title, price: quickProduct.price });
                  setQuickProduct(null);
                  setCartOpen(true);
                }}
                className="w-full py-3 rounded-xl bg-[#132A4A] text-white font-extrabold hover:bg-[#D49B35] hover:text-[#0B192E] transition"
              >
                أضف إلى السلة
              </button>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="cart-drawer fixed inset-0 z-50 bg-black/50 flex justify-start" onClick={() => setCartOpen(false)}>
          <div className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between border-b pb-4">
                <h3 className="text-lg font-black text-[#132A4A]">سلة الطلبات ({cartCount})</h3>
                <button type="button" onClick={() => setCartOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="text-sm text-slate-500 py-10 text-center">السلة فارغة حالياً.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <div className="text-sm font-bold text-[#132A4A]">{item.title}</div>
                      <div className="text-xs text-slate-500">{(item.price * item.qty).toFixed(2)} ر.س</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => updateQty(item.id, -1)} className="p-1 rounded-md border"><Minus className="w-3.5 h-3.5" /></button>
                      <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
                      <button type="button" onClick={() => updateQty(item.id, 1)} className="p-1 rounded-md border"><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex items-center justify-between text-base font-black">
                <span>الإجمالي</span>
                <span>{cartTotal.toFixed(2)} ر.س</span>
              </div>
              <button
                type="button"
                onClick={checkoutWhatsApp}
                className="w-full py-3.5 rounded-xl bg-gradient-to-l from-[#D49B35] to-[#F0C76B] text-[#0B192E] font-extrabold shadow"
              >
                إرسال الطلب عبر واتساب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
