import React from "react";
import { PageId } from "../types";

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-black text-white/70 z-10">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 font-sans">
          
          {/* Column 01 */}
          <div className="flex flex-col gap-3 text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">
              01 / Curated Materials
            </span>
            <div className="h-[2px] w-full bg-white/10 overflow-hidden relative">
              <div className="absolute left-0 top-0 h-full w-2/3 bg-white"></div>
            </div>
            <p className="text-xs font-semibold leading-relaxed text-white/70">
              Selection of elite timber structures and acoustic masterpieces certified for orchestral concert soloists.
            </p>
          </div>

          {/* Column 02 */}
          <div className="flex flex-col gap-3 text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">
              02 / Sound Calibration Log
            </span>
            <div className="h-[2px] w-full bg-white/10 relative">
              <div className="absolute left-4 top-0 h-full w-12 bg-white/40"></div>
            </div>
            <p className="text-xs font-semibold leading-relaxed text-white/70">
              Each master cello, acoustic guitar, and grand piano is seasoned and adjusted inside climate chambers.
            </p>
          </div>

          {/* Column 03 */}
          <div className="flex flex-col gap-3 text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">
              03 / Creative Process
            </span>
            <div className="h-[2px] w-full bg-white/10 relative"></div>
            <p className="text-xs font-semibold leading-relaxed text-white/70">
              Re-defining structural acoustic timber integrity with traditional craftsmanship skills and structural physics modeling.
            </p>
          </div>

          {/* Column 04 */}
          <div className="flex flex-col justify-between items-start lg:items-end text-left lg:text-right gap-6">
            <div className="flex flex-wrap gap-4 text-[10px] uppercase tracking-widest font-bold">
              <button
                onClick={() => { setCurrentPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => { setCurrentPage("shop"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Collection
              </button>
              <button
                onClick={() => { setCurrentPage("about"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="hover:text-white transition-colors cursor-pointer"
              >
                About Us
              </button>
            </div>

            <div className="space-y-1">
              <p className="text-[9px] uppercase tracking-widest font-bold text-white/30">
                All Rights Reserved
              </p>
              <p className="text-[9px] uppercase tracking-widest font-bold text-white/30">
                © {new Date().getFullYear()} Capital Music Vault.
              </p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
