import { Instrument, Technician, Testimonial } from "./types";

export const INSTRUMENTS: Instrument[] = [
  {
    id: "basic-acoustic-guitar",
    name: "Standard Acoustic Guitar",
    category: "Guitars",
    price: 1500,
    image: "https://images.unsplash.com/photo-1550291652-6ea9114a47b1?auto=format&fit=crop&w=800&q=80",
    description: "An easy-to-play classical folk acoustic guitar with steel strings. Ideal for beginners and lessons.",
    specifications: {
      "Type": "6-String Folk Acoustic",
      "Bodywood": "Laminated Linden Wood",
      "Fretboard": "Rosewood",
      "Finish": "Natural Gloss",
      "Included": "Guitar Gig Bag & Plectrums"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.6,
    reviews: 42,
    year: 2025
  },
  {
    id: "standard-electric-guitar",
    name: "Classic Electric Guitar",
    category: "Guitars",
    price: 2900,
    image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&w=800&q=80",
    description: "A double-cutaway solid body electric guitar perfect for learning rock, blues, and jazz styles.",
    specifications: {
      "Type": "Solid Body Electric",
      "Pickups": "Three Single-Coil Pickups",
      "Neck": "Standard Maple Bolt-on",
      "Hardware": "Chrome Vintage Tremolo",
      "Controls": "5-Way Pickup Switch"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.7,
    reviews: 35,
    year: 2025
  },
  {
    id: "classical-guitar",
    name: "Beginner Nylon-String Guitar",
    category: "Guitars",
    price: 1200,
    image: "https://images.unsplash.com/photo-1525201548942-d8c8bc0ddae7?auto=format&fit=crop&w=800&q=80",
    description: "Features soft nylon strings that are gentle on small or beginner fingers, providing a warm classical sound.",
    specifications: {
      "Type": "Nylon Classical Guitar",
      "Body": "Spruce Top with Agathis Back & Sides",
      "Scale Length": "650mm Standard Size",
      "Strings": "Bespoke Soft tension Nylon",
      "Nut-Width": "52mm Standard Classical"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.5,
    reviews: 28,
    year: 2025
  },
  {
    id: "portable-electronic-keyboard",
    name: "Compact Electronic Keyboard",
    category: "Keys & Pianos",
    price: 1999,
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=800&q=80",
    description: "A 61-key electronic piano keyboard offering multiple premium instrument tones, playback patterns, and record modes.",
    specifications: {
      "Keys": "61 Piano Style Keys",
      "Voices": "300 Standard Tones",
      "Rhythms": "300 Built-in Rhythms",
      "Outputs": "Headphone and USB MIDI",
      "Power": "AC Adapter or AA Batteries"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.8,
    reviews: 54,
    year: 2025
  },
  {
    id: "beginner-violin",
    name: "Simple Student Violin Set",
    category: "Bowed Strings",
    price: 1450,
    image: "https://images.unsplash.com/photo-1612222869049-d8ec122c06b2?auto=format&fit=crop&w=800&q=80",
    description: "A ready-to-play solid wood student violin pack including horsehair bow, rosin cake, and hard foam travel case.",
    specifications: {
      "Size": "4/4 Full Size Standard",
      "Body": "Solid Carved Spruce Top",
      "Pegs & Chinrest": "Hardwood Dyed Black",
      "Bow": "Round Brazilwood Bow",
      "Case": "Waterproof Lightweight Case"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.4,
    reviews: 19,
    year: 2025
  },
  {
    id: "student-cello",
    name: "Advanced Student Cello",
    category: "Bowed Strings",
    price: 4800,
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80",
    description: "Hand-finished plywood cello that yields deep basses and bright student response across high-fret ranges.",
    specifications: {
      "Size": "4/4 Full Size",
      "Top": "Crack-resistant Spruce Veneer",
      "Fingerboard": "Ebonized Hardwood",
      "Tailpiece": "Metal with 4 Integrated Fine Tuners",
      "Endpin": "Adjustable Stout Steel Endpin"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.6,
    reviews: 11,
    year: 2025
  },
  {
    id: "junior-drum-kit",
    name: "Junior 5-Piece Drum Kit",
    category: "Drums & Percussion",
    price: 3500,
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=800&q=80",
    description: "Complete student drum set with bass drum, tom drums, snare drum, cymbal, throne, and standard sticks.",
    specifications: {
      "Shells": "9-ply Poplar Wood Shells",
      "Includes": "Bass, 2 Toms, Floor Tom, Snare, Cymbal",
      "Hardware": "Sturdy Double-Braced Stands",
      "Accessories": "Drum Throne and Pair of Sticks",
      "Heads": "Standard White Coated Heads"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.7,
    reviews: 23,
    year: 2025
  },
  {
    id: "pro-stage-drums",
    name: "Professional Birch Stage Drum Set",
    category: "Drums & Percussion",
    price: 5400,
    image: "https://images.unsplash.com/photo-1543443374-b6fc11a57c63?auto=format&fit=crop&w=800&q=80",
    description: "Stage-ready professional 5-piece drum kit with selected sweet birch shells. Delivers powerful, resonant acoustic projection.",
    specifications: {
      "Shells": "6-ply Selected Sweet Birch",
      "Configuration": "22\" Bass, 10\" & 12\" Toms, 16\" Floor Tom, 14\" Snare",
      "Hardware": "Double-Braced Pro Stage Series",
      "Cymbals": "Pro Brass Crash (16\") & Hi-Hats (14\") Included",
      "Throne": "Padded Pro Ergonomic Throne"
    },
    isElite: true,
    status: "In Stock",
    rating: 4.9,
    reviews: 18,
    year: 2024
  },
  {
    id: "brass-trumpet",
    name: "Standard Brass Trumpet",
    category: "Woodwinds & Brass",
    price: 2100,
    image: "https://images.unsplash.com/photo-1573006939324-641d31296356?auto=format&fit=crop&w=800&q=80",
    description: "A perfect B-flat student trumpet with smooth monel valves and stable tone projection across octaves.",
    specifications: {
      "Key": "B-Flat (Bb)",
      "Bore Size": "11.65mm Medium-Large Scale",
      "Bell Size": "123mm Yellow Brass",
      "Valves": "Stainless Steel Monel",
      "Case": "Standard Hardshell Carrying Case"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.5,
    reviews: 16,
    year: 2025
  },
  {
    id: "student-sax",
    name: "Student Alto Saxophone",
    category: "Woodwinds & Brass",
    price: 4500,
    image: "https://images.unsplash.com/photo-1528387935457-532293ac2511?auto=format&fit=crop&w=800&q=80",
    description: "Beautiful lacquer brass body Eb alto saxophone designed to satisfy requirements of bands and student ensembles.",
    specifications: {
      "Key": "E-Flat (Eb)",
      "Body Alloy": "Resonant Yellow Brass",
      "Pads": "Leather Pads with Metal Resonators",
      "Key System": "High F# Key Included",
      "Includes": "Mouthpiece, Strap, Care Kit"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.8,
    reviews: 32,
    year: 2025
  },
  {
    id: "basic-synth",
    name: "Basic Analog Synthesizer",
    category: "Synthesizers & Keys",
    price: 3200,
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=800&q=80",
    description: "Compact desktop subtractive synthesizer with pure analog signal pathways, LFO controls, and pitch filters.",
    specifications: {
      "Path": "100% Pure Analog Signal Path",
      "Oscillators": "Voltage Controlled Oscillator (VCO)",
      "Keyboard": "25-key velocity-sensitive keybed",
      "Arpeggiator": "Built-in 6 Arpeggio Modes",
      "Power Connection": "USB powered or DC adapter"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.9,
    reviews: 14,
    year: 2025
  },
  {
    id: "vintage-tube-amp",
    name: "Vintage 15W Tube Guitar Amplifier",
    category: "Amps",
    price: 2400,
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde7?auto=format&fit=crop&w=800&q=80",
    description: "An all-tube 15-watt powerhouse combo amplifier providing iconic warm tube saturation, classic spring-reverb dynamics, and dynamic dual-band EQ.",
    specifications: {
      "Power": "15 Watts (All-Tube)",
      "Preamp Tubes": "3 x 12AX7",
      "Power Tubes": "2 x EL84",
      "Speaker": "12\" Custom Heritage Speaker",
      "Reverb": "Genuine Analog Spring Reverb"
    },
    isElite: false,
    status: "In Stock",
    rating: 4.8,
    reviews: 24,
    year: 2025
  },
  {
    id: "boutique-bass-amp",
    name: "Boutique Stage Bass Amplifier",
    category: "Amps",
    price: 3800,
    image: "https://images.unsplash.com/photo-159812541331c-83d24ee5f47c?auto=format&fit=crop&w=800&q=80",
    description: "A premium bass amplifier designed for flawless stage acoustic clarity. Combines rich analog solid-state preamps with high efficiency class-D output.",
    specifications: {
      "Power": "350 Watts",
      "Technology": "Solid-State Preamp with Class-D Power Amp",
      "E.Q.": "Active 4-Band Parametric Equalizer",
      "Output": "Balanced XLR DI Out with Ground Lift",
      "Weight": "Lightweight 4.2kg Portable Chassis"
    },
    isElite: true,
    status: "In Stock",
    rating: 4.9,
    reviews: 15,
    year: 2025
  }
];

export const TECHNICIANS: Technician[] = [];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "David Nkosi",
    role: "Beginner Class Instructor",
    quote: "The Standard Acoustic Guitars from Capital Music are perfectly suited for lessons. Our music school bought a set, and they are incredibly durable, stay in tune, and are easy on student fingers.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&h=200&q=80"
  },
  {
    id: "test-2",
    name: "Sophia van der Merwe",
    role: "Music School Coordinator",
    quote: "Finding high-quality, entry-level saxophones and violins that stay calibrated during transit is rare, but Capital Music delivers fantastic instruments ready to play immediately.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80"
  }
];

export const ELITE_PARTNERS = [
  "Yamaha Music",
  "Fender",
  "Casio Keys",
  "Roland Asia",
  "Squier Starter",
  "Korg Synthesizers",
  "D'Addario Accessories"
];
