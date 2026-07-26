import React from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setActivePage, setSelectedProductId, addToCart, wishlist, toggleWishlist } = useShop();

  const isWishlisted = wishlist.includes(product.id);
  const brandName = (product as any).brandName || product.brandId || 'MIRAGE';

  const handleCardClick = () => {
    setSelectedProductId(product.id);
    setActivePage('pdp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, 0); 
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const salePercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="group relative w-full aspect-[4/5] sm:aspect-[3/4] bg-[#F4F4F4] cursor-pointer overflow-hidden flex flex-col"
      onClick={handleCardClick}
    >
      {/* 
        1. GIANT WATERMARK - Now featuring "SI MIRAGE"
        Scales perfectly from mobile (80px) to desktop (160px)
      */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <span className="text-[85px] sm:text-[120px] lg:text-[160px] font-black text-black/[0.03] tracking-tighter whitespace-nowrap -rotate-90 origin-center transition-transform duration-1000 group-hover:scale-110 select-none">
          SI MIRAGE
        </span>
      </div>

      {/* 
        2. VERTICAL TYPOGRAPHY & BADGE
        Adjusted padding for mobile (p-3) and desktop (p-4)
      */}
      <div className="absolute top-0 left-0 h-full p-3 sm:p-4 flex flex-col justify-between z-20 pointer-events-none">
        <div className="flex flex-col items-start gap-3 sm:gap-4">
          {/* Aesthetic Red Accent Line */}
          <div className="w-[2px] h-6 sm:h-8 bg-[#FF2800]" />
          
          {/* Vertical Brand Name */}
          <span className="[writing-mode:vertical-lr] rotate-180 text-[8px] sm:text-[10px] font-bold tracking-[0.3em] text-gray-900 uppercase">
            {brandName}
          </span>
        </div>

        {product.tag && (
          <span className="bg-black text-white text-[8px] sm:text-[9px] font-black tracking-widest uppercase px-1.5 sm:px-2 py-3 sm:py-4 [writing-mode:vertical-lr] rotate-180">
            {product.tag === 'SALE' && salePercentage > 0 ? `-${salePercentage}%` : product.tag}
          </span>
        )}
      </div>

      {/* 
        3. FLOATING PRODUCT IMAGE
        Adjusted padding so it doesn't clash with the shutter on mobile
      */}
      <div className="absolute inset-0 pl-6 pb-16 sm:pl-8 sm:pb-20 flex items-center justify-center z-10">
        <img
          src={product.image}
          alt={product.name}
          className="w-[85%] h-[85%] sm:w-4/5 sm:h-4/5 object-contain mix-blend-multiply drop-shadow-2xl transition-all duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.15] group-hover:-translate-y-2 sm:group-hover:-translate-y-4"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </div>

      {/* 
        4. MINIMALIST ACTIONS (Top Right)
      */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30">
        <button
          onClick={handleWishlistToggle}
          className="p-1.5 sm:p-2 text-gray-900 hover:text-[#FF2800] transition-colors duration-300"
          aria-label="Wishlist"
        >
          <Heart 
            className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${isWishlisted ? 'fill-[#FF2800] text-[#FF2800] scale-110' : 'stroke-[1.5px]'}`} 
          />
        </button>
      </div>

      {/* 
        5. THE SHUTTER REVEAL (Bottom Section)
        Height and padding optimized for smaller mobile screens
      */}
      <div className="absolute bottom-0 left-0 w-full h-[65px] sm:h-[85px] bg-white z-20 overflow-hidden flex flex-col justify-end">
        
        {/* Default State: Price and Name */}
        <div className="absolute inset-0 p-3 sm:p-5 flex justify-between items-end transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full">
          <div className="flex flex-col max-w-[60%]">
            <h3 className="text-xs sm:text-base font-extrabold tracking-tight text-black line-clamp-1 uppercase">
              {product.name}
            </h3>
            <span className="text-[8px] sm:text-[10px] text-gray-500 font-medium tracking-widest uppercase mt-0.5 line-clamp-1">
              {product.frameShape || 'Signature Collection'}
            </span>
          </div>
          
          <div className="flex flex-col items-end text-right shrink-0">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[8px] sm:text-[10px] text-gray-400 line-through font-bold">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-sm sm:text-base font-black text-black">
              Rs. {product.price.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Hover State: The Red Shutter (Quick Add) */}
        <button
          onClick={handleAddToCart}
          className="absolute inset-0 bg-[#FF2800] p-3 sm:p-5 flex items-center justify-between translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 cursor-pointer"
        >
          <span className="text-white text-xs sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase flex items-center gap-2 sm:gap-3">
            <div className="w-4 sm:w-8 h-[1px] bg-white" />
            Add To Cart
          </span>
          <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </button>
      </div>
      
    </motion.div>
  );
};