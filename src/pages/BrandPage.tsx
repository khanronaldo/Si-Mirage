import React, { useState, useMemo, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { BRANDS } from '../data/brands';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, RotateCcw, ArrowLeft, Search, Check, X, Shield, Sparkles, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_EDITORIALS } from '../data/brandEditorials';

// Signature cut-corner shape shared with every primary CTA on the site.
const HINGE_CLIP = "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))";

export const BrandPage: React.FC = () => {
  const { selectedBrandId, setActivePage, setSelectedBrandId, products } = useShop();

  // Find the selected brand, default to Cartier if none selected
  const brand = useMemo(() => {
    return BRANDS.find((b) => b.id === selectedBrandId) || BRANDS[0];
  }, [selectedBrandId]);

  // Local filters state
  const [localSearch, setLocalSearch] = useState('');
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Tracks whether the banner image has finished loading, so we can fade it in
  // smoothly instead of letting it pop in abruptly / show broken mid-load.
  const [imageLoaded, setImageLoaded] = useState(false);

  // Reset local filters on brand change
  useEffect(() => {
    setLocalSearch('');
    setSelectedGenders([]);
    setSelectedCategories([]);
    setMobileFiltersOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedBrandId]);

  // Reset the image-loaded flag whenever the brand changes so the fade-in
  // animation replays for the new banner instead of staying instantly visible.
  useEffect(() => {
    setImageLoaded(false);
  }, [selectedBrandId]);

  // Filter lists constants
  const categoriesList = ['Sunglasses', 'Eyeglasses', 'Blue-Light'];
  const gendersList = ['Unisex', 'Male', 'Female'];

  // Toggle handlers
  const handleToggleGender = (gender: string) => {
    setSelectedGenders((prev) =>
      prev.includes(gender) ? prev.filter((g) => g !== gender) : [...prev, gender]
    );
  };

  const handleToggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleResetFilters = () => {
    setLocalSearch('');
    setSelectedGenders([]);
    setSelectedCategories([]);
  };

  // Get matching products for this brand
  const brandProducts = useMemo(() => {
    const list = products.length > 0 ? products : PRODUCTS;
    let result = list.filter((p) => p.brandId && p.brandId.toLowerCase() === brand.id.toLowerCase());

    // Apply local search
    if (localSearch.trim() !== '') {
      const query = localSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.frameShape.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Apply gender filters
    if (selectedGenders.length > 0) {
      result = result.filter((p) => p.gender && selectedGenders.includes(p.gender));
    }

    // Apply category filters
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    return result;
  }, [brand.id, localSearch, selectedGenders, selectedCategories, products]);

  // Map to the exact .jpeg names from the public folder
  const bannerImage = useMemo(() => {
    const sanitizedId = brand.id.toLowerCase().replace(/[^a-z0-9]/g, '');
    const imageMap: Record<string, string> = {
      'carrera': 'carera', 
      'randolph': 'randolphengineering', 
      'hermes': 'hermesstyle',
      'raybanpolar': 'raybanp',
      'raybanpolarized': 'raybanp',
      'jeanpaul': 'jeanpaulgaultier',
      'jpg': 'jeanpaulgaultier'
    };
    const exactName = imageMap[sanitizedId] || sanitizedId;
    return `/${exactName}.jpeg`; 
  }, [brand.id]);

  // Per-brand focal point so each banner's important detail (logo, face, product)
  // stays visible instead of getting cropped out by object-cover.
  // Default is dead-center — add an override here any time you spot a specific
  // brand's banner cropping awkwardly.
  const OBJECT_POSITION_MAP: Record<string, string> = {
    carrera: 'center 30%',
    randolph: 'center 40%',
    hermes: 'center center',
  };
  const objectPosition = useMemo(() => {
    const sanitizedId = brand.id.toLowerCase().replace(/[^a-z0-9]/g, '');
    return OBJECT_POSITION_MAP[sanitizedId] || 'center center';
  }, [brand.id]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      // YAHAN PADDING BARHA DI HAI TAAKE HEADER MEIN NA GHUSE (pt-32 lg:pt-36)
      className="bg-white min-h-screen pt-32 lg:pt-36 pb-16 selection:bg-[#FF2800] selection:text-white"
    >
      
      {/* 
        ========================================================
        FULL-SCREEN HERO BANNER 
        Header reserves 8rem (lg: 9rem) via the wrapper's pt-32/pt-36, so
        this is sized to exactly fill the REST of the viewport — header +
        banner together equal one full screen, never more. That keeps the
        brand name fully visible without spilling past the fold.
        ========================================================
      */}
      <div className="relative w-full h-[calc(100svh-10rem)] lg:h-[calc(100svh-11rem)] min-h-[420px] overflow-hidden bg-neutral-100 group">
        
        {/* Navigation Floating Button */}
        <div className="absolute top-5 left-4 sm:top-6 sm:left-6 md:top-10 md:left-10 z-30">
          <button
            onClick={() => {
              setActivePage('shop');
              setSelectedBrandId(null);
            }}
            className="group/btn inline-flex items-center space-x-2 text-white hover:text-white transition-colors duration-300 text-[9px] sm:text-[10px] tracking-[0.2em] font-sans font-extrabold uppercase bg-black/50 hover:bg-black/80 backdrop-blur-md px-4 py-2 sm:px-5 sm:py-2.5 rounded-sm shadow-md border border-white/20 cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover/btn:-translate-x-1 transition-transform" />
            <span>DIRECTORY</span>
          </button>
        </div>

        {/* Scroll-down cue — signals there's more (the story) below the fold */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hidden sm:flex absolute bottom-8 right-6 md:right-10 z-30 flex-col items-center space-y-2 text-white/70"
        >
          <span className="text-[9px] tracking-[0.3em] font-sans font-semibold uppercase [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="w-px h-10 bg-white/40 animate-pulse" />
        </motion.div>

        {/* Skeleton shown until the real image finishes loading — avoids any flash of broken/half-loaded image */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-200 transition-opacity duration-700 ${
            imageLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* 
          Main Image:
          - w-full h-full: Fills the entire box
          - object-cover: Ensures edge-to-edge touching, no stretching
          - objectPosition: Per-brand focal point so logos/important detail stay visible
          - key={bannerImage}: forces remount on brand change so fade-in replays cleanly
        */}
        <img
          key={bannerImage}
          src={bannerImage}
          alt={`${brand.name} Collection Banner`}
          onLoad={() => setImageLoaded(true)}
          style={{ objectPosition }}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.src.includes('/generic.jpeg')) {
              target.src = '/generic.jpeg'; 
            }
          }}
        />

        {/* Optional Subtle Overlay to make it feel premium without hiding the image */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />

        {/* Bottom scrim so the overlaid brand name always stays legible over any image */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Brand name overlaid directly on the banner */}
        <motion.div
          key={brand.id}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 md:px-12 lg:px-16 pb-8 sm:pb-10 md:pb-12"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center flex-wrap gap-2 sm:gap-3 mb-2 sm:mb-3">
              <span className="text-white text-[8px] sm:text-[9px] tracking-[0.3em] font-sans font-bold uppercase bg-[#FF2800] px-2.5 py-1 sm:px-3">
                ATELIER
              </span>
              <span className="text-white/85 text-[8px] sm:text-[9px] tracking-[0.3em] font-sans font-bold uppercase border border-white/30 px-2.5 py-1 sm:px-3">
                EST. {brand.est}
              </span>
            </div>
            <h1 className="font-classic text-[9vw] leading-[0.95] sm:text-4xl sm:leading-[0.9] md:text-5xl lg:text-6xl tracking-wide sm:tracking-widest text-white uppercase font-bold drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] break-words">
              {brand.name}
            </h1>
            <p className="text-white/75 text-[9px] sm:text-[11px] tracking-[0.25em] sm:tracking-[0.3em] font-sans uppercase mt-2 sm:mt-3">
              DESIGNED IN {brand.origin}
            </p>
          </div>
        </motion.div>
      </div>
      {/* ======================================================== */}

      {/* 
        Our Story Section
        Brand name / EST / origin already live on the banner above, so this
        section intentionally does NOT repeat them — it exists purely to let
        the brand's story breathe as its own editorial moment.
      */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
        <div className="pb-16 border-b border-neutral-100">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-[9px] sm:text-[10px] tracking-[0.35em] font-sans font-extrabold text-[#FF2800] uppercase mb-6 block">
              OUR STORY
            </span>
            <p className="font-classic text-neutral-700 text-lg sm:text-xl lg:text-2xl leading-relaxed tracking-wide italic">
              "{brand.story}"
            </p>
            <div className="w-12 h-[2px] bg-black mx-auto mt-8" />
          </div>
        </div>

        {/* Localized Filter Toolbar & Catalog Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* LOCAL FILTER SIDEBAR */}
          <aside className="hidden lg:block space-y-10 sticky top-32 self-start">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
              <h3 className="font-sans text-xs tracking-[0.25em] font-extrabold text-black uppercase">
                FILTER BESPOKE
              </h3>
              {(localSearch || selectedGenders.length > 0 || selectedCategories.length > 0) && (
                <button
                  onClick={handleResetFilters}
                  className="group flex items-center space-x-1.5 text-[9px] font-sans tracking-widest font-bold text-neutral-400 hover:text-[#FF2800] uppercase transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3 group-hover:-rotate-180 transition-transform duration-500" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Filter: Search within brand */}
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-[0.2em] font-sans text-neutral-400 uppercase font-extrabold">
                SEARCH DESIGN
              </h4>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="e.g. Round, Acetate..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="w-full bg-neutral-50/50 border border-neutral-200 hover:border-neutral-300 focus:border-black text-xs px-4 py-3 outline-none font-sans tracking-wide transition-all rounded-sm placeholder:text-neutral-300"
                />
                <Search className="absolute right-3 top-3.5 w-4 h-4 text-neutral-400 group-hover:text-black transition-colors pointer-events-none" />
              </div>
            </div>

            {/* Filter: Gender */}
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-[0.2em] font-sans text-neutral-400 uppercase font-extrabold">
                GENDER SUITE
              </h4>
              <div className="flex flex-col space-y-3">
                {gendersList.map((gender) => {
                  const isChecked = selectedGenders.includes(gender);
                  return (
                    <div
                      key={gender}
                      className="flex items-center space-x-3 group cursor-pointer"
                      onClick={() => handleToggleGender(gender)}
                    >
                      <div
                        className={`w-4 h-4 border flex items-center justify-center transition-all duration-300 ${
                          isChecked
                            ? 'border-black bg-black text-white'
                            : 'border-neutral-300 group-hover:border-black bg-transparent'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3px]" />}
                      </div>
                      <span className={`text-[11px] uppercase tracking-wider transition-colors duration-300 ${isChecked ? 'text-black font-extrabold' : 'text-neutral-500 group-hover:text-black font-semibold'}`}>
                        {gender}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Filter: Category */}
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-[0.2em] font-sans text-neutral-400 uppercase font-extrabold">
                CATEGORY SUITE
              </h4>
              <div className="flex flex-col space-y-3">
                {categoriesList.map((cat) => {
                  const isChecked = selectedCategories.includes(cat);
                  return (
                    <div
                      key={cat}
                      className="flex items-center space-x-3 group cursor-pointer"
                      onClick={() => handleToggleCategory(cat)}
                    >
                      <div
                        className={`w-4 h-4 border flex items-center justify-center transition-all duration-300 ${
                          isChecked
                            ? 'border-black bg-black text-white'
                            : 'border-neutral-300 group-hover:border-black bg-transparent'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3px]" />}
                      </div>
                      <span className={`text-[11px] uppercase tracking-wider transition-colors duration-300 ${isChecked ? 'text-black font-extrabold' : 'text-neutral-500 group-hover:text-black font-semibold'}`}>
                        {cat}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* BRAND PRODUCTS GRID */}
          <main className="lg:col-span-3">
            <div className="flex items-center justify-between bg-neutral-50/80 border border-neutral-200/60 p-4 mb-8 text-xs text-neutral-500 font-sans backdrop-blur-sm">
              <div className="flex items-center justify-between w-full">
                <span className="tracking-wide">
                  Displaying <strong className="text-black font-extrabold">{brandProducts.length}</strong> distinctive pieces
                </span>
                
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center space-x-2 text-black hover:text-[#FF2800] font-extrabold uppercase tracking-widest text-[10px] cursor-pointer bg-white px-4 py-2 border border-neutral-200"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filters</span>
                </button>

                <span style={{ clipPath: HINGE_CLIP }} className="hidden sm:inline-block text-[9px] tracking-[0.2em] text-white font-extrabold uppercase bg-black px-4 py-1.5">
                  THE {brand.name.toUpperCase()} EDIT
                </span>
              </div>
            </div>

            {brandProducts.length > 0 ? (
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
              >
                {brandProducts.map((product) => (
                  <motion.div key={product.id} variants={itemVariants}>
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-24 border border-dashed border-neutral-300 bg-neutral-50/50 flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-white border border-neutral-200 flex items-center justify-center rounded-full mb-6 shadow-sm">
                  <SlidersHorizontal className="w-6 h-6 text-neutral-400" />
                </div>
                <h4 className="font-sans text-xs tracking-widest font-extrabold text-black uppercase mb-2">
                  NO ATELIER MODELS MATCHED
                </h4>
                <p className="text-xs text-neutral-400 font-sans max-w-sm mx-auto mb-8 leading-relaxed">
                  We couldn't find any designs under your current parameters. Try loosening your active filters.
                </p>
                <button
                  onClick={handleResetFilters}
                  style={{ clipPath: HINGE_CLIP }}
                  className="group relative overflow-hidden bg-black text-white font-sans text-[10px] tracking-widest uppercase font-extrabold py-3.5 px-8 transition-all cursor-pointer"
                >
                  <span className="relative z-10">CLEAR ALL FILTERS</span>
                  <div className="absolute inset-0 bg-[#FF2800] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Brand Editorial & Curation Story Section */}
      {(() => {
        const editorial = BRAND_EDITORIALS[brand.id];
        if (!editorial) return null;
        return (
          <section className="mt-24 border-t border-neutral-100 bg-white py-24 px-4 sm:px-6 lg:px-8 selection:bg-[#FF2800] selection:text-white">
            <div className="max-w-7xl mx-auto">
              
              {/* Header Title */}
              <div className="text-center max-w-3xl mx-auto mb-20">
                <span className="text-[10px] tracking-[0.3em] font-sans font-extrabold text-[#FF2800] uppercase mb-4 block">
                  EXCLUSIVE DIRECTORY PROFILE
                </span>
                <h2 className="font-classic text-3xl sm:text-5xl tracking-widest text-black uppercase font-bold mb-6">
                  {editorial.title}
                </h2>
                <p className="text-xs tracking-[0.25em] text-neutral-400 font-sans font-extrabold uppercase">
                  {editorial.subtitle}
                </p>
                <div className="w-12 h-[2px] bg-black mx-auto mt-8" />
              </div>

              {/* Main Content Splits */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                {/* Left Block: The Statement */}
                <div className="space-y-6">
                  <div className="border-l-2 border-[#FF2800] pl-8 py-2">
                    <span className="text-[9px] tracking-widest font-sans font-extrabold text-neutral-400 uppercase block mb-2">
                      THE HOUSE SIGNATURE
                    </span>
                    <h3 className="font-classic text-xl sm:text-2xl tracking-wider text-black uppercase font-bold leading-snug">
                      {editorial.statementTitle}
                    </h3>
                  </div>
                  <p className="font-classic text-neutral-600 text-sm sm:text-base leading-relaxed tracking-wide italic">
                    "{editorial.statementText}"
                  </p>
                </div>

                {/* Right Block: Curation and Optional Innovation */}
                <div className="space-y-12">
                  <div className="space-y-5">
                    <h4 className="font-sans text-[11px] tracking-[0.2em] font-extrabold text-black uppercase flex items-center space-x-3">
                      <span className="w-4 h-[1px] bg-black block" />
                      <span>{editorial.curationTitle}</span>
                    </h4>
                    <p className="text-sm text-neutral-500 font-sans leading-relaxed tracking-wide">
                      {editorial.curationText}
                    </p>
                  </div>

                  {editorial.innovationTitle && editorial.innovationText && (
                    <div className="space-y-5 pt-8 border-t border-neutral-100">
                      <h4 className="font-sans text-[11px] tracking-[0.2em] font-extrabold text-[#FF2800] uppercase flex items-center space-x-3">
                        <span className="w-4 h-[1px] bg-[#FF2800] block" />
                        <span>{editorial.innovationTitle}</span>
                      </h4>
                      <p className="text-sm text-neutral-500 font-sans leading-relaxed tracking-wide">
                        {editorial.innovationText}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Bento Highlights of Curation */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
                {editorial.highlights.map((item, idx) => {
                  const icons = [Sparkles, Award, Shield];
                  const IconComponent = icons[idx] || Sparkles;
                  return (
                    <div key={idx} className="group relative bg-neutral-50/50 border border-neutral-200 p-10 flex flex-col justify-between overflow-hidden hover:shadow-xl transition-all duration-700 hover:-translate-y-1">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF2800] to-transparent opacity-0 group-hover:opacity-100 transform -translate-x-full group-hover:translate-x-0 transition-all duration-1000 ease-in-out" />
                      
                      <div>
                        <div className="relative w-12 h-12 flex items-center justify-center text-black group-hover:text-[#FF2800] mb-8 transition-colors duration-500">
                          <IconComponent className="w-6 h-6 relative z-10" strokeWidth={1.5} />
                        </div>
                        <h4 className="font-classic text-sm tracking-widest text-black uppercase font-bold mb-4">
                          {item.title}
                        </h4>
                        <p className="text-xs text-neutral-500 font-sans leading-relaxed tracking-wide">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-[9px] font-mono font-bold text-neutral-300 mt-8 block tracking-widest">
                        // CURATION_METRIC_0{idx + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* UPGRADED INSURED DELIVERY PANEL */}
              <div className="bg-[#050505] border border-neutral-800/60 text-white p-8 sm:p-14 md:p-20 relative overflow-hidden group rounded-sm shadow-2xl z-0">
                
                {/* Layered Cinematic Glows */}
                <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
                  <div className="absolute right-[-10%] top-[-20%] w-[450px] h-[450px] bg-[#FF2800]/30 rounded-full blur-[120px] mix-blend-screen transition-opacity duration-1000 group-hover:opacity-60 opacity-30" />
                  <div className="absolute right-[15%] bottom-[-30%] w-[400px] h-[400px] bg-orange-600/20 rounded-full blur-[100px] mix-blend-screen transition-opacity duration-1000 group-hover:opacity-70 opacity-0" />
                </div>
                
                {/* Mega 2-Tier Watermark */}
                <div 
                  className="absolute -right-8 sm:-right-4 top-1/2 -translate-y-1/2 flex flex-col items-end select-none pointer-events-none group-hover:scale-[1.02] transition-transform duration-[1.5s] ease-out opacity-20 group-hover:opacity-40 mix-blend-overlay z-0"
                  style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0) translateY(-50%)' }}
                >
                  <span className="text-[120px] sm:text-[180px] md:text-[230px] font-classic font-black text-transparent leading-none" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.4)' }}>
                    SECURE
                  </span>
                  <span className="text-[50px] sm:text-[80px] md:text-[110px] font-sans font-extrabold text-transparent leading-none -mt-6 sm:-mt-10 mr-2 sm:mr-6" style={{ WebkitTextStroke: '1px rgba(255,40,0,0.8)' }}>
                    LOGISTICS
                  </span>
                </div>

                {/* Corner Accents */}
                <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-white/20 pointer-events-none z-10" />
                <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-white/20 pointer-events-none z-10" />
                
                {/* Content */}
                <div className="relative z-20 max-w-2xl">
                  <div className="flex items-center space-x-3 mb-6">
                    <Shield className="w-4 h-4 text-[#FF2800]" />
                    <span className="text-[9px] tracking-[0.3em] font-sans font-extrabold text-[#FF2800] uppercase">
                      NATIONWIDE LOGISTICS
                    </span>
                  </div>
                  <h3 className="font-classic text-2xl sm:text-3xl md:text-4xl tracking-widest uppercase font-bold mb-6 drop-shadow-md">
                    {editorial.deliveryTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 font-sans leading-relaxed tracking-wide max-w-xl mb-10 drop-shadow-sm">
                    {editorial.deliveryText}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-8 text-[10px] tracking-widest font-sans font-extrabold text-neutral-500 uppercase">
                    <div className="flex flex-col space-y-1.5">
                      <span>Carrier</span>
                      <span className="text-white drop-shadow-sm">TCS Pakistan</span>
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <span>Protection</span>
                      <span className="text-white drop-shadow-sm">Fully Insured</span>
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <span>Presentation</span>
                      <span className="text-white drop-shadow-sm">Si Mirage Case</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>
        );
      })()}

      {/* MOBILE FILTER SIDEBAR OVERLAY */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
            
            {/* Backdrop closes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity cursor-pointer"
              onClick={() => setMobileFiltersOpen(false)}
            />

            <div className="absolute inset-y-0 left-0 max-w-full flex">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-[85vw] max-w-sm bg-white shadow-2xl flex flex-col justify-between h-full overflow-y-auto selection:bg-[#FF2800] selection:text-white"
              >
                <div className="p-6 space-y-10">
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                    <h2 className="font-sans text-xs tracking-[0.25em] font-extrabold text-black uppercase">
                      FILTERS
                    </h2>
                    <button
                      onClick={() => setMobileFiltersOpen(false)}
                      className="p-2 text-neutral-400 hover:text-white hover:bg-black rounded-full transition-all duration-300 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Filter: Search within brand */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] tracking-[0.2em] font-sans text-neutral-400 uppercase font-extrabold">
                      SEARCH DESIGN
                    </h4>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. Round, Acetate..."
                        value={localSearch}
                        onChange={(e) => setLocalSearch(e.target.value)}
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-black text-xs px-4 py-3.5 outline-none font-sans tracking-wide transition-all rounded-sm"
                      />
                      <Search className="absolute right-3 top-3.5 w-4 h-4 text-neutral-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Mobile Gender filter */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] tracking-[0.2em] font-sans text-neutral-400 uppercase font-extrabold">GENDER</h3>
                    <div className="flex flex-wrap gap-2">
                      {gendersList.map((gender) => {
                        const isChecked = selectedGenders.includes(gender);
                        return (
                          <button
                            key={gender}
                            onClick={() => handleToggleGender(gender)}
                            className={`text-[11px] px-5 py-2.5 border transition-all font-sans tracking-wide uppercase cursor-pointer ${
                              isChecked
                                ? 'bg-black text-white border-black font-extrabold'
                                : 'bg-white border-neutral-200 text-neutral-600 hover:border-black'
                            }`}
                          >
                            {gender}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mobile categories filter */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] tracking-[0.2em] font-sans text-neutral-400 uppercase font-extrabold">CATEGORY</h3>
                    <div className="flex flex-wrap gap-2">
                      {categoriesList.map((cat) => {
                        const isChecked = selectedCategories.includes(cat);
                        return (
                          <button
                            key={cat}
                            onClick={() => handleToggleCategory(cat)}
                            className={`text-[11px] px-5 py-2.5 border transition-all font-sans tracking-wide uppercase cursor-pointer ${
                              isChecked
                                ? 'bg-black text-white border-black font-extrabold'
                                : 'bg-white border-neutral-200 text-neutral-600 hover:border-black'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <button
                    onClick={() => {
                      handleResetFilters();
                      setMobileFiltersOpen(false);
                    }}
                    className="w-full bg-black hover:bg-[#FF2800] text-white text-[10px] font-sans tracking-[0.2em] uppercase font-extrabold py-4 transition-colors cursor-pointer"
                  >
                    APPLY / CLOSE
                  </button>
                  {(localSearch || selectedGenders.length > 0 || selectedCategories.length > 0) && (
                    <button
                      onClick={handleResetFilters}
                      className="w-full mt-3 bg-neutral-100 hover:bg-neutral-200 text-black text-[10px] font-sans tracking-[0.2em] uppercase font-extrabold py-4 transition-colors cursor-pointer"
                    >
                      RESET FILTERS
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};