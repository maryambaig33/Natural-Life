import React, { useState, useMemo } from 'react';
import { Menu, ShoppingCart, Search, Sparkles } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, StylistResponse } from './types';
import { ProductCard } from './components/ProductCard';
import { StylistChat } from './components/StylistChat';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState<StylistResponse | null>(null);

  // Handle Stylist Recommendations
  const handleRecommendations = (response: StylistResponse) => {
    setAiRecommendations(response);
  };

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS;

    // 1. Filter by Category
    if (activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    // 2. Sort by AI Recommendation if present
    if (aiRecommendations) {
      const recommendedIds = aiRecommendations.recommendations.map(r => r.productId);
      
      // Split into recommended and others
      const recommended = filtered.filter(p => recommendedIds.includes(p.id));
      const others = filtered.filter(p => !recommendedIds.includes(p.id));
      
      // Return recommended first
      return [...recommended, ...others];
    }

    return filtered;
  }, [activeCategory, aiRecommendations]);

  const clearRecommendations = () => {
    setAiRecommendations(null);
  };

  return (
    <div className="min-h-screen font-sans text-natural-800 bg-natural-50 selection:bg-sage-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-natural-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-2 -ml-2 hover:bg-natural-100 rounded-full transition-colors lg:hidden">
              <Menu size={24} className="text-natural-700" />
            </button>
            <a href="#" className="text-2xl font-serif font-bold text-natural-900 tracking-tight" onClick={() => {setActiveCategory('All'); clearRecommendations();}}>
              Natural Vibes
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-8 font-medium text-natural-600">
            {['New', 'Sweaters', 'Jackets', 'Dresses', 'Home'].map(item => (
              <a key={item} href="#" className="hover:text-sage-600 transition-colors relative group">
                {item}
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-sage-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="p-2 hover:bg-natural-100 rounded-full transition-colors text-natural-600">
              <Search size={20} />
            </button>
            <button className="p-2 hover:bg-natural-100 rounded-full transition-colors text-natural-600 relative">
              <ShoppingCart size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-sage-500 rounded-full animate-pulse"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {!aiRecommendations && (
        <div className="relative h-[40vh] sm:h-[50vh] bg-natural-200 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://picsum.photos/seed/bohohero/1920/1080" 
              alt="Cozy Boho Fashion" 
              className="w-full h-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-natural-900/40 to-transparent mix-blend-multiply"></div>
          </div>
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-xl space-y-4 animate-[fadeInUp_0.8s_ease-out]">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest border border-white/30 rounded-full">
                  New Collection
                </span>
                <h1 className="text-5xl sm:text-6xl font-serif font-medium text-white leading-tight">
                  Wrap Yourself in <br/><span className="italic">Comfort</span>
                </h1>
                <p className="text-lg text-natural-100 max-w-md leading-relaxed">
                  Discover our hand-picked collection of cozy knits and vintage-inspired jackets designed for the free spirit.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Filter & Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar w-full sm:w-auto">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-natural-800 text-white shadow-md' 
                    : 'bg-white border border-natural-200 text-natural-600 hover:bg-natural-100 hover:border-natural-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* AI Trigger Button */}
          <button 
            onClick={() => setIsStylistOpen(true)}
            className="group flex items-center gap-2 pl-4 pr-5 py-2.5 bg-gradient-to-r from-sage-500 to-sage-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <Sparkles size={18} className="animate-pulse" />
            <span className="font-medium text-sm">Ask Sunny (AI Stylist)</span>
          </button>
        </div>

        {/* AI Results Banner */}
        {aiRecommendations && (
          <div className="mb-10 bg-sage-50 border border-sage-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start gap-4 relative overflow-hidden animate-[fadeIn_0.5s_ease-out]">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-sage-200 rounded-full opacity-50 blur-3xl"></div>
            <div className="bg-white p-3 rounded-full shadow-sm z-10">
              <Sparkles className="text-sage-600" size={24} />
            </div>
            <div className="z-10 flex-1">
              <h2 className="text-lg font-serif font-bold text-natural-800 mb-1">Sunny's Picks for You</h2>
              <p className="text-natural-600 leading-relaxed">{aiRecommendations.stylistComment}</p>
            </div>
             <button 
              onClick={clearRecommendations}
              className="z-10 text-xs text-natural-500 underline hover:text-natural-800 transition-colors mt-2 sm:mt-0"
            >
              Clear Picks
            </button>
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {filteredProducts.map(product => {
            const rec = aiRecommendations?.recommendations.find(r => r.productId === product.id);
            return (
              <ProductCard 
                key={product.id} 
                product={product} 
                aiReasoning={rec?.reasoning}
              />
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-natural-400 font-serif text-xl">No treasures found in this category.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-natural-100 border-t border-natural-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
             <div>
               <h3 className="font-serif font-bold text-lg text-natural-900 mb-4">Natural Vibes</h3>
               <p className="text-sm text-natural-600 leading-relaxed">
                 Embrace the journey. Live happy. Dress freely. We believe in clothes that tell a story and make you feel at home, wherever you are.
               </p>
             </div>
             <div>
               <h3 className="font-serif font-bold text-lg text-natural-900 mb-4">Helpful Links</h3>
               <ul className="space-y-2 text-sm text-natural-600">
                 <li><a href="#" className="hover:text-sage-600">Returns & Exchanges</a></li>
                 <li><a href="#" className="hover:text-sage-600">Size Guide</a></li>
                 <li><a href="#" className="hover:text-sage-600">Shipping Info</a></li>
                 <li><a href="#" className="hover:text-sage-600">Contact Us</a></li>
               </ul>
             </div>
             <div>
                <h3 className="font-serif font-bold text-lg text-natural-900 mb-4">Stay in the Loop</h3>
                <div className="flex max-w-xs mx-auto md:mx-0">
                  <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2 rounded-l-lg border border-r-0 border-natural-300 focus:outline-none focus:border-sage-500 bg-white" />
                  <button className="px-4 py-2 bg-sage-600 text-white rounded-r-lg hover:bg-sage-500 transition-colors">Join</button>
                </div>
             </div>
          </div>
          <div className="border-t border-natural-200 mt-12 pt-8 text-center text-xs text-natural-500">
            © {new Date().getFullYear()} Natural Vibes. All rights reserved. Designed with ❤️ and AI.
          </div>
        </div>
      </footer>

      {/* AI Stylist Modal */}
      <StylistChat 
        isOpen={isStylistOpen} 
        onClose={() => setIsStylistOpen(false)} 
        onRecommend={handleRecommendations}
      />
    </div>
  );
};

export default App;