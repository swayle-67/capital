import React, { useState } from "react";
import { Mail, Phone, Clock, MapPin, Download, Check, Sparkles, Compass } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactView() {
  // Inquiry form states
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    inquiryType: "commission",
    message: "",
  });
  const [submittingInquiry, setSubmittingInquiry] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);

  // Brochure download states
  const [downloading, setDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadCompleted, setDownloadCompleted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) return;

    setSubmittingInquiry(true);
    
    // Simulate logging
    setTimeout(() => {
      setSubmittingInquiry(false);
      setInquirySuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        inquiryType: "commission",
        message: "",
      });
      setTimeout(() => setInquirySuccess(false), 8050);
    }, 2000);
  };

  const startBrochureDownload = () => {
    if (downloading || downloadCompleted) return;
    setDownloading(true);
    setDownloadProgress(3);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloading(false);
          setDownloadCompleted(true);
          return 100;
        }
        return prev + Math.floor(Math.random() * 25) + 5;
      });
    }, 250);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 text-left bg-charcoal-950 text-white">
      {/* Header */}
      <div className="border-b border-charcoal-800 pb-8 mb-12">
        <p className="font-mono text-[9px] tracking-[0.4em] uppercase text-gold-400 font-bold">
          01 / SECURE COMMISSIONS
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter mt-1 leading-none">
          Private Consultations
        </h2>
        <p className="text-sm text-charcoal-300 max-w-xl mt-3 leading-relaxed">
          Connect with our curator to reserve individual trial spaces, request appraisal of your collections, or commission unique instruments tuned specifically to your touch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* CONTACT INQUIRY FORM PANEL (Cols: 7) */}
        <section className="lg:col-span-7 space-y-6">
          <div className="border border-charcoal-800 bg-charcoal-900 p-8 rounded-3xl">
            <h3 className="font-serif text-xl font-bold uppercase tracking-tight text-white mb-6">
              Establish Commission Docket
            </h3>

            <AnimatePresence mode="wait">
              {inquirySuccess ? (
                /* Inquiry Receipt success card */
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 py-8 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-charcoal-950 border border-gold-400">
                    <Check className="h-6 w-6" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-serif text-lg font-bold uppercase text-white">Inquiry Signed & Vaulted</h4>
                    <p className="font-mono text-[9px] text-gold-400 uppercase tracking-widest font-bold">
                      Ledger reference #INQ-{Math.floor(200000 + Math.random() * 800000)}
                    </p>
                  </div>

                  <p className="text-sm text-charcoal-200 leading-relaxed max-w-md mx-auto">
                    Your inquiry has been stored securely in our private office roster. Clara Vance, coordinator for Capital Music, will contact you within 12 business hours using the address recorded to setup your viewing space.
                  </p>

                  <div className="p-4 bg-charcoal-950 border border-charcoal-800 rounded-2xl max-w-sm mx-auto text-left">
                    <span className="font-mono text-[8px] text-gold-400 font-black tracking-widest block uppercase mb-1">
                      DISPATCH DISPATCHED
                    </span>
                    <p className="text-xs text-charcoal-350 leading-relaxed">
                      Our climate-controlled private salon is sanitized, tuned, and prepared daily for private hearings.
                    </p>
                  </div>
                </motion.div>
              ) : submittingInquiry ? (
                /* Submitting Loader */
                <div className="py-20 text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gold-400" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-gold-400 animate-pulse">
                    Filing inquiry signature into ledger database... please stand by.
                  </p>
                </div>
              ) : (
                /* General Form */
                <form onSubmit={handleInquirySubmit} className="space-y-6 font-serif">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div className="space-y-2 text-left">
                      <label htmlFor="first-name-input" className="font-mono text-[9px] uppercase tracking-widest text-charcoal-400 font-bold">
                        First Name *
                      </label>
                      <input
                        id="first-name-input"
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        placeholder="Elena"
                        className="w-full bg-charcoal-950 border border-charcoal-800 rounded-xl px-4 py-3 text-xs text-white placeholder-charcoal-500 outline-none focus:border-gold-400 transition-colors cursor-text"
                      />
                    </div>
                    {/* Last Name */}
                    <div className="space-y-2 text-left">
                      <label htmlFor="last-name-input" className="font-mono text-[9px] uppercase tracking-widest text-charcoal-400 font-bold">
                        Last Name
                      </label>
                      <input
                        id="last-name-input"
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        placeholder="Vostova"
                        className="w-full bg-charcoal-950 border border-charcoal-800 rounded-xl px-4 py-3 text-xs text-white placeholder-charcoal-500 outline-none focus:border-gold-400 transition-colors cursor-text"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="email-input" className="font-mono text-[9px] uppercase tracking-widest text-charcoal-400 font-bold">
                      Email Address *
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="elena.vostova@salon.com"
                      className="w-full bg-charcoal-950 border border-charcoal-800 rounded-xl px-4 py-3 text-xs text-white placeholder-charcoal-500 outline-none focus:border-gold-400 transition-colors cursor-text"
                    />
                  </div>

                  {/* Inquiry Type select */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="inquiry-type-select" className="font-mono text-[9px] uppercase tracking-widest text-charcoal-400 font-bold">
                      Inquiry Target Type
                    </label>
                    <select
                      id="inquiry-type-select"
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full bg-charcoal-950 border border-charcoal-800 rounded-xl px-4 py-3 text-xs text-white placeholder-charcoal-500 outline-none cursor-pointer focus:border-gold-400 transition-colors"
                    >
                      <option value="commission">Custom Instrument Commission</option>
                      <option value="appraisal">Instrument Appraisal & Valuation</option>
                      <option value="viewing">Private Showroom Demo Booking</option>
                      <option value="restoration">Specialist Instrument Restoration</option>
                      <option value="general">General Store Discussions</option>
                    </select>
                  </div>

                  {/* Message body */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="message-input" className="font-mono text-[9px] uppercase tracking-widest text-charcoal-400 font-bold">
                      Message Details *
                    </label>
                    <textarea
                      id="message-input"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your instrument preferences, desired sound, or custom questions..."
                      className="w-full bg-charcoal-950 border border-charcoal-800 rounded-xl px-4 py-3 text-xs text-white placeholder-charcoal-500 outline-none focus:border-gold-400 resize-none transition-colors cursor-text"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold-400 hover:bg-transparent text-charcoal-950 hover:text-white font-mono font-black py-4 px-6 text-xs tracking-widest uppercase rounded-full cursor-pointer border border-gold-400 transition-all duration-300 text-center"
                  >
                    Submit Sacred Commission Request
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* METADATA & STATIC GEOPLOT SPECIFICATIONS (Cols: 5) */}
        <section className="lg:col-span-5 space-y-8">
          
          {/* Geoplot Map Mockup Grid */}
          <div className="border border-charcoal-800 bg-charcoal-900 p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold-400 font-bold">
                RESTORATION ROOM PLOT
              </h3>
              <span className="font-mono text-[8px] text-charcoal-350">
                LAT-LONG: (33.92° S, 18.42° E)
              </span>
            </div>

            {/* Custom styled blueprint vector mapping using Tailwind and standard grid */}
            <div className="relative h-44 border border-charcoal-800 bg-charcoal-950 rounded-2xl overflow-hidden flex items-center justify-center">
              {/* Grid meshes */}
              <div className="absolute inset-0 grid grid-cols-10 grid-rows-6 opacity-20">
                {Array.from({ length: 60 }).map((_, i) => (
                  <div key={i} className="border-t border-r border-charcoal-800" />
                ))}
              </div>

              {/* Vector circular radars */}
              <div className="absolute h-32 w-32 rounded-full border border-charcoal-800 animate-pulse" />
              <div className="absolute h-20 w-20 rounded-full border border-dashed border-charcoal-800" />

              {/* Showroom pin */}
              <div className="absolute flex flex-col items-center">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-400 text-charcoal-950 animate-bounce">
                  <Compass className="h-3.5 w-3.5" />
                </div>
                <span className="mt-2 font-mono text-[8.5px] font-black text-charcoal-950 tracking-wider bg-gold-400 px-2.5 py-0.5 border border-gold-400 rounded-full uppercase">
                  STERLING ARCADE
                </span>
              </div>

              {/* Scale identifier */}
              <span className="absolute bottom-2 left-2 font-mono text-[7px] text-charcoal-500">
                GRID UNIT: 1.5M ACCURACY
              </span>
            </div>

            <div className="space-y-4 font-sans text-xs text-charcoal-200">
              <div className="flex items-start space-x-3 text-left">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold uppercase tracking-wider text-[11px]">Headquarters & Showroom</p>
                  <p className="text-charcoal-300 mt-1">42 Sterling Arcade, Capitol Heights, Cape Town 8001</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-left">
                <Clock className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold uppercase tracking-wider text-[11px]">Salon Hearing Hours</p>
                  <p className="text-charcoal-300 mt-1">Tuesday — Saturday: 10:00 AM — 6:00 PM</p>
                  <p className="text-[11px] italic text-charcoal-400 mt-1">Sundays of New Moons: Private viewings only</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Document Download card */}
          <div className="border border-charcoal-800 bg-charcoal-900 p-6 rounded-3xl space-y-4">
            <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold-400 font-bold">
              COMMISSION BROCHURE
            </h4>
            
            <p className="text-xs text-charcoal-200 leading-relaxed">
              Retrieve our compiled printed prospectus containing expert technician profiles, custom setup descriptions, and the complete instrument catalog.
            </p>

            <AnimatePresence mode="wait">
              {downloadCompleted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-charcoal-950 border border-gold-400 p-4 rounded-2xl text-center space-y-2"
                >
                  <span className="font-mono text-[9px] text-gold-400 font-black block uppercase tracking-wide">
                    ✓ PDF LOADED SUCCESSFULLY
                  </span>
                  <p className="text-xs text-charcoal-300 leading-relaxed">
                    Check your explorer dockets or printable storage. Ledger prospectus "Capital_Collection_Prospectus_2026.pdf" secured.
                  </p>
                </motion.div>
              ) : downloading ? (
                /* Interactive progress loading bar */
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[9px] text-gold-400 font-black">
                    <span>SEALING DOCKET CHANNELS...</span>
                    <span>{downloadProgress}%</span>
                  </div>
                  <div className="w-full bg-charcoal-800 h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      className="bg-gold-400 h-full"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                /* Starting button trigger */
                <button
                  onClick={startBrochureDownload}
                  className="w-full flex items-center justify-center space-x-2 border border-gold-400/20 hover:border-gold-400 text-white hover:text-gold-400 bg-transparent px-4 py-3 rounded-full text-[10px] font-mono uppercase tracking-widest transition-all duration-300 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Premium Brochure</span>
                </button>
              )}
            </AnimatePresence>
          </div>

        </section>

      </div>
    </div>
  );
}
