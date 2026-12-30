import React, { useState } from 'react';
import { Eye, MessageCircle, ShoppingBag, Star, Check } from 'lucide-react';
import { BRAND_CONFIG, Product } from '../data/catalog';

interface Props {
  product: Product;
  index: number;
  onAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<Props> = ({ product, index, onAdd, onQuickView }) => {
  const [added, setAdded] = useState(false);

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : null;

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const waUrl = `https://wa.me/${BRAND_CONFIG.whatsapp}?text=${encodeURIComponent(
    `مرحباً مكتبة اليوم المشرق، أود الاستفسار عن: ${product.title} (${product.price.toFixed(2)} ر.س)`
  )}`;

  return (
    <article
      className="product-card is-visible flex flex-col justify-between"
      style={{ transitionDelay: `${Math.min(index * 35, 210)}ms` }}
    >
      <div>
        <div className="product-media">
          {discount && (
            <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full text-xs font-extrabold bg-gradient-to-l from-[#D49B35] to-[#F0C76B] text-[#0B192E] shadow">
              وفر {discount}%
            </span>
          )}
          <img src={product.image} alt={product.title} loading="lazy" className="primary-img" />
          <img src={product.secondaryImage} alt={`${product.title} - معاينة`} loading="lazy" className="secondary-img" />

          <div className="product-quick-actions">
            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold transition ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#132A4A] text-white hover:bg-[#D49B35] hover:text-[#0B192E]'
              }`}
            >
              {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
              {added ? 'تمت الإضافة' : 'أضف للسلة'}
            </button>
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="p-2.5 rounded-xl bg-white/95 text-[#132A4A] border border-[#132A4A]/15 hover:border-[#D49B35] transition"
              aria-label="معاينة سريعة"
            >
              <Eye className="w-4 h-4" />
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition"
              aria-label="طلب عبر واتساب"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-[#132A4A]">{product.brand}</span>
            <span>{product.category}</span>
          </div>
          <h3 className="font-bold text-[#132A4A] text-sm sm:text-base leading-snug line-clamp-2">
            {product.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-amber-600 font-bold">
            <Star className="w-3.5 h-3.5 fill-[#D49B35] text-[#D49B35]" />
            <span>{product.rating}</span>
            <span className="text-slate-400 font-normal">({product.reviews})</span>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-base font-black text-[#132A4A]">{product.price.toFixed(2)} ر.س</span>
          {product.oldPrice && (
            <span className="text-xs line-through text-slate-400">{product.oldPrice.toFixed(2)}</span>
          )}
        </div>
        <span className="text-[11px] font-semibold text-slate-400">{product.sku}</span>
      </div>
    </article>
  );
};
