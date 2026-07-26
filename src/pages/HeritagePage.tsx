import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Hammer, MapPin, Eye } from 'lucide-react';

export const HeritagePage: React.FC = () => {
  const manifestoPoints = [
    {
      icon: Eye,
      title: "STRUCTURAL LINEARITY",
      description: "We view eyewear through an architectural lens. Every silhouette is calculated with clean geometric lines to align naturally with your face, offering bold style with lightweight comfort."
    },
    {
      icon: Hammer,
      title: "MADE TO LAST",
      description: "Built to outlast passing trends. By embedding flexible beta-titanium wire skeletons inside high-density organic acetate, we construct eyewear that retains its tension and structural integrity over time."
    },
    {
      icon: Shield,
      title: "HANDCRAFTED ATELIER",
      description: "We reject mass production. Each piece is carved from custom bio-acetate blocks exclusively from Italy and hand-polished by master artisans, preserving rich depth, tone, and warm natural feel."
    }
  ];

  const stages = [
    {
      num: "01",
      title: "PREMIUM BIO-ACETATE",
      detail: "Sourced directly from Mazzucchelli in Italy. Derived from natural cotton pulp, our custom organic bio-acetate is hypoallergenic, sustainable, and carries a rich depth synthetic plastic cannot replicate."
    },
    {
      num: "02",
      title: "PRECISION BLUEPRINTING",
      detail: "Using custom structural blueprints, raw custom sheets are sliced into tablets. High-precision tools sculpt the bridge, lens grooves, and hinges with mechanical accuracy."
    },
    {
      num: "03",
      title: "WIRE-CORE EMBEDDING",
      detail: "A localized flexible beta-titanium core wire is shot through each temple to provide structural support while allowing custom tailored fitting for every client."
    },
    {
      num: "04",
      title: "72-HOUR SMOOTHING",
      detail: "Components spend three days tumbling in sealed beechwood barrels with volcanic pumice and carnauba wax, gently smoothing every edge to a seamless finish."
    },
    {
      num: "05",
      title: "ARTISAN BUFFERING",
      detail: "Master polishers buff each frame using soft muslin wheels and organic clay, bringing out the signature high-gloss, glass-like reflection of bio-acetate."
    }
  ];

  return (
    <div className="bg-[#FFFFFF] text-black min-h-screen pt-24 sm:pt-28 md:pt-36 pb-0 selection:bg-[#FF2800] selection:text-white overflow-x-hidden relative font-sans">
      
      {/* CSS Styling for Typography, Deep Ferrari Red Shimmer & Grids */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .font-classic {
            font-family: 'Playfair Display', serif !important;
            letter-spacing: 0.04em !important;
          }
          .font-clean {
            font-family: 'Montserrat', sans-serif !important;
          }
          .bg-light-brick {
            background-size: 40px 24px;
            background-image: 
              linear-gradient(to right, rgba(0, 0, 0, 0.035) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.035) 1px, transparent 1px);
          }
          .bg-dark-brick {
            background-size: 40px 24px;
            background-image: 
              linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          }
          .shimmer-text-light {
            background: linear-gradient(to right, #ffffff 20%, #666666 40%, #666666 60%, #ffffff 80%);
            background-size: 200% auto;
            color: transparent;
            -webkit-background-clip: text;
            background-clip: text;
            animation: shine 4s linear infinite;
          }
          
          /* 🚀 DEEP FERRARI RED SHIMMER EFFECT */
          .shimmer-ferrari-red {
            background: linear-gradient(90deg, #8B0000 0%, #FF2800 30%, #FFE6E6 50%, #FF2800 70%, #8B0000 100%);
            background-size: 200% auto;
            color: transparent;
            -webkit-background-clip: text;
            background-clip: text;
            animation: shine 3.5s linear infinite;
          }

          @keyframes shine {
            to { background-position: 200% center; }
          }
        `
      }} />

      {/* Global Background Grid Pattern */}
      <div className="fixed inset-0 bg-light-brick pointer-events-none z-0" />

      {/* Hero Banner Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-16 sm:mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto bg-white text-black p-10 sm:p-16 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-light-brick opacity-20 pointer-events-none" />

          {/* Header Badge */}
          <div className="relative z-10 inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-black text-white font-extrabold text-[10px] tracking-[0.3em] font-clean uppercase mb-8 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#FF2800] animate-pulse" />
            <span>THE ATELIER HERITAGE</span>
          </div>

          {/* Heading with Deep Ferrari Red Shimmer */}
          <h1 className="relative z-10 font-classic text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-black">
            CRAFTED FOR THE <br />
            <span className="italic font-light shimmer-ferrari-red">DISCERNING FEW</span>
          </h1>

          <div className="relative z-10 flex items-center justify-center gap-3 mb-8">
            <div className="w-16 h-[2px] bg-black/10" />
            <div className="w-2 h-2 rotate-45 bg-[#FF2800]" />
            <div className="w-16 h-[2px] bg-black/10" />
          </div>

          <p className="relative z-10 font-clean text-xs sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto font-medium">
            At Si-Mirage, we create timeless eyewear defined by architectural balance and enduring quality. Every frame is hand-sculpted from premium materials, built to complement your natural contours with effortless comfort.
          </p>
        </motion.div>
      </div>

      {/* Cinematic Quote Banner */}
      <section className="relative w-full aspect-[21/9] min-h-[300px] sm:min-h-[450px] mb-20 sm:mb-32 overflow-hidden border-y border-black/10 bg-[#0A0A0A] text-white flex items-center justify-center">
        <img 
          src="/heritageimage.jpg" 
          alt="Si-Mirage Heritage Craftsmanship" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-dark-brick opacity-30 pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl px-6 bg-black/40 p-8 rounded-3xl backdrop-blur-sm border border-white/10">
          <motion.p 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-classic italic text-xl sm:text-3xl md:text-4xl text-white leading-relaxed"
          >
            "Fashion fades, but structural clarity remains. We don't just design frames; <span className="text-[#FF2800] not-italic font-bold">we engineer style.</span>"
          </motion.p>
          
          <div className="mt-8 inline-flex items-center gap-3 bg-white text-black font-sans px-4 py-2 rounded-full shadow-md">
            <span className="w-2 h-2 rounded-full bg-[#FF2800]" />
            <span className="font-clean text-[9px] tracking-[0.25em] uppercase font-extrabold">&mdash; SI-MIRAGE ATELIER MANIFESTO</span>
          </div>
        </div>
      </section>

      {/* Core Philosophy Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-20 sm:mb-32">
        <div className="grid md:grid-cols-3 gap-8">
          {manifestoPoints.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#111] border border-white/5 p-8 rounded-3xl hover:border-[#FF2800]/50 transition-all duration-300 group flex flex-col justify-between shadow-2xl relative overflow-hidden group/philosophy"
            >
              <div className="absolute inset-0 bg-dark-brick opacity-20 pointer-events-none z-0" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover/philosophy:bg-[#FF2800] group-hover/philosophy:text-white group-hover/philosophy:border-[#FF2800] group-hover/philosophy:shadow-lg transition-all duration-300">
                  <item.icon className="w-6 h-6 text-white group-hover/philosophy:scale-110 transition-all duration-300" />
                </div>
                
                <h3 className="font-classic text-lg font-bold uppercase tracking-wider mb-4 text-white group-hover/philosophy:text-[#FF2800] transition-colors">
                  {item.title}
                </h3>
                
                <p className="font-clean text-xs sm:text-sm text-neutral-300 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              <div className="w-0 group-hover/philosophy:w-full h-[3px] bg-gradient-to-r from-white via-[#FF2800] to-transparent mt-8 transition-all duration-300 rounded-full z-10" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* TIMELINE SECTION (Scattered Ferrari Red Stars Background) */}
      <section className="bg-[#050505] py-20 sm:py-32 border-y border-white/5 relative overflow-hidden">
        
        {/* Scattered Ferrari Red Dots Galaxy Layer */}
        <div 
          className="absolute inset-0 pointer-events-none z-0 opacity-45"
          style={{
            backgroundImage: `
              radial-gradient(circle at 12% 18%, rgba(255, 40, 0, 0.8) 1.5px, transparent 1.5px),
              radial-gradient(circle at 82% 12%, rgba(255, 40, 0, 0.6) 1px, transparent 1px),
              radial-gradient(circle at 48% 32%, rgba(255, 40, 0, 0.85) 1.5px, transparent 1.5px),
              radial-gradient(circle at 22% 62%, rgba(255, 40, 0, 0.7) 1px, transparent 1px),
              radial-gradient(circle at 78% 68%, rgba(255, 40, 0, 0.9) 2px, transparent 2px),
              radial-gradient(circle at 38% 82%, rgba(255, 40, 0, 0.5) 1px, transparent 1px),
              radial-gradient(circle at 88% 88%, rgba(255, 40, 0, 0.75) 1.5px, transparent 1.5px),
              radial-gradient(circle at 8% 92%, rgba(255, 40, 0, 0.6) 1px, transparent 1px)
            `,
            backgroundSize: '320px 320px'
          }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-xl mx-auto mb-16 sm:mb-24">
            <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/5 text-white text-[10px] tracking-[0.3em] font-clean font-extrabold uppercase mb-3 inline-block shadow-sm">
              METICULOUS WORKFLOW
            </span>
            
            <h2 className="font-classic text-3xl sm:text-5xl uppercase font-bold text-white shimmer-text-light pb-2">
              THE 84-STAGE PROCESS
            </h2>
            
            <div className="w-16 h-[2px] bg-[#FF2800] mx-auto mt-4 mb-6" />
            <p className="font-clean text-xs sm:text-sm text-neutral-400 leading-relaxed font-medium">
              Every frame passes through eighty-four steps of meticulous shaping, polishing, and quality inspection by human hands.
            </p>
          </div>

          {/* Timeline Process Cards */}
          <div className="relative before:absolute before:inset-y-0 before:left-4 sm:before:left-1/2 before:w-[2px] before:bg-white/10 space-y-12">
            {stages.map((stage, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className={`relative flex flex-col sm:flex-row items-center ${isEven ? 'justify-start' : 'justify-end'}`}>
                  
                  {/* Glowing Red Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-[7px] w-4 h-4 bg-[#FF2800] rounded-full border-2 border-[#050505] shadow-[0_0_15px_rgba(255,40,0,0.6)] z-20" />

                  <div className={`w-full sm:w-[45%] pl-12 sm:pl-0 ${isEven ? 'sm:pr-12 text-left sm:text-right' : 'sm:pl-12 text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="bg-[#111] border border-white/5 p-6 sm:p-8 rounded-3xl shadow-lg hover:border-white/20 transition-all duration-300 relative overflow-hidden group/timeline"
                    >
                      <div className="absolute inset-0 bg-dark-brick opacity-15 pointer-events-none z-0" />

                      <span className="font-mono text-3xl sm:text-4xl font-extrabold text-white/10 group-hover/timeline:text-[#FF2800] transition-colors tracking-tighter block mb-2 z-10">
                        {stage.num}
                      </span>
                      <h4 className="font-classic text-base font-extrabold text-white uppercase tracking-wider mb-3 z-10">
                        {stage.title}
                      </h4>
                      <p className="font-clean text-xs sm:text-sm text-neutral-400 leading-relaxed font-medium z-10">
                        {stage.detail}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Physical Atelier Studio Section */}
      <section className="py-20 sm:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-white text-black rounded-[2.5rem] p-8 sm:p-12 md:p-16 grid lg:grid-cols-2 gap-12 items-center relative overflow-hidden shadow-2xl group/atelier">
          
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />

          <div className="relative z-10 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black text-white text-[10px] font-extrabold tracking-widest font-clean uppercase shadow-md">
              <MapPin className="w-3.5 h-3.5 text-[#FF2800]" />
              GULBERG III, LAHORE
            </span>
            
            <h3 className="font-classic text-3xl sm:text-4xl md:text-5xl uppercase font-bold text-black leading-tight">
              VISIT OUR <br />
              <span className="italic font-light text-[#FF2800]">ATELIER STUDIO</span>
            </h3>

            <p className="font-clean text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
              Located in Lahore, our flagship studio is designed for bespoke consultations and custom frame fittings. Experience our organic bio-acetate materials, explore our craft, and receive a personal tailored fit.
            </p>

            <div className="pt-4 grid sm:grid-cols-2 gap-4">
              <div className="border-l-2 border-[#FF2800] pl-4 bg-black/5 p-4 rounded-r-2xl border-y border-r border-black/5">
                <p className="font-clean text-[9px] tracking-wider text-gray-500 font-bold uppercase">LOCATION ADDRESS</p>
                <p className="font-classic text-xs font-bold text-black mt-1">Block K, Gulberg III, Lahore, Pakistan</p>
              </div>
              <div className="border-l-2 border-[#FF2800] pl-4 bg-black/5 p-4 rounded-r-2xl border-y border-r border-black/5">
                <p className="font-clean text-[9px] tracking-wider text-gray-500 font-bold uppercase">CONSULTATIONS</p>
                <p className="font-classic text-xs font-bold text-black mt-1">Monday &mdash; Saturday, by Appointment</p>
              </div>
            </div>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-black/10 shadow-2xl bg-black z-10 group/studioimage">
            <div className="absolute inset-0 bg-dark-brick opacity-15 pointer-events-none z-0" />

            <img 
              src="/simirageshop.jpg" 
              alt="Si-Mirage Physical Atelier Studio" 
              className="w-full h-full object-cover group-hover/studioimage:scale-105 transition-transform duration-700 relative z-10"
            />
            
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-black/10 px-3 py-1.5 rounded-md text-[9px] font-mono tracking-widest text-black uppercase font-bold shadow-lg z-10">
              FLAGSHIP WORKSHOP
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};