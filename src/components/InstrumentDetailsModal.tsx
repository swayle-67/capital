import React from "react";
import { Instrument } from "../types";
import { X, Star, ShieldCheck, Compass } from "lucide-react";
import { motion } from "motion/react";

interface InstrumentDetailsModalProps {
  instrument: Instrument;
  onClose: () => void;
}

export default function InstrumentDetailsModal({
  instrument,
  onClose,
}: InstrumentDetailsModalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-gold-400 text-charcoal-950 border-gold-400 font-extrabold";
      default:
        return "bg-charcoal-900 text-charcoal-350 border-charcoal-800";
    }
  };

  const getStatusDescription = (status: string) => {
    switch (status) {
      case "In Stock":
        return "Immediate premium courier dispatch. Serviced and polished.";
      case "Boutique Custom":
        return "A beautifully crafted item created by expert artisans, configured to your musical preference.";
      case "Custom Commission":
        return "Ready to order. Premium setup support included.";
      default:
        return "";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/80 backdrop-blur-sm">
      {/* Background overlay click trap */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      {/* Modal Card wrapper */}
      <motion.div
        initial={{ scale: 0.93, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.93, opacity: 0 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-charcoal-800 bg-charcoal-900 shadow-2xl text-left text-white"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal-950 border border-charcoal-800 text-charcoal-400 hover:text-white hover:border-white transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>
 
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image panel */}
          <div className="relative h-64 md:h-col min-h-[300px] bg-charcoal-950 flex items-stretch border-r border-charcoal-800">
            <img
              src={instrument.image}
              alt={instrument.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-charcoal-950" />
            
            {/* Year Tag */}
            <span className="absolute left-6 top-6 rounded-lg bg-charcoal-950 border border-charcoal-800 px-3 py-1 font-mono text-[9px] tracking-[0.25em] text-gold-400 font-extrabold uppercase">
              VINTAGE {instrument.year}
            </span>
          </div>

          {/* Details Content panel */}
          <div className="p-8 lg:p-12 flex flex-col justify-between bg-charcoal-950">
            <div className="space-y-6">
              {/* Category & Rating */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-charcoal-950 bg-gold-400 font-black px-2.5 py-1 rounded-full">
                  {instrument.category}
                </span>
                
                <div className="flex items-center space-x-1.5 text-gold-400">
                   <Star className="h-3.5 w-3.5 fill-current text-gold-400" />
                  <span className="font-mono text-xs font-extrabold text-white">{instrument.rating}</span>
                  <span className="font-mono text-[9px] text-charcoal-400 font-bold uppercase tracking-wider">({instrument.reviews} reviews)</span>
                </div>
              </div>

              {/* Title & Price */}
              <div>
                <h2 className="font-serif text-3xl font-black uppercase tracking-tight text-white leading-none">
                  {instrument.name}
                </h2>
                
                <p className="mt-3 font-mono text-xl font-black text-gold-400">
                  R{instrument.price.toLocaleString()}
                </p>
              </div>

              {/* Status Indicator */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${getStatusColor(instrument.status)}`}>
                    {instrument.status}
                  </span>
                </div>
                <p className="font-serif text-[13px] text-charcoal-350 italic">
                  {getStatusDescription(instrument.status)}
                </p>
              </div>

              {/* Lore / Description */}
              <p className="text-sm leading-relaxed text-charcoal-200">
                {instrument.description}
              </p>

              {/* Specs Table */}
              <div className="border-t border-charcoal-850 pt-5">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold-400 font-bold mb-3">
                  PRODUCT SPECIFICATIONS
                </h3>
                <div className="space-y-2.5">
                  {Object.entries(instrument.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-xs py-1.5 border-b border-charcoal-850">
                      <span className="text-charcoal-400 uppercase font-mono text-[10px] tracking-wider">{key}</span>
                      <span className="font-mono text-white text-right font-bold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quality Guarantee Note */}
              <div className="flex items-start space-x-3 bg-charcoal-900 p-4 rounded-2xl border border-charcoal-800 text-left">
                <ShieldCheck className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-serif text-[13px] font-bold uppercase text-white tracking-wide">Capital Music Store Guarantee</h4>
                  <p className="text-[11px] text-charcoal-350 leading-relaxed">
                    Includes a solid 1-year product coverage, live customer support, and initial setup adjustments tuned precisely for your touch and musical preference.
                  </p>
                </div>
              </div>
            </div>

            {/* Action panel */}
            <div className="mt-8 pt-6 border-t border-charcoal-800 flex flex-col sm:flex-row gap-4">
              <button
                onClick={onClose}
                className="flex-1 flex items-center justify-center space-x-2 bg-gold-400 hover:bg-transparent text-charcoal-950 hover:text-white font-mono font-black py-4 px-6 rounded-full border border-gold-400 cursor-pointer transition-all duration-300 uppercase tracking-widest text-xs"
              >
                <span>Close Details</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
