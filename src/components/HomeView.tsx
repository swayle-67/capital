import React from "react";
import { PageId, Instrument } from "../types";
import { INSTRUMENTS } from "../data";
import { ArrowRight, Compass, Shield, Wrench, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
  setSelectedCategory: (category: string) => void;
  onOpenDetails: (instrument: Instrument) => void;
}

export default function HomeView({
  setCurrentPage,
  setSelectedCategory,
  onOpenDetails,
}: HomeViewProps) {
  // Pull elite instruments
  const eliteInstruments = INSTRUMENTS.slice(0, 3);

  const getCategoryCount = (catId: string) => {
    const total = INSTRUMENTS.filter(inst => inst.category === catId).length;
    return `${total} Edition${total !== 1 ? "s" : ""}`;
  };

  const categories = [
    {
      id: "Guitars",
      name: "Masterwork Guitars",
      count: getCategoryCount("Guitars"),
      image: "https://images.unsplash.com/photo-1525201548942-d8c8bc0ddae7?auto=format&fit=crop&w=600&q=80",
      description: "Aqueous string voices crafted in cured timbers.",
      gridClass: "md:col-span-2",
    },
    {
      id: "Amps",
      name: "Guitar & Bass Amps",
      count: getCategoryCount("Amps"),
      image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde7?auto=format&fit=crop&w=600&q=80",
      description: "Timeless tube saturation and raw stage power.",
      gridClass: "md:col-span-1",
    },
    {
      id: "Drums & Percussion",
      name: "Drums & Percussion",
      count: getCategoryCount("Drums & Percussion"),
      image: "https://images.unsplash.com/photo-1543443374-b6fc11a57c63?auto=format&fit=crop&w=600&q=80",
      description: "Custom-hammered European cymbals and hand-tuned beechwood shells.",
      gridClass: "md:col-span-1",
    },
    {
      id: "Keys & Pianos",
      name: "Grand Pianos & Keys",
      count: getCategoryCount("Keys & Pianos"),
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=600&q=80",
      description: "Grand German acoustics with Bavarian soundboards.",
      gridClass: "md:col-span-1",
    },
    {
      id: "Synthesizers & Keys",
      name: "Synthesizers & Modular",
      count: getCategoryCount("Synthesizers & Keys"),
      image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=600&q=80",
      description: "Desktop analog synthesis and soundcraft modules.",
      gridClass: "md:col-span-1",
    },
    {
      id: "Bowed Strings",
      name: "Bowed Strings",
      count: getCategoryCount("Bowed Strings"),
      image: "https://images.unsplash.com/photo-1612222869049-d8ec122c06b2?auto=format&fit=crop&w=600&q=80",
      description: "Historical Cremona violin and cello replicas.",
      gridClass: "md:col-span-2",
    },
    {
      id: "Woodwinds & Brass",
      name: "Woodwinds & Brass",
      count: getCategoryCount("Woodwinds & Brass"),
      image: "https://images.unsplash.com/photo-1573006939324-641d31296356?auto=format&fit=crop&w=600&q=80",
      description: "Oboes and saxophones aged with hand-lacquered finish.",
      gridClass: "md:col-span-1",
    },
  ];

  const handleCategorySelection = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-24 pb-24 bg-charcoal-950 text-white">
      {/* 1. Hero Section - Styled following Bold Typography design */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-charcoal-950 px-6 lg:px-12 py-16">
        {/* Stark gradient overlay with high contrast background */}
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1920&q=80"
            alt="Piano Background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-60 contrast-110 scale-105"
          />
          <div className="absolute inset-0 bg-charcoal-950/90" />
        </div>

        {/* Giant Watermark Text from Bold Typography layout */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none overflow-hidden select-none">
          <div className="text-[500px] font-black leading-none rotate-90 origin-top-left translate-x-32 -translate-y-16">
            SOUND
          </div>
        </div>

        <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col lg:flex-row lg:items-start justify-between gap-12">
          {/* Asymmetric heavy heading */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col text-left"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-extrabold text-gold-400 mb-3 block">
              PREMIUM MUSIC & INSTRUMENTS
            </span>
            <h1 className="text-[64px] sm:text-[100px] lg:text-[130px] font-black leading-[0.78] tracking-tighter uppercase select-none font-serif text-white">
              Master<br/>Sound
            </h1>
          </motion.div>

          {/* Saturated informational block with line-divider & capsule buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex flex-col items-start gap-6 max-w-[380px] text-left pt-2 lg:pt-16"
          >
            <div className="w-24 h-1 bg-gold-400"></div>
            <p className="text-base sm:text-lg font-light leading-relaxed text-charcoal-200">
              Discover the world's most exceptional acoustic and electric instruments, handpicked and professionally set up for concert artists, multi-instrumentalists, and discerning creators.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setCurrentPage("shop");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-6 py-3 border border-gold-400 bg-gold-400 hover:bg-transparent hover:text-white text-charcoal-950 rounded-full text-[10px] uppercase tracking-widest font-black cursor-pointer transition-all duration-300 shadow-md shadow-gold-900/30"
              >
                Explore Series
              </button>
              <button
                onClick={() => {
                  setCurrentPage("about");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-6 py-3 border border-white/20 hover:border-gold-400 hover:text-gold-400 text-white rounded-full text-[10px] uppercase tracking-widest font-bold bg-transparent cursor-pointer transition-all duration-300"
              >
                Our Story
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Explore Categories (Bento Grid) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 space-y-8">
        <div className="text-center space-y-3">
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-white/45 font-bold">
            01 / DEPARTMENTS
          </p>
          <h3 className="font-serif text-4xl font-extrabold text-white tracking-tighter uppercase">
            Browse Our Collections
          </h3>
          <p className="max-w-md mx-auto text-sm text-white/50">
            Explore our professional-grade selection of guitars, pianos, orchestral strings, and percussion gear.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {categories.map((cat, idx) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              onClick={() => handleCategorySelection(cat.id)}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-black flex flex-col justify-end min-h-[290px] p-8 text-left cursor-pointer ${cat.gridClass} hover:border-white/30 transition-colors duration-300`}
            >
              {/* Image & Overlay */}
              <div className="absolute inset-0 z-0">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 contrast-110 brightness-65 group-hover:brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Text info */}
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.3em] font-bold text-white bg-black border border-white/20 px-2.5 py-1">
                    {cat.count}
                  </span>
                  <ArrowRight className="h-4 w-4 text-white/40 group-hover:text-white transform translate-x-0 group-hover:translate-x-1.5 transition-all duration-300" />
                </div>
                
                <h4 className="font-serif text-xl font-bold uppercase text-white group-hover:translate-x-1 transition-transform duration-300">
                  {cat.name}
                </h4>
                
                <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3. Elite Instruments Exhibition */}
      <section className="bg-charcoal-900 border-y border-charcoal-800 px-6 lg:px-12 py-20">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 text-left">
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold-400 block font-bold">
                02 / FEATURED SHOWROOM
              </span>
              <h3 className="font-serif text-4xl font-extrabold text-white tracking-tighter uppercase">
                Premier Instrument Showroom
              </h3>
              <p className="text-sm text-charcoal-300 max-w-xl leading-relaxed">
                Discover exceptional craftwork models and custom builds hand-tuned and selected for professional performance, exceptional range, and outstanding durability.
              </p>
            </div>
            
            <button
              onClick={() => {
                setSelectedCategory("All");
                setCurrentPage("shop");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center space-x-2 text-gold-400 border-b border-gold-400 hover:text-white hover:border-white pb-1 font-mono text-[11px] uppercase tracking-widest cursor-pointer transition-colors self-start md:self-end"
            >
              <span>Browse Entire Store</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eliteInstruments.slice(0, 3).map((inst, idx) => (
              <motion.div
                key={inst.id}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group border border-charcoal-800 bg-charcoal-950 flex flex-col justify-between overflow-hidden rounded-3xl hover:border-gold-500/30 transition-all duration-300"
              >
                {/* Visual */}
                <div className="relative h-56 overflow-hidden bg-charcoal-950">
                  <img
                    src={inst.image}
                    alt={inst.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103 brightness-95 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 to-transparent" />
                  
                  {/* Premier Stamp */}
                  <span className="absolute top-4 left-4 flex items-center space-x-1.5 bg-gold-400 text-charcoal-950 font-mono text-[8.5px] font-black tracking-[0.25em] uppercase px-2.5 py-1 rounded-full">
                    <Sparkles className="h-2.5 w-2.5 fill-current text-charcoal-950 animate-pulse" />
                    <span>PREMIER QUALITY</span>
                  </span>
                </div>

                {/* Info block */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between text-left">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 font-bold">
                        {inst.category}
                      </span>
                      <div className="flex items-center space-x-1 text-gold-300 font-mono text-[10px]">
                        <Star className="h-2.5 w-2.5 fill-current text-gold-400" />
                        <span>{inst.rating}</span>
                      </div>
                    </div>

                    <h4 className="font-serif text-xl font-bold uppercase text-white line-clamp-1 group-hover:text-gold-400 transition-colors duration-300">
                      {inst.name}
                    </h4>

                    <p className="text-xs text-charcoal-300 leading-relaxed line-clamp-2">
                      {inst.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-charcoal-800 flex items-center justify-between">
                    <span className="font-mono text-sm font-black text-white">
                      R{inst.price.toLocaleString()}
                    </span>
                    
                    <button
                      onClick={() => onOpenDetails(inst)}
                      className="font-mono text-[10px] tracking-widest uppercase bg-gold-400 hover:bg-transparent text-charcoal-950 hover:text-white font-black py-2 px-5 rounded-full border border-gold-400 cursor-pointer transition-all duration-300"
                    >
                      VIEW DETAILS
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us (Our Hallmarks) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12 bg-charcoal-950 pb-12">
        <div className="text-center space-y-3">
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-gold-400 font-bold">
            03 / OUR GUARANTEES
          </p>
          <h3 className="font-serif text-4xl font-extrabold text-white tracking-tighter uppercase">
            Our Hallmarks of Quality
          </h3>
          <p className="text-sm text-charcoal-300 max-w-md mx-auto">
            Traditional attention to detail, expert setups, and fully insured premium shipping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Hallmark 1 */}
          <div className="border border-charcoal-800 bg-charcoal-900 p-8 rounded-3xl space-y-4 hover:border-gold-500/30 transition-colors duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-500/5 text-gold-400">
              <Wrench className="h-5 w-5" />
            </div>
            <h4 className="font-serif text-lg font-bold uppercase text-white">Professional Setup & Tuning</h4>
            <p className="text-xs text-charcoal-300 leading-relaxed font-sans">
              Every single instrument undergoes an expert multi-point inspection, neck adjustment, and professional tuning before being securely boxed for delivery.
            </p>
          </div>

          {/* Hallmark 2 */}
          <div className="border border-charcoal-800 bg-charcoal-900 p-8 rounded-3xl space-y-4 hover:border-gold-500/30 transition-colors duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-500/5 text-gold-400">
              <Compass className="h-5 w-5" />
            </div>
            <h4 className="font-serif text-lg font-bold uppercase text-white">Climate-Controlled Storage</h4>
            <p className="text-xs text-charcoal-300 leading-relaxed font-sans">
              All stringed and acoustic instruments are kept in clean, humidity-controlled showrooms to preserve the integrity of the natural wood and finish.
            </p>
          </div>

          {/* Hallmark 3 */}
          <div className="border border-charcoal-800 bg-charcoal-900 p-8 rounded-3xl space-y-4 hover:border-gold-500/30 transition-colors duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-500/5 text-gold-400">
              <Shield className="h-5 w-5" />
            </div>
            <h4 className="font-serif text-lg font-bold uppercase text-white">White-Glove Insured Delivery</h4>
            <p className="text-xs text-charcoal-300 leading-relaxed font-sans">
              We pack all items in heavy-duty flight cases or original packaging. Larger instruments are delivered and unboxed safely inside your home.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
