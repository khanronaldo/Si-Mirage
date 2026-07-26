import React, { useState, useRef, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { Star, Heart, ShoppingBag, Plus, Minus, Maximize2, ShieldCheck, ChevronDown, X, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

// Signature cut-corner shape
const HINGE_CLIP = "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))";

// Motion Variants
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 25 } }
};

export const ProductDetail: React.FC = () => {
  const { selectedProductId, selectedBrandId, addToCart, wishlist, toggleWishlist, setIsCartOpen, setActivePage, products } = useShop();

  // Selected Product Fetch
  const product = useMemo(() => {
    const list = products && products.length > 0 ? products : PRODUCTS;
    if (selectedProductId) {
      const match = list.find((p) => p.id === selectedProductId);
      if (match) {
        if (!selectedBrandId || match.brandId?.toLowerCase() === selectedBrandId.toLowerCase()) {
          return match;
        }
      }
    }
    if (selectedBrandId) {
      const brandMatch = list.find((p) => p.brandId?.toLowerCase() === selectedBrandId.toLowerCase());
      if (brandMatch) return brandMatch;
    }
    return list[0];
  }, [selectedProductId, selectedBrandId, products]);

  // Gallery & Purchase States
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  // Accordion State
  const [activeAccordion, setActiveAccordion] = useState<'specs' | 'shipping' | 'reviews' | null>('specs');

  // Zoom Ref & Style
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: 'none' });
  const zoomContainerRef = useRef<HTMLDivElement | null>(null);

  // Full Reviews State
  const [reviews, setReviews] = useState([
    { author: 'Suleman K.', rating: 5, date: '2026-07-01', text: 'Exceptional craftsmanship. The frame details capture the light beautifully. Super lightweight and crisp lens clarity.' },
    { author: 'Mehak A.', rating: 5, date: '2026-06-25', text: 'Absolute luxury feeling. Fits amazingly well and looks stunning in person.' }
  ]);
  const [newAuthor, setNewAuthor] = useState<string>('');
  const [newRating, setNewRating] = useState<number>(5);
  const [newReviewText, setNewReviewText] = useState<string>('');
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  // Zoom Handling
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = zoomContainerRef.current;
    if (!container) return;
    const { left, top, width, height } = container.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${product.images[activeImageIdx] || product.image})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '220%',
    });
  };

  const handleMouseLeave = () => setZoomStyle({ display: 'none' });

  const handleAddToCartClick = () => addToCart(product, quantity, selectedColorIdx);
  const handleBuyNowClick = () => {
    addToCart(product, quantity, selectedColorIdx);
    setIsCartOpen(true);
  };

  const handleColorSelect = (idx: number) => {
    setSelectedColorIdx(idx);
    const colorOpt = product.colors[idx];
    if (colorOpt && colorOpt.image) {
      const imgIdx = product.images.indexOf(colorOpt.image);
      if (imgIdx > -1) setActiveImageIdx(imgIdx);
    }
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newReviewText) return;
    const newRev = {
      author: newAuthor,
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      text: newReviewText
    };
    setReviews([newRev, ...reviews]);
    setNewAuthor(''); setNewRating(5); setNewReviewText('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  const toggleAccordion = (section: 'specs' | 'shipping' | 'reviews') => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="relative min-h-screen bg-[#FBFBFD] text-black selection:bg-[#FF2800] selection:text-white pt-24 sm:pt-28 md:pt-32 pb-16">
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Navigation & Breadcrumbs */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-2"
        >
          <button
            onClick={() => setActivePage('shop')}
            className="group flex items-center space-x-3 text-neutral-400 hover:text-black transition-colors text-[10px] tracking-[0.25em] font-sans font-extrabold uppercase"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm group-hover:bg-[#FF2800] group-hover:text-white transition-all duration-300">
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
            </div>
            <span>BACK TO COLLECTION</span>
          </button>
          
          <div className="flex items-center space-x-2 text-[9px] tracking-widest text-zinc-400 font-sans uppercase bg-white/80 px-4 py-2 rounded-full border border-black/5 shadow-sm">
            <span>ATELIER</span>
            <span className="text-[#FF2800]">&middot;</span>
            <span>{product.category}</span>
            <span className="text-[#FF2800]">&middot;</span>
            <span className="text-black font-semibold">{product.name}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          
          {/* Gallery Stage */}
          <div className="lg:col-span-7 space-y-4 lg:sticky top-28">
            <div className="flex flex-col-reverse sm:flex-row gap-4 sm:gap-6">
              
              {/* Thumbnails */}
              <div className="flex sm:flex-col gap-3 shrink-0 hide-scrollbar overflow-x-auto sm:overflow-visible z-20">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 transition-all duration-300 flex items-center justify-center group ${
                      activeImageIdx === idx 
                        ? 'bg-white border-2 border-[#FF2800] shadow-md scale-100' 
                        : 'border border-black/5 bg-white/80 hover:bg-white hover:border-black/20 opacity-70 hover:opacity-100 scale-95'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="max-w-[85%] max-h-[85%] object-contain group-hover:scale-105 transition-transform duration-300" />
                  </button>
                ))}
              </div>

              {/* Product Card Styled Container */}
              <div className="flex-1 relative aspect-[1/1] sm:aspect-[4/3] lg:aspect-[1/1] rounded-[2.5rem] bg-gradient-to-b from-neutral-50 via-white to-stone-100/80 border border-black/5 shadow-[0_15px_40px_rgba(0,0,0,0.04)] overflow-hidden group flex items-center justify-center p-6 sm:p-10 transition-all duration-500">
                
                {/* 🎯 PRODUCT CARD STYLE WATERMARK (Clean, low opacity background text) */}
                <span className="absolute bottom-4 right-6 text-5xl sm:text-7xl lg:text-8xl font-black text-black/[0.035] font-display uppercase tracking-widest pointer-events-none select-none z-0">
                  {product.brandId || 'SI-MIRAGE'}
                </span>

                {/* Top Atelier Tag */}
                <div className="absolute top-6 left-6 z-20 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-black/5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF2800]" />
                  <span className="text-[9px] font-mono tracking-[0.2em] font-extrabold text-black/70 uppercase">
                    ATELIER VIEW
                  </span>
                </div>

                {/* Main Image Display */}
                <div
                  ref={zoomContainerRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="w-full h-full cursor-crosshair relative flex items-center justify-center z-10"
                >
                  {/* Soft Ground Contact Shadow */}
                  <div className="absolute bottom-[14%] w-[60%] h-[7%] rounded-[100%] bg-black/10 blur-xl pointer-events-none group-hover:scale-105 group-hover:bg-black/15 transition-all duration-500" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeImageIdx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={product.images[activeImageIdx] || product.image}
                        alt={product.name}
                        className="max-w-[88%] max-h-[88%] object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.12)] group-hover:scale-105 transition-transform duration-500 ease-out relative z-10"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Hover Zoom Lens Overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none hidden md:block rounded-[2.5rem] transition-opacity duration-300 bg-white z-30"
                    style={{ ...zoomStyle, opacity: zoomStyle.display === 'block' ? 1 : 0 }}
                  />
                </div>

                {/* Lightbox Maximizer */}
                <button
                  onClick={() => setIsLightboxOpen(true)}
                  className="absolute bottom-6 left-6 p-3.5 bg-white/90 backdrop-blur-md border border-black/5 hover:bg-black text-gray-700 hover:text-white rounded-full shadow-sm hover:shadow-lg hover:scale-110 transition-all duration-300 z-20"
                  aria-label="Maximize view"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

          {/* Product Details Section */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="lg:col-span-5 space-y-7 lg:sticky top-28"
          >
            
            {/* Title & Price */}
            <motion.div variants={fadeUpVariant} className="relative z-10 pb-6 border-b border-black/5">
              <div className="flex justify-between items-start">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/5 rounded-full mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF2800]" />
                    <span className="text-[9px] tracking-[0.2em] font-display uppercase text-black font-bold">
                      {product.frameShape} &middot; {product.category}
                    </span>
                  </div>
                  <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 leading-[1.1]">
                    {product.name}
                  </h1>
                </div>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="relative p-3.5 bg-white border border-black/5 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group/wish shrink-0 mt-1"
                >
                  <Heart className={`w-5 h-5 relative z-10 transition-colors duration-300 ${isWishlisted ? 'fill-[#FF2800] text-[#FF2800]' : 'text-gray-400 group-hover/wish:text-black'}`} />
                </button>
              </div>

              <div className="flex items-center space-x-3 mt-4 bg-white w-fit px-3 py-1.5 rounded-full border border-black/5 shadow-sm">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-zinc-200 fill-zinc-100'}`} />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-900 font-sans">{product.rating}</span>
                <span className="w-1 h-1 rounded-full bg-gray-300" />
                <span className="text-xs text-gray-500 font-sans hover:text-black transition-colors cursor-pointer underline underline-offset-4">
                  {reviews.length} Client Reviews
                </span>
              </div>

              <div className="mt-5 flex items-end space-x-4">
                <span className="text-3xl font-bold text-gray-900 font-sans">
                  PKR {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-red-400/80 line-through font-sans mb-1">
                    PKR {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </motion.div>

            {/* Color Swatches */}
            <motion.div variants={fadeUpVariant} className="space-y-3">
              <h3 className="text-[10px] tracking-[0.2em] font-display text-gray-400 uppercase font-bold flex items-center gap-2">
                Frame Finish: <span className="text-black bg-black/5 px-2 py-0.5 rounded-md">{product.colors[selectedColorIdx]?.name || product.frameColor}</span>
              </h3>
              <div className="flex space-x-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    onClick={() => handleColorSelect(idx)}
                    className="relative w-9 h-9 rounded-full flex items-center justify-center outline-none group"
                    aria-label={`Select ${color.name}`}
                  >
                    {selectedColorIdx === idx && (
                      <motion.div 
                        layoutId="activeColorRing"
                        className="absolute inset-[-4px] rounded-full border-2 border-[#FF2800]"
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      />
                    )}
                    <div 
                      className="w-full h-full rounded-full border border-black/10 shadow-sm transition-transform duration-200 group-hover:scale-105"
                      style={{ backgroundColor: color.hex }} 
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Cart & Buy Buttons */}
            <motion.div variants={fadeUpVariant} className="pt-2 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                
                <div className="flex items-center justify-between bg-white border border-black/10 rounded-xl h-13 w-full sm:w-32 shadow-sm">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-black transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold font-sans text-sm text-black select-none">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-black transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCartClick}
                  style={{ clipPath: HINGE_CLIP }}
                  className="group/add relative overflow-hidden flex-1 bg-white border border-black/15 text-black font-sans text-xs tracking-[0.2em] font-extrabold uppercase h-13 flex items-center justify-center space-x-2 transition-all duration-300 hover:bg-black hover:text-white active:scale-[0.98]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO BAG</span>
                </button>
              </div>

              <button
                onClick={handleBuyNowClick}
                style={{ clipPath: HINGE_CLIP }}
                className="group/buy relative overflow-hidden w-full bg-[#FF2800] hover:bg-[#E62400] text-white font-sans text-xs tracking-[0.2em] font-extrabold uppercase h-13 flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98]"
              >
                <span className="flex items-center gap-2">
                  <span>PROCEED TO BUY</span>
                  <ArrowRight className="w-4 h-4 group-hover/buy:translate-x-1 transition-transform" />
                </span>
              </button>
            </motion.div>

            {/* Accordions */}
            <motion.div variants={fadeUpVariant} className="space-y-3 pt-2">
              
              {/* Specs */}
              <div className="bg-white border border-black/5 rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleAccordion('specs')}
                  className="w-full flex items-center justify-between p-4.5 text-left font-display outline-none"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-gray-900 flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#FF2800]" />
                    ATELIER SPECIFICATIONS
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${activeAccordion === 'specs' ? 'rotate-180 text-[#FF2800]' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeAccordion === 'specs' && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <div className="px-5 pb-5 pt-1 text-sm text-gray-600 font-sans space-y-4">
                        <p className="leading-relaxed text-xs sm:text-sm">{product.description}</p>
                        <div className="grid grid-cols-3 gap-3 p-3.5 bg-neutral-50 rounded-xl border border-black/5">
                          <div>
                            <p className="text-[9px] tracking-widest text-zinc-400 uppercase font-semibold">Shape</p>
                            <p className="text-black font-semibold mt-0.5 text-xs">{product.specs.frameShape}</p>
                          </div>
                          <div>
                            <p className="text-[9px] tracking-widest text-zinc-400 uppercase font-semibold">Material</p>
                            <p className="text-black font-semibold mt-0.5 text-xs">{product.specs.frameMaterial}</p>
                          </div>
                          <div>
                            <p className="text-[9px] tracking-widest text-zinc-400 uppercase font-semibold">Lens</p>
                            <p className="text-black font-semibold mt-0.5 text-xs">{product.specs.treatment}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Shipping */}
              <div className="bg-white border border-black/5 rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex items-center justify-between p-4.5 text-left font-display outline-none"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-gray-900 flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#FF2800]" />
                    PREMIUM DELIVERY
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${activeAccordion === 'shipping' ? 'rotate-180 text-[#FF2800]' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeAccordion === 'shipping' && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 font-sans space-y-3 leading-relaxed">
                        <p><strong className="text-black font-semibold">Priority Transport:</strong> Free secure delivery across Pakistan on orders above PKR 10,000.</p>
                        <p><strong className="text-black font-semibold">Timeline:</strong> 2-3 business days via TCS Express with live tracking.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Reviews */}
              <div className="bg-white border border-black/5 rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleAccordion('reviews')}
                  className="w-full flex items-center justify-between p-4.5 text-left font-display outline-none"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-gray-900 flex items-center gap-2.5">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    CLIENT REVIEWS ({reviews.length})
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${activeAccordion === 'reviews' ? 'rotate-180 text-[#FF2800]' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeAccordion === 'reviews' && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <div className="px-5 pb-5 pt-1 space-y-5">
                        
                        <form onSubmit={handleAddReview} className="bg-neutral-50 p-4 rounded-xl border border-black/5 space-y-3">
                          <h4 className="text-[10px] tracking-[0.2em] font-display text-gray-900 font-bold uppercase">Leave a Review</h4>
                          {reviewSuccess && (
                            <div className="bg-emerald-50 text-emerald-800 text-xs p-2.5 rounded-lg border border-emerald-100 flex items-center gap-2">
                              <Check className="w-3.5 h-3.5" /> Review submitted successfully.
                            </div>
                          )}
                          <div className="grid grid-cols-2 gap-3">
                            <input type="text" required placeholder="Your Name" value={newAuthor} onChange={(e) => setNewAuthor(e.target.value)}
                              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-sans focus:border-[#FF2800] outline-none" />
                            <select value={newRating} onChange={(e) => setNewRating(Number(e.target.value))}
                              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-sans focus:border-[#FF2800] outline-none cursor-pointer">
                              <option value="5">★★★★★ (5)</option>
                              <option value="4">★★★★☆ (4)</option>
                            </select>
                          </div>
                          <textarea required rows={2} placeholder="Share your experience..." value={newReviewText} onChange={(e) => setNewReviewText(e.target.value)}
                            className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-sans resize-none focus:border-[#FF2800] outline-none" />
                          <button type="submit" className="w-full bg-gray-900 hover:bg-black text-white text-[10px] tracking-widest font-bold uppercase py-2.5 rounded-lg transition-colors">
                            Submit Review
                          </button>
                        </form>

                        <div className="space-y-3">
                          {reviews.map((rev, i) => (
                            <div key={i} className="p-3.5 bg-neutral-50/50 rounded-xl border border-black/5">
                              <div className="flex justify-between items-center mb-1.5">
                                <span className="text-xs font-bold text-gray-900 font-display">{rev.author}</span>
                                <span className="text-[9px] text-zinc-400 font-mono">{rev.date}</span>
                              </div>
                              <div className="flex text-amber-400 mb-1.5">
                                {[...Array(5)].map((_, rIdx) => (
                                  <Star key={rIdx} className={`w-3 h-3 ${rIdx < rev.rating ? 'fill-amber-400' : 'text-zinc-200 fill-zinc-100'}`} />
                                ))}
                              </div>
                              <p className="text-xs text-gray-600 font-sans leading-relaxed">{rev.text}</p>
                            </div>
                          ))}
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Warranty Badge */}
            <motion.div variants={fadeUpVariant} className="flex items-center justify-center space-x-2 pt-4">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span className="text-xs text-gray-500 font-sans font-medium">Authentic Si-Mirage Eyewear &middot; 2-Year Official Warranty</span>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-10"
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-4xl aspect-square sm:aspect-video relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center p-8"
            >
              <img
                src={product.images[activeImageIdx] || product.image}
                alt={product.name}
                className="max-w-full max-h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};