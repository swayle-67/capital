import React from "react";
import { ELITE_PARTNERS } from "../data";
import { Compass, Sparkles, Star, Wrench } from "lucide-react";
import { motion } from "motion/react";

export default function AboutView() {
  return (
    <div className="space-y-24 pb-24 text-left bg-charcoal-950 text-white min-h-screen">
      {/* 1. About Story & Editorial Header */}
      <section className="relative py-20 bg-charcoal-950 border-b border-charcoal-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-gold-400 font-bold block">
                01 / OUR STORY
              </span>
              <h2 className="font-serif text-[42px] sm:text-[54px] font-black tracking-tighter text-white uppercase leading-none">
                Crafted for Quality, <br />
                <span className="text-gold-400">Tuned for Professional Artists</span>
              </h2>
              
              <div className="space-y-4 text-[15px] leading-relaxed text-charcoal-200">
                <p>
                  Capital Music was founded in 1994 by experienced musicians and instrument restorers who shared a simple priority: that high-end acoustic and electric instruments deserve individual attention rather than generic mass assembly. What started as a tiny workbench shop has grown into a respected destination for beautiful acoustic guitars, custom keys, bow strings, and pro-audio gear.
                </p>
                <p>
                  We source only exceptional grand pianos, artisan guitars, and fine orchestral string replicas. Every single piece is thoroughly inspected, properly setup, and play-tested by our resident specialists before being cataloged or shipped to our customers.
                </p>
              </div>

              {/* Stat badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-charcoal-800 font-mono text-center">
                <div className="space-y-1">
                  <p className="text-2xl font-black text-white">1994</p>
                  <p className="text-[8px] uppercase tracking-[0.2em] text-gold-400 font-bold">FOUNDING YEAR</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-black text-white">100%</p>
                  <p className="text-[8px] uppercase tracking-[0.2em] text-gold-400 font-bold">PLAY READY</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-black text-white">3000+</p>
                  <p className="text-[8px] uppercase tracking-[0.2em] text-gold-400 font-bold">COMPLETED SETUPS</p>
                </div>
              </div>
            </div>

            {/* Vintage Illustration overlay */}
            <div className="lg:col-span-5 h-[400px] rounded-3xl overflow-hidden border border-charcoal-800 relative bg-charcoal-900 shadow-lg animate-none">
              <img
                src="https://images.unsplash.com/photo-1508885368104-a4871600f1e0?auto=format&fit=crop&w=800&q=80"
                alt="Woodworking craftsmanship details"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover duration-700 hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
            </div>

          </div>
        </div>
      </section>

      {/* 3. Elite Partners Grids */}
      <section className="bg-charcoal-900 border-y border-charcoal-800 py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-gold-400 font-bold block">
              03 / AUTHORIZED DISTRIBUTOR
            </span>
            <h3 className="font-serif text-4xl font-extrabold uppercase tracking-tighter text-white">
              Authorized Brands & Partners
            </h3>
            <p className="text-sm text-charcoal-350 max-w-sm mx-auto">
              We work directly with major mastercraft workshops and boutique manufacturers to offer fully warranted instruments.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            {ELITE_PARTNERS.map((brand, bIdx) => (
              <div
                key={brand}
                className="flex items-center justify-center p-6 border border-charcoal-800 bg-charcoal-950 font-mono text-gold-400 text-[11px] uppercase tracking-widest text-center hover:border-gold-400/30 hover:text-white transition-all duration-300 rounded-2xl font-extrabold"
              >
                {brand.toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Professional commitment credentials */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12 bg-charcoal-950">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-gold-400 font-bold block">
              04 / QUALITY POLICIES
            </span>
            <h3 className="font-serif text-4xl font-extrabold uppercase tracking-tighter text-white">
              Our Woodcare & Quality Guarantees
            </h3>
            <p className="text-sm text-charcoal-200 leading-relaxed">
              Musical instruments are exquisite, natural organic creations. To make sure your instruments sound and play flawlessly for decades, we enforce strict moisture control and comprehensive setup testing in our showrooms.
            </p>

            <div className="space-y-5">
              <div className="flex items-start space-x-3.5">
                <div className="h-6 w-6 mt-0.5 rounded-lg bg-gold-400 flex items-center justify-center border border-gold-400 text-charcoal-950 font-mono font-black text-[10px]">
                  <span>1</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-base font-bold uppercase text-white">Premium Sustain Tonewoods</h4>
                  <p className="text-xs text-charcoal-350 leading-relaxed">
                    We select high-grade, seasoned soundboards and aged spruce cores, ensuring excellent sustain, structural integrity, and resistance to unexpected humidity shifts.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="h-6 w-6 mt-0.5 rounded-lg bg-gold-400 flex items-center justify-center border border-gold-400 text-charcoal-950 font-mono font-black text-[10px]">
                  <span>2</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-base font-bold uppercase text-white">Professional Setup & Test Play</h4>
                  <p className="text-xs text-charcoal-350 leading-relaxed">
                    Each instrument's fretboard level, nut height, truss rod, bridge angle, and structural components are manually examined and adjusted to match the highest playability standards.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Large illustration card */}
          <div className="h-[320px] rounded-3xl overflow-hidden border border-charcoal-800 relative bg-charcoal-900 flex items-stretch">
            <img
              src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80"
              alt="Guitar craftsmanship closeup"
              referrerPolicy="no-referrer"
              className="w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-charcoal-900 border border-charcoal-800 rounded-2xl text-left">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold-400 mb-1 font-bold">100% QUALITY PROMISE</p>
              <p className="text-xs text-charcoal-200 leading-relaxed italic">
                "Every single instrument undergoes careful manual tuning and multi-point play checks here in our store before being boxed."
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
