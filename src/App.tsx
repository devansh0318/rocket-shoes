import { ShoppingBag, User, Search, ArrowRight, Truck, ShieldCheck, Bolt, Layers, Wind, Timer, FlaskConical, Star, MapPin, Info, X, Play, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, PRODUCTS, CartItem } from "./types";
import React, { useState, useEffect, MouseEvent } from "react";
import { GoogleGenAI } from "@google/genai";

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

// --- Components ---

const Navbar = ({ onNavigate, cartCount, currentPage }: { onNavigate: (page: string) => void, cartCount: number, currentPage: string }) => (
  <nav className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl border-b border-white/5">
    <div className="flex justify-between items-center px-6 md:px-12 py-6 max-w-[1920px] mx-auto">
      <div className="flex items-center gap-12">
        <button onClick={() => onNavigate('landing')} className="text-3xl font-black italic tracking-tighter text-white font-headline hover:text-primary transition-colors">
          ROCKET
        </button>
        <div className="hidden md:flex gap-8 items-center">
          <button 
            onClick={() => onNavigate('shop')} 
            className={`font-headline tracking-tighter uppercase transition-colors ${currentPage === 'shop' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-white/60 hover:text-white'}`}
          >
            Performance
          </button>
          <button 
            onClick={() => onNavigate('about')} 
            className={`font-headline tracking-tighter uppercase transition-colors ${currentPage === 'about' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-white/60 hover:text-white'}`}
          >
            Engineering
          </button>
          <button 
            onClick={() => onNavigate('stores')} 
            className={`font-headline tracking-tighter uppercase transition-colors ${currentPage === 'stores' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-white/60 hover:text-white'}`}
          >
            Stores
          </button>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center bg-surface-container-highest px-4 py-2 border-b border-outline-variant/30">
          <Search className="text-on-surface-variant mr-2 w-4 h-4" />
          <input 
            className="bg-transparent border-none focus:ring-0 text-[10px] tracking-widest uppercase w-48 placeholder:text-on-surface-variant" 
            placeholder="SEARCH PERFORMANCE" 
            type="text"
          />
        </div>
        <button onClick={() => onNavigate('checkout')} className={`relative hover:text-primary transition-all duration-300 p-2 ${currentPage === 'checkout' ? 'text-primary' : ''}`}>
          <ShoppingBag className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-primary text-black text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </button>
        <button onClick={() => onNavigate('profile')} className={`hover:text-primary transition-all duration-300 p-2 ${currentPage === 'profile' ? 'text-primary' : ''}`}>
          <User className="w-6 h-6" />
        </button>
      </div>
    </div>
  </nav>
);

const Footer = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <footer className="bg-[#0e0e0e] w-full border-t border-white/5">
    <div className="flex flex-col gap-12 px-6 md:px-12 py-20 w-full max-w-[1920px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="space-y-6 max-w-sm">
          <span className="text-xl font-bold text-white font-headline italic tracking-tighter">ROCKET</span>
          <p className="text-on-surface-variant text-xs leading-relaxed uppercase tracking-widest">
            Defining the future of elite athletic equipment. Engineered in the void, proven on the track.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
          <div className="space-y-4">
            <span className="text-white font-headline text-[10px] tracking-[0.2em] uppercase">Navigation</span>
            <div className="flex flex-col gap-2">
              <button onClick={() => onNavigate('shop')} className="text-left text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-colors">Collections</button>
              <button onClick={() => onNavigate('shop')} className="text-left text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-colors">Performance</button>
              <button onClick={() => onNavigate('stores')} className="text-left text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-colors">Store Locator</button>
            </div>
          </div>
          <div className="space-y-4">
            <span className="text-white font-headline text-[10px] tracking-[0.2em] uppercase">Connect</span>
            <div className="flex flex-col gap-2">
              <a className="text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-colors" href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a className="text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-colors" href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
              <button onClick={() => onNavigate('about')} className="text-left text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-colors">Contact</button>
            </div>
          </div>
          <div className="space-y-4">
            <span className="text-white font-headline text-[10px] tracking-[0.2em] uppercase">Legal</span>
            <div className="flex flex-col gap-2">
              <button onClick={() => onNavigate('privacy')} className="text-left text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-colors">Privacy</button>
              <button onClick={() => onNavigate('terms')} className="text-left text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase hover:text-primary transition-colors">Terms</button>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-on-surface-variant font-sans text-[10px] tracking-[0.2em] uppercase">© 2024 ROCKET PERFORMANCE. ENGINEERED FOR VELOCITY.</span>
        <div className="flex gap-6">
          <span className="text-primary font-headline text-xs tracking-tighter italic font-black">FAST OR NOTHING</span>
        </div>
      </div>
    </div>
  </footer>
);

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onClick: () => void;
  onAddToCart: (product: Product, size: number, color: string) => void;
}

// --- Utilities ---

const getColorFilter = (color: string | null, baseColor: string = "#FF0000") => {
  if (!color) return "none";
  
  // Simple mapping for common colors to filters
  // This is an approximation since we are filtering a flat image
  const colorMap: Record<string, string> = {
    "#FF0000": "none", // Red (Base for Strike X1)
    "#000000": "grayscale(1) brightness(0.4) contrast(1.2)", // Black (Less aggressive than 0.2)
    "#FFFFFF": "grayscale(1) brightness(1.8) contrast(0.9)", // White
    "#CCFF00": "none", // Lime (Base for Kinetix)
    "#808080": "grayscale(1) brightness(0.8)", // Grey
    "#FF00FF": "hue-rotate(300deg) saturate(1.2)", // Pink
    "#F5F5DC": "sepia(0.3) brightness(1.1)", // Beige
    "#D2B48C": "sepia(0.6) brightness(0.9)", // Tan
    "#0000FF": "hue-rotate(240deg) saturate(1.2)", // Blue
    "#FFA500": "hue-rotate(30deg) saturate(1.5)", // Orange
  };

  return colorMap[color.toUpperCase()] || "none";
};

const ProductCard = ({ product, onClick, onAddToCart }: ProductCardProps) => {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const handleAddToCart = (e: MouseEvent) => {
    e.stopPropagation();
    if (!selectedSize) {
      alert("Please select a size first.");
      return;
    }
    if (!selectedColor) {
      alert("Please select a color first.");
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
  };

  const imageFilter = getColorFilter(selectedColor);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-surface-container-low p-6 md:p-8 transition-all duration-500 hover:bg-surface-container cursor-pointer flex flex-col h-full"
      onClick={onClick}
    >
      <div className="aspect-square mb-6 md:mb-8 overflow-hidden relative bg-surface-container-highest">
        <img 
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 md:grayscale md:group-hover:grayscale-0" 
          src={product.image} 
          alt={product.name}
          style={{ filter: imageFilter }}
          referrerPolicy="no-referrer"
        />
        {product.limited && (
          <div className="absolute top-0 right-0 p-2">
            <span className="bg-primary text-black font-headline text-[9px] px-3 py-1 uppercase tracking-widest font-black">Limited</span>
          </div>
        )}
        
        {/* Quick Size Selection - Hidden on mobile, shown on hover for desktop */}
        <div className="hidden md:block absolute inset-x-0 bottom-0 bg-black/80 backdrop-blur-md p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-[9px] uppercase tracking-widest text-white/60 mb-2">Quick Select Size</p>
          <div className="flex flex-wrap gap-1">
            {product.availableSizes?.slice(0, 5).map(size => (
              <button 
                key={size}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={`w-8 h-8 text-[10px] border transition-all ${selectedSize === size ? 'bg-primary text-black border-primary' : 'border-white/20 hover:border-primary text-white'}`}
              >
                {size}
              </button>
            ))}
            {product.availableSizes && product.availableSizes.length > 5 && (
              <span className="text-[10px] text-white/40 flex items-center ml-1">+{product.availableSizes.length - 5}</span>
            )}
          </div>
        </div>
      </div>
      <div className="space-y-4 flex-grow flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="font-headline text-xl md:text-2xl font-bold tracking-tight uppercase group-hover:text-primary transition-colors">{product.name}</h2>
              <p className="font-sans text-[10px] text-on-surface-variant tracking-widest uppercase mt-1">{product.category}</p>
            </div>
            <span className="font-headline text-base md:text-lg font-light">₹{product.price.toLocaleString('en-IN')}</span>
          </div>

          {/* Always Visible Size Options - Crucial for mobile */}
          <div className="space-y-2">
            <p className="text-[9px] uppercase tracking-widest text-white/40">Select Size (EU)</p>
            <div className="flex flex-wrap gap-1">
              {product.availableSizes?.map(size => (
                <button 
                  key={size}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                  className={`w-7 h-7 text-[9px] border transition-all ${selectedSize === size ? 'bg-primary text-black border-primary' : 'border-white/10 hover:border-primary/50 text-white/60'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Always Visible Color Options - Crucial for mobile */}
          <div className="space-y-2">
            <p className="text-[9px] uppercase tracking-widest text-white/40">Select Color</p>
            <div className="flex flex-wrap gap-2">
              {product.availableColors?.map(color => (
                <button 
                  key={color}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(color);
                  }}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${selectedColor === color ? 'border-primary ring-2 ring-primary/20' : 'border-white/10 hover:border-white/40'}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            {product.tags.map(tag => (
              <span key={tag} className="bg-surface-container-highest text-[9px] font-sans px-2 py-1 uppercase tracking-tighter text-white/50">{tag}</span>
            ))}
          </div>
        </div>
        <button 
          onClick={handleAddToCart}
          className="w-full velocity-gradient text-black py-4 font-headline text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,141,141,0.2)] active:scale-95 mt-4"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

// --- Pages ---

const LandingPage = ({ onNavigate, onAddToCart, onGenerateVideo, videoUrl, isGeneratingVideo }: { onNavigate: (page: string, productId?: string) => void, onAddToCart: (product: Product, size: number, color: string) => void, onGenerateVideo: () => void, videoUrl: string | null, isGeneratingVideo: boolean }) => (
  <div className="min-h-screen">
    <section className="relative h-screen flex items-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Hero Sneaker" 
          className="w-full h-full object-cover opacity-60" 
          src={PRODUCTS[0].image}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent"></div>
      </div>
      <div className="relative z-10 px-6 md:px-12 max-w-[1920px] mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl space-y-8"
        >
          <div className="space-y-2">
            <span className="text-primary font-sans text-sm tracking-[0.3em] uppercase block font-bold">Engineered for Velocity</span>
            <h1 className="text-6xl md:text-9xl font-headline font-black italic tracking-tighter text-white leading-[0.9]">
              VELOCITY<br/>ENGINEERED
            </h1>
          </div>
          <p className="text-on-surface-variant text-lg max-w-xl font-sans leading-relaxed">
            Pushing the boundaries of human potential through surgical precision and aerodynamic footwear technology. 
          </p>
          <div className="flex gap-4">
            <button onClick={() => onNavigate('shop')} className="velocity-gradient text-black font-headline font-bold px-8 md:px-12 py-5 uppercase tracking-widest hover:scale-105 transition-transform duration-300">
              Shop Collection
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className="border border-white/20 text-white font-headline font-bold px-8 md:px-12 py-5 uppercase tracking-widest hover:bg-white/10 transition-all"
            >
              View Tech
            </button>
          </div>
        </motion.div>
      </div>
      <div className="absolute right-6 md:right-12 bottom-12 flex flex-col gap-4 items-end">
        <div className="bg-surface-container-highest px-4 py-2 flex items-center gap-3 border-r-4 border-primary">
          <span className="text-[10px] font-sans tracking-widest uppercase text-on-surface-variant">Outsole</span>
          <span className="text-white font-bold tracking-tight">NITRO-FUSE™ 2.0</span>
        </div>
        <div className="bg-surface-container-highest px-4 py-2 flex items-center gap-3 border-r-4 border-primary">
          <span className="text-[10px] font-sans tracking-widest uppercase text-on-surface-variant">Weight</span>
          <span className="text-white font-bold tracking-tight">184 GRAMS</span>
        </div>
      </div>
    </section>

    <section className="bg-surface py-32 px-6 md:px-12">
      <div className="max-w-[1920px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-black italic tracking-tighter">NEW DROPS</h2>
            <div className="h-1 w-24 bg-primary"></div>
          </div>
          <button onClick={() => onNavigate('shop')} className="text-primary font-sans text-sm tracking-widest uppercase border-b border-primary/30 pb-1 hover:border-primary transition-all">
            View All Performance
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => onNavigate('detail', product.id)}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>

    <section id="innovation" className="bg-surface-container-low py-32 overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative">
          <div className="aspect-[4/5] bg-surface-container-highest overflow-hidden relative group flex items-center justify-center">
            {/* Shoe Image */}
            <img 
              src="/images/innovation-shoe.jpg" 
              alt="Performance Innovation Shoe" 
              className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105"
            />
            {/* Dark overlay for contrast */}
            <div className="absolute inset-0 bg-black/20 z-[1]"></div>
            
            {/* Technical Grid Overlay */}
            <div className="absolute inset-0 z-10 opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(to right, #ffffff10 1px, transparent 1px), linear-gradient(to bottom, #ffffff10 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>
            
            {/* Scanning Line Animation */}
            <motion.div 
              className="absolute inset-x-0 h-[2px] bg-primary z-20 shadow-[0_0_25px_rgba(255,141,141,1)]"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Technical Data Points */}
            <div className="absolute top-12 left-12 z-20 space-y-3 hidden md:block">
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 border-l-2 border-primary"
              >
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white">Propulsion: 100% Active</span>
              </motion.div>
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 border-l-2 border-primary"
              >
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-75"></div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white">Carbon-X Core: Stable</span>
              </motion.div>
            </div>
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/40 z-20"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/40 z-20"></div>
          </div>
          <div className="absolute -bottom-12 -right-12 bg-primary p-12 hidden lg:block z-30 shadow-[20px_20px_60px_rgba(0,0,0,0.5)]">
            <span className="text-black font-headline font-black text-6xl italic">8% FASTER</span>
          </div>
        </div>
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="text-primary font-sans text-sm tracking-[0.4em] uppercase font-bold">The Core Philosophy</span>
            <h2 className="text-5xl md:text-6xl font-headline font-black italic tracking-tighter leading-tight">PERFORMANCE<br/>& INNOVATION</h2>
            <p className="text-on-surface-variant text-xl leading-relaxed font-sans">
              Rocket isn't just a brand; it's a technical laboratory. Every seam, every millimeter of foam, and every carbon-fiber weave is engineered to shave milliseconds off your personal best. We don't build shoes; we build propulsion systems.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-12">
            <div className="space-y-2">
              <span className="text-white font-bold font-headline text-2xl uppercase italic">Aerodynamic</span>
              <p className="text-on-surface-variant text-sm font-sans">Tested in wind tunnels for minimal drag during peak exertion.</p>
            </div>
            <div className="space-y-2">
              <span className="text-white font-bold font-headline text-2xl uppercase italic">Adaptive</span>
              <p className="text-on-surface-variant text-sm font-sans">Nitrogen-infused soles that react to your specific strike pattern.</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('about')}
            className="flex items-center gap-4 group"
          >
            <span className="bg-primary p-4 group-hover:translate-x-2 transition-transform">
              <ArrowRight className="text-black" />
            </span>
            <span className="font-headline font-bold text-lg uppercase tracking-widest text-white">Our Engineering Story</span>
          </button>
        </div>
      </div>
    </section>
  </div>
);

const ShopPage = ({ onNavigate, onAddToCart }: { onNavigate: (page: string, productId?: string) => void, onAddToCart: (product: Product, size: number, color: string) => void }) => {
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<number | null>(null);

  const filteredProducts = selectedSizeFilter 
    ? PRODUCTS.filter(p => p.availableSizes?.includes(selectedSizeFilter))
    : PRODUCTS;

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 min-h-screen max-w-[1920px] mx-auto">
      <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-3xl">
          <h1 className="font-headline text-7xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.8] mb-6">
            Velocity <br/> <span className="text-stroke-primary">Performance</span>
          </h1>
          <p className="font-sans text-on-surface-variant max-w-md text-sm leading-relaxed tracking-wide">
            Engineered for the elite. The Performance collection represents our most advanced carbon-fiber integration and nitrogen-injected foam technology yet.
          </p>
        </div>
        <div className="flex flex-col gap-2 items-end">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-primary">Catalog Alpha-7</span>
          <span className="font-headline text-4xl font-light italic">{filteredProducts.length} Artifacts</span>
        </div>
      </header>
      <div className="flex flex-col md:flex-row gap-16">
        <div className="flex-grow">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-y-16 gap-x-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={() => onNavigate('detail', product.id)}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="py-32 text-center">
              <p className="font-headline text-2xl text-white/20 uppercase italic">No artifacts matching criteria</p>
              <button onClick={() => setSelectedSizeFilter(null)} className="mt-4 text-primary uppercase tracking-widest text-xs hover:underline">Reset Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductDetailPage = ({ productId, onNavigate, onAddToCart }: { productId: string, onNavigate: (page: string) => void, onAddToCart: (product: Product, size: number, color: string) => void }) => {
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  const [selectedSize, setSelectedSize] = useState<number | null>(product.availableSizes?.[0] || null);
  const [selectedColor, setSelectedColor] = useState<string | null>(product.availableColors?.[0] || null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  const handleAddToCart = () => {
    if (selectedSize && selectedColor) {
      onAddToCart(product, selectedSize, selectedColor);
    } else {
      alert("Please select a size and color.");
    }
  };

  const imageFilter = getColorFilter(selectedColor);

  const imageLabels = ['01 / SIDE', '02 / FRONT', '03 / BACK', '04 / SOLE'];

  return (
    <div className="pt-32 pb-16 px-6 md:px-12 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
        <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-6">
          <div className="flex-1 bg-surface-container-low aspect-[4/5] overflow-hidden group relative">
            <AnimatePresence mode="wait">
              <motion.img 
                key={selectedImageIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1.1 }}
                exit={{ opacity: 0, scale: 1 }}
                transition={{ duration: 0.4 }}
                whileHover={{ scale: 1 }}
                className="w-full h-full object-cover md:grayscale md:hover:grayscale-0 transition-[filter] duration-700" 
                src={product.images[selectedImageIndex] || product.image} 
                alt={product.name}
                style={{ filter: imageFilter }}
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            {/* Image counter */}
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1 z-10">
              <span className="font-mono text-[10px] text-primary tracking-widest">{String(selectedImageIndex + 1).padStart(2, '0')} / {String(product.images.length).padStart(2, '0')}</span>
            </div>
          </div>
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible hide-scrollbar">
            {product.images.map((imgUrl, i) => (
              <div 
                key={i}
                onClick={() => setSelectedImageIndex(i)}
                className={`w-24 h-24 flex-shrink-0 bg-surface-container-low p-1 border relative cursor-pointer overflow-hidden transition-all duration-500 ${selectedImageIndex === i ? 'border-primary/40 opacity-100' : 'border-transparent opacity-50 hover:opacity-100 hover:border-primary/20'}`}
              >
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
                  src={imgUrl} 
                  alt={`${product.name} - ${imageLabels[i] || `Angle ${i + 1}`}`} 
                  style={{ filter: imageFilter }}
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-1 left-1 right-1 flex justify-between items-center">
                  <span className="text-[7px] font-mono text-primary tracking-tighter">{imageLabels[i] || `0${i + 1} / VIEW`}</span>
                  {selectedImageIndex === i && <div className="w-1 h-1 bg-primary rounded-full animate-pulse"></div>}
                </div>
                {/* Technical Grid Overlay on Thumbnails */}
                <div className="absolute inset-0 opacity-10 pointer-events-none hover:opacity-20 transition-opacity" 
                     style={{ backgroundImage: 'linear-gradient(to right, #ffffff10 1px, transparent 1px), linear-gradient(to bottom, #ffffff10 1px, transparent 1px)', backgroundSize: '10px 10px' }}>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="mb-2">
            <span className="bg-surface-container-highest text-[10px] font-headline tracking-[0.2em] uppercase px-3 py-1 text-primary">Limited Edition / Series 01</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold -tracking-[0.02em] leading-none mb-6 uppercase">{product.name}</h1>
          <div className="flex items-baseline gap-4 mb-8">
            <p className="text-3xl font-headline font-light">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="text-white/40 font-headline text-sm uppercase">Engineered in Berlin</p>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-10 text-lg max-w-md">
            {product.description}
          </p>

          <div className="mb-10">
            <div className="flex justify-between mb-4">
              <span className="font-sans text-xs uppercase tracking-widest text-white/60">Select Color</span>
            </div>
            <div className="flex gap-4">
              {product.availableColors?.map(color => (
                <button 
                  key={color} 
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === color ? 'border-primary scale-110' : 'border-transparent hover:scale-105'}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          <div className="mb-10">
            <div className="flex justify-between mb-4">
              <span className="font-sans text-xs uppercase tracking-widest text-white/60">Select Size (EU)</span>
              <a className="font-sans text-xs uppercase tracking-widest text-primary hover:underline" href="#">Size Guide</a>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.availableSizes?.map(size => (
                <button 
                  key={size} 
                  onClick={() => setSelectedSize(size)}
                  className={`border py-4 text-sm font-headline transition-all ${selectedSize === size ? 'border-primary bg-primary text-black' : 'border-outline-variant hover:border-primary hover:text-primary'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <button 
            onClick={handleAddToCart}
            className="velocity-gradient w-full py-6 font-headline font-bold text-xl uppercase tracking-wider text-black flex items-center justify-center gap-3 transition-transform active:scale-95"
          >
            Add to Cart
            <ArrowRight className="w-6 h-6" />
          </button>
          <div className="mt-8 flex gap-8">
            <div className="flex items-center gap-2 text-white/40 text-[10px] uppercase font-headline">
              <Truck className="w-4 h-4" />
              Express Logistics
            </div>
            <div className="flex items-center gap-2 text-white/40 text-[10px] uppercase font-headline">
              <ShieldCheck className="w-4 h-4" />
              2 Year Warranty
            </div>
          </div>
        </div>
      </div>

      <section className="mb-32">
        <h2 className="font-headline text-3xl font-bold uppercase tracking-tighter mb-12 flex items-center gap-4">
          <span className="h-px w-12 bg-primary"></span>
          Tech & Materials
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          <div className="bg-surface-container-low p-12 flex flex-col items-start gap-6 border-b md:border-b-0 md:border-r border-white/5">
            <Bolt className="text-primary w-10 h-10" />
            <div>
              <h3 className="font-headline text-xl font-bold mb-2 uppercase italic tracking-tight">Nitrogen Cell Midsole</h3>
              <p className="text-white/50 text-sm leading-relaxed">Hyper-responsive foam core infused with pressurized nitrogen for 98% energy return on impact.</p>
            </div>
            <span className="bg-surface-container-highest px-3 py-1 text-[9px] font-headline text-white/40 uppercase tracking-widest">Patented Tech</span>
          </div>
          <div className="bg-surface-container-low p-12 flex flex-col items-start gap-6 border-b md:border-b-0 md:border-r border-white/5">
            <Layers className="text-primary w-10 h-10" />
            <div>
              <h3 className="font-headline text-xl font-bold mb-2 uppercase italic tracking-tight">4D Carbon Monolith</h3>
              <p className="text-white/50 text-sm leading-relaxed">Anatomically mapped carbon fiber chassis providing structural rigidity and explosive takeoff.</p>
            </div>
            <span className="bg-surface-container-highest px-3 py-1 text-[9px] font-headline text-white/40 uppercase tracking-widest">Aerospace Grade</span>
          </div>
          <div className="bg-surface-container-low p-12 flex flex-col items-start gap-6">
            <Wind className="text-primary w-10 h-10" />
            <div>
              <h3 className="font-headline text-xl font-bold mb-2 uppercase italic tracking-tight">Aeromesh Upper</h3>
              <p className="text-white/50 text-sm leading-relaxed">Laser-perforated monofilament yarn offering zero-distraction fit and thermal regulation.</p>
            </div>
            <span className="bg-surface-container-highest px-3 py-1 text-[9px] font-headline text-white/40 uppercase tracking-widest">Eco-Engineered</span>
          </div>
        </div>
      </section>

      <section className="mb-32 bg-surface-container px-8 py-24 md:px-24">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="text-primary fill-primary w-5 h-5" />)}
          </div>
          <blockquote className="font-headline text-2xl md:text-4xl italic font-medium leading-tight mb-12">
            "The Velocity-X isn't just a shoe; it's a piece of kinetic architecture. Every stride feels like a controlled explosion. This is the apex of performance footwear."
          </blockquote>
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-surface-container-highest">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFMSeoiMzqApAw9hX5gFYZ-aine3xWeQxuwCtAaxvJi4Rnlj4a2SjRYlgg1_AmtP_KpLinoPeenjAMTbP8PfdeQsCox6p-Xh8NfG4bcpYHbqsNDWoK5kEw5kH4PFf3wFvBLtZOa1eqUZc7EwbYerpeg92oEgwssRGeyTUVx5_L_QepQ0wrh9liTwB2J2ebIWk8l6qHFaOrHiAPqfr_qNOvwq7MPk6w2IvyM4TI37opaOxbFTjmorgyaCmvu8_yqt154qbz9400EP4" alt="Marcus Vance" referrerPolicy="no-referrer" />
            </div>
            <div>
              <p className="font-bold uppercase tracking-tighter text-lg">Marcus Vance</p>
              <p className="text-white/40 text-[10px] font-headline tracking-widest uppercase">Professional Ultra-Marathoner</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-32 max-w-3xl mx-auto">
        <div>
          <h2 className="font-headline text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-8 leading-none">
            The <span className="text-primary">Rocket</span> Genesis
          </h2>
          <div className="space-y-6 text-on-surface-variant leading-relaxed">
            <p>
              In 2018, a collective of propulsion engineers from the European Space Agency found themselves frustrated with the limitations of traditional athletic footwear. They realized that while aerospace technology had advanced exponentially, the mechanics of human movement were still being supported by technology from the late 20th century.
            </p>
            <p>
              They retreated to a clandestine laboratory in Berlin, known only as "The Void." Their mission was simple: to treat the human foot not as a static object, but as a kinetic engine.
            </p>
            <p>
              The result was the first Rocket prototype. It didn't just cushion impact; it harvested it. Using nitrogen-injection molding techniques borrowed from rocket nozzle manufacturing and carbon-fiber weaving patterns used in Formula 1 chassis, they created a propulsion system for the human body.
            </p>
            <p>
              Today, Rocket stands at the intersection of elite engineering and athletic dominance. We don't build shoes for the masses; we build kinetic architecture for those who refuse to be grounded.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

const CheckoutPage = ({ onNavigate, cart, onRemoveItem }: { onNavigate: (page: string) => void, cart: CartItem[], onRemoveItem: (index: number) => void }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 499 : 0;
  const taxes = subtotal * 0.18;
  const total = subtotal + shipping + taxes;

  const handlePurchase = () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
    }, 2000);
  };

  if (isComplete) {
    return (
      <div className="pt-48 pb-24 px-6 text-center max-w-2xl mx-auto min-h-[70vh] flex flex-col items-center justify-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-primary p-8 rounded-full mb-8"
        >
          <Bolt className="w-16 h-16 text-black" />
        </motion.div>
        <h1 className="font-headline text-5xl font-black italic uppercase tracking-tighter mb-4">Velocity Confirmed</h1>
        <p className="text-on-surface-variant uppercase tracking-[0.2em] text-sm mb-12">Your order #RCKT-9921 is being processed for immediate logistics.</p>
        <button 
          onClick={() => onNavigate('landing')}
          className="velocity-gradient text-black font-headline font-bold px-12 py-5 uppercase tracking-widest"
        >
          Return to Base
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <header className="mb-16">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none mb-4">Finalizing <span className="text-primary italic">Velocity</span></h1>
        <p className="font-sans text-on-surface-variant uppercase tracking-[0.2em] text-xs">Secure Checkout • Engineered for Speed</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-16">
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="font-headline text-2xl font-bold text-primary">01</span>
              <h2 className="font-headline text-2xl font-bold uppercase tracking-tight">Shipping Logistics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">First Name</label>
                <input className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Enter name" type="text" />
              </div>
              <div className="space-y-1">
                <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">Last Name</label>
                <input className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Enter surname" type="text" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">Delivery Address</label>
                <input className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Street name and number" type="text" />
              </div>
              <div className="space-y-1">
                <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">City</label>
                <input className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="Metropolis" type="text" />
              </div>
              <div className="space-y-1">
                <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">Postal Code</label>
                <input className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="000-000" type="text" />
              </div>
            </div>
          </section>
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="font-headline text-2xl font-bold text-primary">02</span>
              <h2 className="font-headline text-2xl font-bold uppercase tracking-tight">Payment Protocol</h2>
            </div>
            <div className="space-y-8">
              <div className="bg-surface-container-low p-6 flex items-center justify-between group cursor-pointer border border-transparent hover:border-primary/20 transition-all">
                <div className="flex items-center gap-4">
                  <Bolt className="text-primary" />
                  <span className="font-sans uppercase tracking-widest text-sm">Credit / Debit Card</span>
                </div>
                <div className="w-4 h-4 border-2 border-primary rounded-full flex items-center justify-center p-0.5">
                  <div className="w-full h-full bg-primary rounded-full"></div>
                </div>
              </div>
              <div className="space-y-6 px-2">
                <div className="space-y-1">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">Card Number</label>
                  <input className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors tracking-widest text-sm" placeholder="**** **** **** ****" type="text" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">Expiry Date</label>
                    <input className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="MM/YY" type="text" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">CVV</label>
                    <input className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors text-sm" placeholder="***" type="text" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="lg:col-span-5 sticky top-32">
          <div className="bg-surface-container p-8 space-y-8">
            <h3 className="font-headline text-xl font-bold uppercase tracking-tight">Manifest Summary</h3>
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {cart.length === 0 ? (
                <p className="text-on-surface-variant text-sm uppercase tracking-widest text-center py-8 border border-dashed border-white/10">Your manifest is empty</p>
              ) : (
                cart.map((item, index) => (
                  <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4 group">
                    <div className="w-20 h-20 bg-surface-container-highest shrink-0 overflow-hidden">
                      <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" src={item.product.image} alt={item.product.name} referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-headline font-bold text-[13px] uppercase tracking-tight">{item.product.name}</h4>
                          <p className="font-sans text-[9px] text-on-surface-variant uppercase">Size: {item.size} | <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span></p>
                        </div>
                        <button 
                          onClick={() => onRemoveItem(index)}
                          className="text-white/20 hover:text-primary transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="font-sans text-[9px] uppercase tracking-widest">Qty: {item.quantity.toString().padStart(2, '0')}</span>
                        <span className="font-headline font-bold text-primary text-sm">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-white/5 pt-6 space-y-4">
              <div className="flex justify-between font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">
                <span>Expedited Logistics</span>
                <span>₹{shipping.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">
                <span>GST (18%)</span>
                <span>₹{Math.round(taxes).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-headline text-2xl font-bold tracking-tight border-t border-white/10 pt-4">
                <span className="uppercase">Total Velocity</span>
                <span className="text-primary">₹{Math.round(total).toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button 
              onClick={handlePurchase}
              disabled={isProcessing || cart.length === 0}
              className="w-full velocity-gradient py-5 font-headline font-black uppercase italic tracking-tighter text-black text-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-[0_0_40px_rgba(255,141,141,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : 'Confirm Purchase'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="pt-48 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
    <motion.h1 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="font-headline text-7xl md:text-9xl font-black italic uppercase tracking-tighter mb-12"
    >
      The Void Lab
    </motion.h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
      <div className="space-y-8">
        <p className="text-2xl font-light leading-relaxed text-white/80">
          Founded in the intersection of aerospace engineering and kinetic human motion, ROCKET was born from a simple question: How fast is too fast?
        </p>
        <p className="text-on-surface-variant leading-relaxed">
          Our laboratory, nicknamed "The Void," is where we strip away the marketing fluff and focus on pure physics. We use nitrogen-injection molding, carbon-fiber weaving patterns borrowed from Formula 1, and aerodynamic testing usually reserved for supersonic jets.
        </p>
      </div>
      <div className="bg-surface-container-low p-12 border border-white/5">
        <h2 className="font-headline text-3xl font-bold uppercase mb-8 text-primary">Our Metrics</h2>
        <div className="space-y-12">
          <div>
            <div className="flex justify-between mb-2">
              <span className="uppercase tracking-widest text-[10px]">Energy Return</span>
              <span className="text-primary font-bold">98.4%</span>
            </div>
            <div className="h-1 bg-white/10 w-full"><div className="h-full bg-primary w-[98.4%]"></div></div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="uppercase tracking-widest text-[10px]">Drag Reduction</span>
              <span className="text-primary font-bold">12.2%</span>
            </div>
            <div className="h-1 bg-white/10 w-full"><div className="h-full bg-primary w-[12.2%]"></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const StoresPage = () => (
  <div className="pt-48 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
    <h1 className="font-headline text-7xl md:text-9xl font-black italic uppercase tracking-tighter mb-12">Global Nodes</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5">
      {[
        { city: 'Berlin', address: 'Torstraße 102, 10119', type: 'Flagship' },
        { city: 'Tokyo', address: 'Shibuya City, Jingumae, 4-chōme−26−18', type: 'Concept' },
        { city: 'New York', address: '138 Wooster St, NY 10012', type: 'Performance Lab' }
      ].map(store => (
        <div key={store.city} className="bg-black p-12 space-y-6">
          <span className="text-primary text-[10px] font-bold uppercase tracking-widest">{store.type}</span>
          <h2 className="font-headline text-4xl font-bold uppercase italic">{store.city}</h2>
          <p className="text-on-surface-variant text-sm uppercase tracking-wider">{store.address}</p>
          <button className="text-white border-b border-white/20 pb-1 text-[10px] uppercase tracking-widest hover:border-primary transition-all">View on Map</button>
        </div>
      ))}
    </div>
  </div>
);

const LegalPage = ({ title }: { title: string }) => (
  <div className="pt-48 pb-24 px-6 md:px-12 max-w-3xl mx-auto">
    <h1 className="font-headline text-5xl font-bold uppercase mb-12">{title}</h1>
    <div className="prose prose-invert max-w-none space-y-8 text-on-surface-variant">
      <p className="text-xs uppercase tracking-widest">Last Updated: March 2024</p>
      <section className="space-y-4">
        <h2 className="text-white uppercase font-bold tracking-tight">01. Data Protocol</h2>
        <p className="text-sm leading-relaxed">Your performance data is your own. ROCKET only collects telemetry required for product optimization and order fulfillment.</p>
      </section>
      <section className="space-y-4">
        <h2 className="text-white uppercase font-bold tracking-tight">02. Velocity Terms</h2>
        <p className="text-sm leading-relaxed">By using ROCKET products, you acknowledge that speed is addictive. We are not responsible for broken personal records or sudden urges to run at 4 AM.</p>
      </section>
    </div>
  </div>
);

const ProfilePage = () => (
  <div className="pt-48 pb-24 px-6 md:px-12 max-w-xl mx-auto text-center">
    <div className="w-32 h-32 bg-surface-container-highest mx-auto mb-8 flex items-center justify-center">
      <User className="w-16 h-16 text-primary" />
    </div>
    <h1 className="font-headline text-4xl font-bold uppercase mb-2">Pilot-001</h1>
    <p className="text-on-surface-variant text-sm uppercase tracking-widest mb-12">Elite Member since 2024</p>
    <div className="space-y-4 text-left">
      <div className="bg-surface-container-low p-6 flex justify-between items-center">
        <span className="uppercase text-[10px] tracking-widest">Total Distance</span>
        <span className="font-headline font-bold">1,242 KM</span>
      </div>
      <div className="bg-surface-container-low p-6 flex justify-between items-center">
        <span className="uppercase text-[10px] tracking-widest">Avg Velocity</span>
        <span className="font-headline font-bold">14.2 KM/H</span>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [generationStep, setGenerationStep] = useState("");

  const handleGenerateVideo = async () => {
    try {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
      }

      setIsGeneratingVideo(true);
      setGenerationStep("Initializing Neural Engine...");
      
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      setGenerationStep("Analyzing Kinetic Motion Patterns...");
      await new Promise(r => setTimeout(r, 2000));
      
      setGenerationStep("Rendering 4K Cinematic Frames...");
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'Cinematic 4K close-up, slow motion, a white person running on a dark asphalt track, focus on the high-tech red and black athletic shoe hitting the ground with a small puff of dust, dramatic lighting, movie quality, 1080p resolution',
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        setGenerationStep("Synthesizing Velocity Data... " + (Math.random() * 20 + 40).toFixed(0) + "%");
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        setGenerationStep("Finalizing High-Quality Export...");
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': process.env.API_KEY || '',
          },
        });
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
      }
    } catch (error: any) {
      console.error("Video generation failed:", error);
      
      const errorMessage = typeof error === 'string' ? error : (error.message || JSON.stringify(error));
      
      if (errorMessage.includes("Requested entity was not found") || 
          errorMessage.includes("PERMISSION_DENIED") || 
          errorMessage.includes("403")) {
        // Reset key selection state and prompt again
        await window.aistudio.openSelectKey();
        alert("The selected API key may not have permission for video generation. Please ensure you select a key from a paid Google Cloud project with billing enabled.");
      } else {
        alert("The propulsion lab is currently at capacity. Please try again in a moment.");
      }
    } finally {
      setIsGeneratingVideo(false);
      setGenerationStep("");
    }
  };

  const handleNavigate = (page: string, productId?: string) => {
    setCurrentPage(page);
    if (productId) setSelectedProductId(productId);
    window.scrollTo(0, 0);
  };

  const addToCart = (product: Product, size: number, color: string) => {
    setCart(prev => {
      const existingItemIndex = prev.findIndex(item => 
        item.product.id === product.id && item.size === size && item.color === color
      );

      if (existingItemIndex > -1) {
        const newCart = [...prev];
        newCart[existingItemIndex].quantity += 1;
        return newCart;
      }

      return [...prev, { product, size, color, quantity: 1 }];
    });
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bg-background min-h-screen text-white selection:bg-primary selection:text-black">
      <Navbar onNavigate={handleNavigate} cartCount={cartCount} currentPage={currentPage} />
      
      <main>
        {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} onAddToCart={addToCart} onGenerateVideo={handleGenerateVideo} videoUrl={videoUrl} isGeneratingVideo={isGeneratingVideo} />}
        {currentPage === 'shop' && <ShopPage onNavigate={handleNavigate} onAddToCart={addToCart} />}
        {currentPage === 'detail' && selectedProductId && (
          <ProductDetailPage productId={selectedProductId} onNavigate={handleNavigate} onAddToCart={addToCart} />
        )}
        {currentPage === 'checkout' && <CheckoutPage onNavigate={handleNavigate} cart={cart} onRemoveItem={removeFromCart} />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'stores' && <StoresPage />}
        {currentPage === 'profile' && <ProfilePage />}
        {currentPage === 'privacy' && <LegalPage title="Privacy Protocol" />}
        {currentPage === 'terms' && <LegalPage title="Velocity Terms" />}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Video Generation Overlay */}
      <AnimatePresence>
        {isGeneratingVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6"
          >
            <div className="relative w-32 h-32 mb-12">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-primary/20 rounded-full"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border-4 border-primary/40 border-dashed rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
              </div>
            </div>
            <h2 className="font-headline text-3xl font-black italic uppercase tracking-tighter mb-4 text-white text-center">
              Generating <span className="text-primary">Cinematic</span> Velocity
            </h2>
            <p className="font-mono text-primary text-xs uppercase tracking-[0.3em] animate-pulse">
              {generationStep}
            </p>
            <div className="mt-12 max-w-md text-center">
              <p className="text-white/40 text-[10px] uppercase tracking-widest leading-relaxed">
                Our neural engines are synthesizing a 4K cinematic sequence of the Rocket propulsion system in action. This process takes a few moments to ensure maximum fidelity.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Player Modal */}
      <AnimatePresence>
        {videoUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12"
          >
            <div className="relative w-full max-w-6xl aspect-video bg-surface-container-highest shadow-[0_0_100px_rgba(255,141,141,0.2)]">
              <button 
                onClick={() => setVideoUrl(null)}
                className="absolute -top-16 right-0 text-white hover:text-primary transition-colors flex items-center gap-2 uppercase tracking-widest text-xs font-bold"
              >
                Close Manifest <X className="w-6 h-6" />
              </button>
              <video 
                src={videoUrl} 
                autoPlay 
                loop 
                controls
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-primary font-mono text-[10px] uppercase tracking-[0.4em] mb-2 block">Cinematic Sequence // 001</span>
                    <h3 className="text-white font-headline text-3xl font-black italic uppercase tracking-tighter">KINETIC PROPULSION IN ACTION</h3>
                  </div>
                  <div className="text-right hidden md:block">
                    <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest">Resolution: 1080p High Fidelity</p>
                    <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest">Frame Rate: 60 FPS Cinematic</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
