import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import ShopView from "./components/ShopView";
import AboutView from "./components/AboutView";
import InstrumentDetailsModal from "./components/InstrumentDetailsModal";

import { PageId, Instrument } from "./types";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("home");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument | null>(null);

  // Render sub views based on state page routing
  const renderView = () => {
    switch (currentPage) {
      case "shop":
        return (
          <ShopView
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onOpenDetails={setSelectedInstrument}
          />
        );
      case "about":
        return <AboutView />;
      default:
        return (
          <HomeView
            setCurrentPage={setCurrentPage}
            setSelectedCategory={setSelectedCategory}
            onOpenDetails={setSelectedInstrument}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-charcoal-950 text-white selection:bg-white selection:text-black overflow-x-hidden">
      {/* 1. Header Global Area */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {/* 2. Primary Animated Routing Content wrapper */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Footer Global Area */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* 4. In-depth Specs/Lore Details Overlay Modal */}
      <AnimatePresence>
        {selectedInstrument && (
          <InstrumentDetailsModal
            instrument={selectedInstrument}
            onClose={() => setSelectedInstrument(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
