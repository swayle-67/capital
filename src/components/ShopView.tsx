import React, { useState, useMemo } from "react";
import { Instrument } from "../types";
import { INSTRUMENTS } from "../data";
import { Search, SlidersHorizontal, Star, Sparkles, X, ChevronRight, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ShopViewProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  onOpenDetails: (instrument: Instrument) => void;
}

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

export default function ShopView({
  selectedCategory,
  setSelectedCategory,
  onOpenDetails,
}: ShopViewProps) {
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  // Sort state
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  // Price threshold
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  // Status check filters
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  // Toggle filters overlay on mobile
  const [showFilters, setShowFilters] = useState(false);

  // Constants
  const categories = ["All", "Guitars", "Keys & Pianos", "Bowed Strings", "Woodwinds & Brass", "Synthesizers & Keys", "Drums & Percussion"];
  const statuses = ["In Stock", "Boutique Custom", "Custom Commission"];

  // Toggle status filters
  const handleStatusToggle = (status: string) => {
    if (selectedStatuses.includes(status)) {
      setSelectedStatuses(selectedStatuses.filter((s) => s !== status));
    } else {
      setSelectedStatuses([...selectedStatuses, status]);
    }
  };

  // Perform full search/filter filtering pipeline
  const filteredInstruments = useMemo(() => {
    return INSTRUMENTS.filter((inst) => {
      // 1. Search Query
      const matchesSearch =
        inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inst.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inst.category.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Category
      const matchesCategory =
        selectedCategory === "All" || inst.category === selectedCategory;

      // 3. Max Price
      const matchesPrice = inst.price <= maxPrice;

      // 4. Status Checkbox
      const matchesStatus =
        selectedStatuses.length === 0 || selectedStatuses.includes(inst.status);

      return matchesSearch && matchesCategory && matchesPrice && matchesStatus;
    }).sort((a, b) => {
      // 5. Sorting Options
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.year - a.year;
        default:
          return 0; // featured (original order)
      }
    });
  }, [searchQuery, selectedCategory, maxPrice, selectedStatuses, sortBy]);

  // Reset filters
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setMaxPrice(6000);
    setSelectedStatuses([]);
    setSortBy("featured");
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-white/10 text-white border-white/20";
      case "Boutique Custom":
        return "bg-white text-black border-white font-extrabold";
      case "Custom Commission":
        return "bg-black text-white/70 border-white/10";
      default:
        return "bg-black text-white/55 border-white/5";
    }
  };

  // Pre-calculate counts of items per category for label indicator badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: INSTRUMENTS.length };
    INSTRUMENTS.forEach((inst) => {
      counts[inst.category] = (counts[inst.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 bg-charcoal-950 text-white">
      {/* Page Header */}
      <div className="border-b border-charcoal-800 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
        <div className="space-y-3">
          <p className="font-mono text-[9px] tracking-[0.4em] uppercase text-gold-400 font-bold">
            01 / MUSIC & GEAR SHOP
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white leading-none">
            The Instrument Catalog
          </h2>
          <p className="text-sm text-charcoal-300 max-w-xl leading-relaxed">
            Browse our premium collection of guitars, keys, bows, and brass gear. All instruments are fully inspected, professionally set up, and ready to play.
          </p>
        </div>

        {/* Counter */}
        <div className="font-mono text-xs text-charcoal-400 shrink-0">
          SHOWING <span className="text-gold-400 font-bold">{filteredInstruments.length}</span> OF{" "}
          <span className="text-white font-bold">{INSTRUMENTS.length}</span> PRODUCTS
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        
        {/* FILTERS PANEL - DESKTOP */}
        <aside className="hidden lg:block space-y-8 text-left">
          
          {/* Active Search */}
          <div className="space-y-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold text-gold-400">
              SEARCH DIRECTORY
            </h3>
            <div className="relative flex rounded-2xl overflow-hidden bg-charcoal-900 border border-charcoal-800 focus-within:border-gold-500 transition-colors">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-charcoal-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ex. Stradivarius, Grand..."
                className="w-full bg-transparent pl-10 pr-4 py-3 font-serif text-xs text-white placeholder-charcoal-500 outline-none"
              />
            </div>
          </div>

          {/* Categories select checklist */}
          <div className="space-y-3.5">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold text-gold-400">
              INSTRUMENT CATEGORIES
            </h3>
            <div className="flex flex-col space-y-2 font-mono text-[11px] uppercase tracking-wider">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center justify-between py-2 px-3 rounded-xl transition-all cursor-pointer text-left ${
                      isActive
                        ? "text-charcoal-950 bg-gold-400 font-bold"
                        : "text-charcoal-300 hover:text-white hover:bg-charcoal-900"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className={isActive ? "text-charcoal-950" : "text-gold-400/60"}>
                      ({categoryCounts[cat] || 0})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold text-gold-400">
                PRICE CEILING
              </h3>
              <span className="font-mono text-[10px] text-white font-semibold">
                Up to R{maxPrice.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="6000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-gold-400 bg-charcoal-900 h-1.5 rounded-full outline-none cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[9px] text-charcoal-400">
              <span>R500</span>
              <span>R6,000</span>
            </div>
          </div>

          {/* Availability Checkboxes */}
          <div className="space-y-3.5">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold text-gold-400">
              COMMISSION STATUS
            </h3>
            <div className="space-y-3">
              {statuses.map((status) => {
                const isChecked = selectedStatuses.includes(status);
                return (
                   <label
                     key={status}
                     className="flex items-center space-x-3 text-xs text-charcoal-200 hover:text-gold-400 cursor-pointer select-none font-sans uppercase font-semibold tracking-wider text-[11px]"
                   >
                     <input
                       type="checkbox"
                       checked={isChecked}
                       onChange={() => handleStatusToggle(status)}
                       className="rounded border-charcoal-700 bg-charcoal-900 text-gold-400 accent-gold-400 h-4 w-4 focus:ring-0 cursor-pointer"
                     />
                     <span>{status}</span>
                   </label>
                );
              })}
            </div>
          </div>

          {/* Reset button */}
          <button
            onClick={handleResetFilters}
            className="w-full text-center border border-gold-400/20 hover:border-gold-400 text-gold-400/60 hover:text-gold-400 py-3 rounded-full font-mono text-[10px] tracking-widest uppercase transition-all cursor-pointer bg-charcoal-900"
          >
            Clear All Filters
          </button>
        </aside>

        {/* CATALOG RESULTS GRID */}
        <section className="lg:col-span-3 space-y-6">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-charcoal-900 p-4 border border-charcoal-800 rounded-2xl">
            {/* Mobile filters button */}
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden w-full sm:w-auto flex items-center justify-center space-x-2 border border-charcoal-800 bg-charcoal-900 py-2.5 px-4 rounded-xl text-xs text-white hover:text-gold-400 transition-all cursor-pointer"
            >
              <Sliders className="h-4 w-4 text-gold-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal-200">Show Filter Criteria</span>
            </button>

            {/* Sort controller */}
            <div className="flex items-center space-x-3 justify-end w-full">
              <label htmlFor="sorting-select" className="font-mono text-[10px] uppercase tracking-widest text-gold-400 whitespace-nowrap font-bold">
                SORT BY INDEX:
              </label>
              <select
                id="sorting-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-charcoal-950 border border-charcoal-800 rounded-xl px-3.5 py-2 font-mono uppercase tracking-wider text-xs text-white placeholder-charcoal-500 outline-none cursor-pointer focus:border-gold-500"
              >
                <option value="featured">Featured Archive</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Critic Rating</option>
                <option value="newest">Production Year</option>
              </select>
            </div>
          </div>

          {/* Empty state alert */}
          <AnimatePresence mode="popLayout">
            {filteredInstruments.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="border border-charcoal-800 bg-charcoal-900 p-16 text-center space-y-4 rounded-3xl"
              >
                <p className="font-serif text-lg text-white font-bold">No matching creations found</p>
                <p className="text-xs text-charcoal-300 max-w-sm mx-auto leading-relaxed">
                  Adjust your search keyword or broaden your custom price ceiling parameters to locate climate-stabilized instruments.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="font-mono border border-gold-400 bg-gold-400 hover:bg-transparent text-charcoal-950 hover:text-white font-black px-6 py-2.5 mt-4 text-[10px] tracking-wider uppercase rounded-full transition-all cursor-pointer"
                >
                  Restoration Standards Check
                </button>
              </motion.div>
            ) : (
              /* GRID LISTING */
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
              >
                {filteredInstruments.map((inst) => (
                  <motion.div
                    layout
                    key={inst.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group flex flex-col justify-between border border-charcoal-800 bg-charcoal-900 rounded-3xl overflow-hidden hover:border-gold-500/30 transition-all duration-300"
                  >
                    {/* Visual */}
                    <div className="relative h-48 overflow-hidden bg-charcoal-900">
                      <img
                        src={inst.image}
                        alt={inst.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102 brightness-95 group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 to-transparent" />
                      
                      {/* Premier watermark badge */}
                      {inst.isElite && (
                        <span className="absolute top-3 left-3 bg-gold-400 text-charcoal-950 font-mono text-[8.5px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase">
                          PREMIER
                        </span>
                      )}
                    </div>

                    {/* Content Detail block */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-gold-400 font-bold">
                            {inst.category}
                          </span>
                          <span className={`text-[8px] uppercase tracking-widest font-mono border px-2 py-0.5 rounded-full ${getStatusClass(inst.status)}`}>
                            {inst.status}
                          </span>
                        </div>

                        <h4 className="font-serif text-base font-bold uppercase text-white line-clamp-1 group-hover:text-gold-400 transition-colors duration-300">
                          {inst.name}
                        </h4>

                        <p className="text-xs text-charcoal-300 leading-relaxed line-clamp-2">
                          {inst.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-charcoal-800 flex items-center justify-between">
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
              </motion.div>
            )}
          </AnimatePresence>
        </section>

      </div>

      {/* MOBILE FILTERS SIDE SHEET */}
      <AnimatePresence>
        {showFilters && (
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
            {/* Backdrop click closer */}
            <div className="absolute inset-0 bg-black/80" onClick={() => setShowFilters(false)} />
            
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="relative w-full max-w-sm bg-charcoal-900 p-6 border-l border-charcoal-800 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-8 text-left">
                <div className="flex items-center justify-between pb-4 border-b border-charcoal-800">
                  <h3 className="font-serif text-lg font-bold text-white uppercase tracking-tight">Filter Collection</h3>
                  <button onClick={() => setShowFilters(false)} className="text-charcoal-400 hover:text-white transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Active Search */}
                <div className="space-y-2">
                  <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold-400 font-bold">KEYWORDS</h4>
                  <div className="relative flex rounded-2xl overflow-hidden bg-charcoal-950 border border-charcoal-800">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-charcoal-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Keyword..."
                      className="w-full bg-transparent pl-9 pr-4 py-2 font-serif text-xs text-white placeholder-charcoal-500 outline-none"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="space-y-2">
                  <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold-400 font-bold">CATEGORIES</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => {
                      const isActive = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`py-1.5 px-3 rounded-full text-xs font-mono transition-all duration-300 ${
                            isActive
                              ? "bg-gold-400 text-charcoal-950 font-bold"
                              : "bg-transparent text-charcoal-300 border border-charcoal-855 hover:border-gold-400/50"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price ceiling */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold-400 font-bold">PRICE CEILING</h4>
                    <span className="font-mono text-[9px] text-white font-bold">R{maxPrice.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="6000"
                    step="100"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-gold-400 bg-charcoal-955 h-1 cursor-pointer"
                  />
                </div>

                {/* Availability */}
                <div className="space-y-2.5">
                  <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold-400 font-bold">COMMISSION</h4>
                  <div className="space-y-2">
                    {statuses.map((status) => {
                      const isChecked = selectedStatuses.includes(status);
                      return (
                        <label key={status} className="flex items-center space-x-3 text-xs text-charcoal-200 font-mono uppercase tracking-wider cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleStatusToggle(status)}
                            className="rounded bg-charcoal-950 border-charcoal-800 text-gold-400 accent-gold-400 focus:ring-0 cursor-pointer"
                          />
                          <span>{status}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowFilters(false)}
                className="w-full bg-gold-400 text-charcoal-950 font-mono font-black py-3.5 text-xs rounded-full mt-8 cursor-pointer uppercase tracking-widest border border-gold-400 hover:bg-transparent hover:text-white transition-all duration-300"
              >
                Apply Criteria
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
