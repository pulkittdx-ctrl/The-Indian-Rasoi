import React, { useState, useEffect } from 'react';
import { Search, Clock, Utensils, Info, ChevronRight, Leaf, Flame, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Recipe } from './types';
import { searchRecipes, getFeaturedRecipes } from './services/gemini';

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    loadFeatured();
  }, []);

  const loadFeatured = async () => {
    setLoading(true);
    const featured = await getFeaturedRecipes();
    setRecipes(featured);
    setLoading(false);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    const results = await searchRecipes(searchQuery);
    setRecipes(results);
    setIsSearching(false);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=2000" 
            alt="Indian Spices" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="serif text-6xl md:text-8xl text-white mb-6 font-light"
          >
            The Indian Rasoi
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-lg md:text-xl mb-10 font-light tracking-wide"
          >
            Discover the soul of authentic Indian cuisine
          </motion.p>
          
          <motion.form 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            onSubmit={handleSearch}
            className="relative max-w-xl mx-auto"
          >
            <input 
              type="text" 
              placeholder="Search for recipes (e.g. Paneer, Biryani, Dosa)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 backdrop-blur-md border border-white/30 rounded-full py-4 px-8 pr-16 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
            <button 
              type="submit"
              disabled={isSearching}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-warm-accent p-3 rounded-full hover:bg-opacity-90 transition-all disabled:opacity-50"
            >
              {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
            </button>
          </motion.form>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 mt-16">
        <div className="flex items-baseline justify-between mb-10 border-b border-warm-accent/10 pb-4">
          <h2 className="serif text-4xl font-light">
            {searchQuery ? `Results for "${searchQuery}"` : "Featured Recipes"}
          </h2>
          {searchQuery && (
            <button 
              onClick={() => { setSearchQuery(''); loadFeatured(); }}
              className="text-sm uppercase tracking-widest text-warm-accent hover:underline"
            >
              Clear Search
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-warm-accent mb-4" />
            <p className="text-warm-accent/60 italic">Gathering spices and secrets...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedRecipe(recipe)}
                className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-warm-accent/5"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${recipe.id}/800/600`} 
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    {recipe.isGlutenFree && (
                      <span className="bg-green-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                        Gluten Free
                      </span>
                    )}
                    <span className="bg-warm-accent/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-warm-accent/60 uppercase tracking-widest mb-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {recipe.prepTime}</span>
                    <span className="flex items-center gap-1"><Utensils className="w-3 h-3" /> {recipe.category}</span>
                  </div>
                  <h3 className="serif text-2xl mb-3 group-hover:text-warm-accent transition-colors">{recipe.name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2 font-light leading-relaxed">
                    {recipe.description}
                  </p>
                  
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex gap-3">
                      <div className="text-center">
                        <p className="text-[10px] text-gray-400 uppercase">Cals</p>
                        <p className="text-xs font-semibold">{recipe.nutrition.calories}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] text-gray-400 uppercase">Protein</p>
                        <p className="text-xs font-semibold">{recipe.nutrition.protein}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-warm-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {!loading && recipes.length === 0 && (
          <div className="text-center py-20">
            <p className="serif text-2xl text-gray-400 italic">No recipes found. Try searching for something else.</p>
          </div>
        )}
      </main>

      {/* Recipe Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#fdfcf8] w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-6 right-6 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white md:text-gray-800 transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Modal Left: Image & Quick Info */}
              <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                <img 
                  src={`https://picsum.photos/seed/${selectedRecipe.id}/800/1200`} 
                  alt={selectedRecipe.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                <div className="absolute bottom-6 left-6 md:hidden">
                  <h2 className="serif text-3xl text-white">{selectedRecipe.name}</h2>
                </div>
              </div>

              {/* Modal Right: Details */}
              <div className="w-full md:w-3/5 p-8 md:p-12">
                <div className="hidden md:block mb-8">
                  <div className="flex items-center gap-4 text-xs text-warm-accent/60 uppercase tracking-widest mb-4">
                    <span>{selectedRecipe.category}</span>
                    <span>•</span>
                    <span>{selectedRecipe.difficulty}</span>
                  </div>
                  <h2 className="serif text-5xl mb-6">{selectedRecipe.name}</h2>
                  <p className="text-gray-600 italic font-light leading-relaxed">
                    "{selectedRecipe.description}"
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 bg-warm-accent/5 p-6 rounded-2xl border border-warm-accent/10">
                  <div className="flex flex-col items-center text-center">
                    <Clock className="w-5 h-5 text-warm-accent mb-2" />
                    <span className="text-[10px] uppercase text-gray-400">Prep Time</span>
                    <span className="text-sm font-medium">{selectedRecipe.prepTime}</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Flame className="w-5 h-5 text-warm-accent mb-2" />
                    <span className="text-[10px] uppercase text-gray-400">Calories</span>
                    <span className="text-sm font-medium">{selectedRecipe.nutrition.calories}</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Leaf className="w-5 h-5 text-warm-accent mb-2" />
                    <span className="text-[10px] uppercase text-gray-400">Gluten Free</span>
                    <span className="text-sm font-medium">{selectedRecipe.isGlutenFree ? 'Yes' : 'No'}</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Info className="w-5 h-5 text-warm-accent mb-2" />
                    <span className="text-[10px] uppercase text-gray-400">Servings</span>
                    <span className="text-sm font-medium">{selectedRecipe.servings}</span>
                  </div>
                </div>

                <div className="space-y-10">
                  <section>
                    <h3 className="serif text-2xl mb-4 border-b border-warm-accent/10 pb-2">Ingredients</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedRecipe.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-warm-accent mt-1.5 flex-shrink-0" />
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="serif text-2xl mb-4 border-b border-warm-accent/10 pb-2">Instructions</h3>
                    <ol className="space-y-6">
                      {selectedRecipe.instructions.map((step, i) => (
                        <li key={i} className="flex gap-6">
                          <span className="serif text-3xl text-warm-accent/20 font-bold italic leading-none">{i + 1}</span>
                          <p className="text-sm text-gray-600 leading-relaxed pt-1">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section className="bg-gray-50 p-6 rounded-2xl">
                    <h3 className="serif text-xl mb-4">Nutrition Information</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-[10px] uppercase text-gray-400">Protein</p>
                        <p className="text-sm font-medium">{selectedRecipe.nutrition.protein}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-gray-400">Carbs</p>
                        <p className="text-sm font-medium">{selectedRecipe.nutrition.carbs}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-gray-400">Fat</p>
                        <p className="text-sm font-medium">{selectedRecipe.nutrition.fat}</p>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-20 border-t border-warm-accent/10 py-12 text-center">
        <p className="serif text-2xl text-warm-accent mb-2">The Indian Rasoi</p>
        <p className="text-xs text-gray-400 uppercase tracking-widest">Authentic Indian Recipes • Gluten Info • Nutrition</p>
      </footer>
    </div>
  );
}
