export type CategoryKey =
  | 'الكل'
  | 'الأدوات المدرسية'
  | 'الأدوات المكتبية'
  | 'الرسم والفنون'
  | 'الشنط والمستلزمات'
  | 'الكتب والروايات'
  | 'الملحقات المكتبية'
  | 'الألعاب التعليمية'
  | 'عروض التوفير';

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: Exclude<CategoryKey, 'الكل'>;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  tag?: 'bestseller' | 'new' | 'deal';
  sku: string;
  image: string;
  secondaryImage: string;
  description: string;
  specs: string[];
}

export interface StudentBundle {
  id: string;
  stage: string;
  title: string;
  subtitle: string;
  price: number;
  oldPrice: number;
  items: string[];
  badge: string;
}

export const BRAND_CONFIG = {
  name: 'مكتبة اليوم المشرق',
  englishName: 'Maktabat Al-Yawm Al-Mushriq',
  city: 'المدينة المنورة',
  whatsapp: '966557914190',
  whatsappDisplay: '0557914190',
  storeUrl: 'https://al-yawm-al-mushriq-new.vercel.app/#productsSection',
  colors: {
    navy: '#132A4A',
    gold: '#D49B35',
  },
};

export const BRAND_LOGOS = [
  'Roco روكو',
  'Faber-Castell فابر كاستل',
  'Uni-ball يوني بول',
  'Canson كانسون',
  'HP إتش بي',
  'Staedtler ستيدلر',
  'Rotring روترينغ',
  'Maped مابيد',
];

function svgDataUrl(title: string, subtitle: string, accent: string, bg: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#DCE5F0"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" rx="28" fill="url(#g)"/>
    <circle cx="670" cy="110" r="130" fill="${accent}" fill-opacity="0.14"/>
    <circle cx="130" cy="500" r="160" fill="#132A4A" fill-opacity="0.06"/>
    <rect x="70" y="70" width="660" height="460" rx="22" fill="#FFFFFF" fill-opacity="0.88" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
    <rect x="115" y="135" width="170" height="36" rx="18" fill="#132A4A"/>
    <text x="200" y="159" text-anchor="middle" fill="#F0C76B" font-family="sans-serif" font-size="18" font-weight="700">${title.slice(0, 18)}</text>
    <text x="400" y="305" text-anchor="middle" fill="#132A4A" font-family="sans-serif" font-size="34" font-weight="800">${title}</text>
    <text x="400" y="355" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="22">${subtitle}</text>
    <rect x="280" y="405" width="240" height="8" rx="4" fill="${accent}"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'fc-36',
    title: 'علبة ألوان خشبية فابر كاستل (36 لون)',
    brand: 'Faber-Castell',
    category: 'الرسم والفنون',
    price: 72.0,
    oldPrice: 89.0,
    rating: 4.9,
    reviews: 84,
    badge: 'الأكثر مبيعاً',
    tag: 'bestseller',
    sku: 'FC-36-WD',
    image: svgDataUrl('فابر كاستل 36 لون', 'ألوان خشبية فنية عالية الصبغة', '#D49B35', '#F8F5EE'),
    secondaryImage: svgDataUrl('تدرج لوني احترافي', 'مقاومة للكسر وسهلة البري', '#132A4A', '#EEF2F7'),
    description: 'ألوان خشبية أصلية من فابر كاستل مناسبة للطلاب والفنانين مع تدرج غني وثبات ممتاز.',
    specs: ['36 لوناً متنوعاً', 'خشب سهل البري', 'مناسب للرسم والتظليل'],
  },
  {
    id: 'roco-bag',
    title: 'حقيبة ظهر مدرسية مقاومة للماء متعددة الجيوب',
    brand: 'Roco روكو',
    category: 'الشنط والمستلزمات',
    price: 129.0,
    oldPrice: 160.0,
    rating: 4.7,
    reviews: 62,
    badge: 'وفر 19%',
    tag: 'deal',
    sku: 'RC-BG-09',
    image: svgDataUrl('حقيبة ظهر روكو', 'مقاومة للماء + قسم لابتوب', '#D49B35', '#EAF0F6'),
    secondaryImage: svgDataUrl('ظهر طبي مريح', 'توزيع مثالي للوزن المدرسي', '#132A4A', '#F4F6F9'),
    description: 'حقيبة مدرسية وجامعية عملية مع بطانة مريحة للظهر وجيوب منظمة للدفاتر والأجهزة.',
    specs: ['مقاومة للرذاذ والماء', 'جيب لابتوب 15.6 بوصة', 'سحابات معدنية متينة'],
  },
  {
    id: 'uni-12',
    title: 'طقم أقلام حبر جاف يوني بول (12 قلم)',
    brand: 'Uni-ball',
    category: 'الأدوات المدرسية',
    price: 28.5,
    oldPrice: 36.0,
    rating: 4.9,
    reviews: 145,
    badge: 'مفضل الطلاب',
    tag: 'bestseller',
    sku: 'UB-PN-12',
    image: svgDataUrl('أقلام يوني بول', 'انسيابية كتابة فائقة (12 قلم)', '#D49B35', '#F3F6FA'),
    secondaryImage: svgDataUrl('حبر سريع الجفاف', 'مثالي للاختبارات والمحاضرات', '#132A4A', '#F8FAFC'),
    description: 'طقم أقلام حبر جاف يجمع بين دقة الخط والراحة أثناء الكتابة الطويلة.',
    specs: ['12 قلم أزرق/أسود', 'جفاف سريع بدون تلطيخ', 'قبضة مطاطية مريحة'],
  },
  {
    id: 'roco-a4',
    title: 'طقم دفاتر سلك جامعية A4 (6 حبات)',
    brand: 'Roco روكو',
    category: 'الأدوات المدرسية',
    price: 54.0,
    oldPrice: 75.0,
    rating: 4.8,
    reviews: 120,
    badge: 'الأكثر طلباً',
    tag: 'bestseller',
    sku: 'RC-NB-A4',
    image: svgDataUrl('دفاتر سلك A4', 'عبوة 6 دفاتر للجامعة والثانوي', '#D49B35', '#EEF3F8'),
    secondaryImage: svgDataUrl('ورق ناعم 80gsm', 'تسطير واضح ومريح للعين', '#132A4A', '#F5F7FA'),
    description: 'مجموعة دفاتر سلك متينة بأغلفة مقواة تتحمل الاستخدام اليومي طوال الفصل الدراسي.',
    specs: ['مقاس A4', '6 دفاتر في العبوة', 'سلك معدني مزدوج'],
  },
  {
    id: 'hp-a4',
    title: 'ورق تصوير HP A4 80gsm (500 ورقة)',
    brand: 'HP',
    category: 'الأدوات المكتبية',
    price: 24.0,
    oldPrice: 29.0,
    rating: 4.9,
    reviews: 96,
    badge: 'جودة طباعة',
    tag: 'new',
    sku: 'HP-80-500',
    image: svgDataUrl('ورق HP A4', 'رزمة 500 ورقة 80 جرام', '#D49B35', '#F1F5F9'),
    secondaryImage: svgDataUrl('مناسب لليزر والإنكجت', 'تغذية سلسة بدون انحشار', '#132A4A', '#E8EEF5'),
    description: 'ورق طباعة وتصوير عالي البياض مناسب للأبحاث، الفواتير، والطباعة المكتبية الكثيفة.',
    specs: ['500 ورقة', 'وزن 80gsm', 'نتائج حادة للأبيض والأسود والملون'],
  },
  {
    id: 'rotring-calc',
    title: 'آلة حاسبة علمية للطلاب والجامعات (570 وظيفة)',
    brand: 'Rotring',
    category: 'الملحقات المكتبية',
    price: 68.0,
    oldPrice: 82.0,
    rating: 4.8,
    reviews: 49,
    badge: 'عروض الأسبوع',
    tag: 'deal',
    sku: 'RT-CL-570',
    image: svgDataUrl('حاسبة علمية', '570 وظيفة رياضية وهندسية', '#D49B35', '#EAEFF6'),
    secondaryImage: svgDataUrl('شاشة متعددة الأسطر', 'معتمدة للثانوي والهندسة', '#132A4A', '#F7F9FC'),
    description: 'آلة حاسبة علمية متقدمة تدعم الكسور، المصفوفات، والإحصاء لطلاب المدارس والجامعات.',
    specs: ['570 وظيفة', 'غطاء منزلق واقٍ', 'بطارية طويلة العمر'],
  },
  {
    id: 'canson-a3',
    title: 'دفتر رسم كانسون A3 ورق سميك',
    brand: 'Canson',
    category: 'الرسم والفنون',
    price: 42.0,
    oldPrice: 52.0,
    rating: 4.8,
    reviews: 54,
    badge: 'وصل حديثاً',
    tag: 'new',
    sku: 'CS-SK-A3',
    image: svgDataUrl('دفتر كانسون A3', 'مناسب للأكريليك والفحم والرصاص', '#D49B35', '#F6F4EE'),
    secondaryImage: svgDataUrl('ملمس احترافي', 'لا يتشرب الحبر بسهولة', '#132A4A', '#EEF2F6'),
    description: 'دفتر رسم فني بمقاس A3 مثالي للمشاريع المدرسية والجامعية.',
    specs: ['مقاس A3', 'أوراق مقاومة للتموج', 'تجليد حلزوني عملي'],
  },
  {
    id: 'staedtler-hl',
    title: 'أقلام تحديد ستيدلر باستيل (6 ألوان)',
    brand: 'Staedtler',
    category: 'الأدوات المدرسية',
    price: 26.0,
    oldPrice: 33.0,
    rating: 4.7,
    reviews: 78,
    tag: 'new',
    sku: 'ST-HL-06',
    image: svgDataUrl('هايلايتر ستيدلر', '6 ألوان باستيل مريحة للعين', '#D49B35', '#F3F6FA'),
    secondaryImage: svgDataUrl('رأس مزدوج للخطوط', 'تحديد دقيق وملاحظات منظمة', '#132A4A', '#EDF2F7'),
    description: 'مجموعة أقلام تحديد للمذاكرة والملخصات دون تظليل زائد على الصفحة.',
    specs: ['6 ألوان باستيل', 'حبر يدوم طويلاً', 'تصميم مريح'],
  },
  {
    id: 'books-bundle',
    title: 'مجموعة كتب تطوير الذات والقراءة المسائية',
    brand: 'دار اليوم المشرق',
    category: 'الكتب والروايات',
    price: 95.0,
    oldPrice: 120.0,
    rating: 4.9,
    reviews: 41,
    badge: 'عروض التوفير',
    tag: 'deal',
    sku: 'BK-SET-03',
    image: svgDataUrl('مجموعة القراءة', '3 كتب مختارة بعناية', '#D49B35', '#ECEFF5'),
    secondaryImage: svgDataUrl('إهداء أنيق', 'مناسبة للطلاب والمثقفين', '#132A4A', '#F5F7FA'),
    description: 'تشكيلة كتب مختارة لتنمية المهارات الدراسية والمهنية.',
    specs: ['3 عناوين ورقية', 'طباعة واضحة', 'إمكانية التغليف كهدية'],
  },
  {
    id: 'stem-kit',
    title: 'لعبة تعليمية لبناء الأشكال الهندسية والمغناطيس',
    brand: 'مختبر المشرق',
    category: 'الألعاب التعليمية',
    price: 79.0,
    oldPrice: 98.0,
    rating: 4.8,
    reviews: 37,
    tag: 'new',
    sku: 'ED-MG-64',
    image: svgDataUrl('ألعاب تعليمية', '64 قطعة لتنمية التفكير المكاني', '#D49B35', '#EEF3F9'),
    secondaryImage: svgDataUrl('آمنة للأطفال', 'حواف ناعمة وألوان زاهية', '#132A4A', '#F8FAFC'),
    description: 'أداة تعليمية ممتعة تساعد الأطفال على فهم الهندسة والتركيب.',
    specs: ['64 قطعة', 'مناسبة لسن 6+', 'علبة حفظ منظمة'],
  },
  {
    id: 'desk-set',
    title: 'طقم تنظيم المكتب الكحلي والذهبي (5 قطع)',
    brand: 'مكتبة اليوم المشرق',
    category: 'الأدوات المكتبية',
    price: 64.0,
    oldPrice: 79.0,
    rating: 4.7,
    reviews: 29,
    tag: 'bestseller',
    sku: 'DS-ORG-05',
    image: svgDataUrl('منظم مكتب فاخر', '5 قطع متناسقة للمكاتب', '#D49B35', '#E9EEF5'),
    secondaryImage: svgDataUrl('هوية كحلي وذهبي', 'ترتيب أنيق للأقلام والأوراق', '#132A4A', '#F4F6FA'),
    description: 'طقم مكتبي متكامل لحفظ الأقلام، الملاحظات، والمستندات اليومية.',
    specs: ['حامل أقلام', 'حامل مذكرات', 'قاعدة ثابتة'],
  },
  {
    id: 'mega-save',
    title: 'صندوق التوفير المكتبي والمدرسي الشامل',
    brand: 'عروض التوفير',
    category: 'عروض التوفير',
    price: 149.0,
    oldPrice: 199.0,
    rating: 5.0,
    reviews: 53,
    badge: 'وفر 25%',
    tag: 'deal',
    sku: 'SV-BOX-25',
    image: svgDataUrl('صندوق التوفير', 'تشكيلة قرطاسية وطباعة مخفضة', '#D49B35', '#F7F3EA'),
    secondaryImage: svgDataUrl('توصيل بالمدينة', 'جاهز للاستلام أو الشحن', '#132A4A', '#EBF0F7'),
    description: 'باقة اقتصادية تجمع بين الدفاتر، الأقلام، التحديد، وورق التصوير.',
    specs: ['توفير 25%', 'مناسب للأسر', 'متوفر في الفرع'],
  },
];

export const STUDENT_BUNDLES: StudentBundle[] = [
  {
    id: 'bundle-uni',
    stage: 'الجامعي والثانوي',
    title: 'باقة الطالب الجامعي المتكاملة',
    subtitle: 'دفاتر سلك A4 + أقلام يوني بول + حقيبة ظهر',
    price: 185.0,
    oldPrice: 211.5,
    items: ['6 دفاتر سلك A4', 'طقم أقلام يوني بول', 'حقيبة ظهر مقاومة للماء'],
    badge: 'الأكثر اختياراً',
  },
  {
    id: 'bundle-art',
    stage: 'الفنون والتصميم',
    title: 'باقة الفنون والرسم الإبداعية',
    subtitle: 'ألوان فابر كاستل (36 لون) + دفتر رسم كانسون A3',
    price: 105.0,
    oldPrice: 118.0,
    items: ['علبة ألوان 36 لون', 'دفتر رسم A3', 'أقلام تحديد'],
    badge: 'إبداعي',
  },
  {
    id: 'bundle-exams',
    stage: 'المذاكرة والاختبارات',
    title: 'باقة الاختبارات والمذاكرة',
    subtitle: 'أقلام تحديد ستيدلر + آلة حاسبة علمية + دفاتر A4',
    price: 135.0,
    oldPrice: 156.0,
    items: ['آلة حاسبة 570 وظيفة', 'هايلايتر ستيدلر', 'دفاتر مراجعة'],
    badge: 'توفير فوري',
  },
];
