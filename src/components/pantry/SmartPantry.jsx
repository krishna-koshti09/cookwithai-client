import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Search, Sparkles } from 'lucide-react';

const SmartPantry = ({ onGenerateRecipe, isGenerating }) => {
  const [ingredients, setIngredients] = useState(['Chicken Breast', 'Olive Oil', 'Garlic', 'Rosemary']);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !ingredients.includes(inputValue.trim())) {
      setIngredients([...ingredients, inputValue.trim()]);
      setInputValue('');
    }
  };

  const handleRemove = (itemToRemove) => {
    setIngredients(ingredients.filter(item => item !== itemToRemove));
  };

  return (
    <div className="bg-[#121212]/40 backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8 max-w-2xl w-full mx-auto shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-[#FF4D00]/10 rounded-lg">
          <Search className="text-[#FF4D00]" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Smart Pantry</h2>
          <p className="text-gray-400 text-sm">Add ingredients to discover your next meal</p>
        </div>
      </div>

      <form onSubmit={handleAdd} className="relative mb-8">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="e.g., Cherry Tomatoes, Spinach..."
          className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-5 pr-14 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/50 transition-all font-medium"
        />
        <button
          type="submit"
          className="absolute right-2 top-2 bottom-2 aspect-square bg-[#FF4D00] hover:bg-orange-500 text-white rounded-lg flex items-center justify-center transition-colors shadow-lg shadow-[#FF4D00]/20"
        >
          <Plus size={20} />
        </button>
      </form>

      <div className="mb-10">
        <h3 className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-4">Your Ingredients ({ingredients.length})</h3>
        <div className="flex flex-wrap gap-2">
          <AnimatePresence>
            {ingredients.map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                layout
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-colors group"
              >
                <span className="text-gray-200 text-sm font-medium">{item}</span>
                <button
                  onClick={() => handleRemove(item)}
                  className="text-gray-500 hover:text-[#FF4D00] transition-colors p-0.5 rounded-full"
                >
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {ingredients.length === 0 && (
            <p className="text-gray-500 text-sm italic w-full text-center py-4">Your pantry is empty. Add some ingredients to start cooking!</p>
          )}
        </div>
      </div>

      <button
        onClick={() => onGenerateRecipe(ingredients)}
        disabled={ingredients.length === 0 || isGenerating}
        className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-[#FF4D00] to-orange-500 p-[1px] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors duration-300" />
        <div className="relative bg-[#FF4D00] hover:bg-orange-500 transition-colors px-6 py-4 rounded-xl flex items-center justify-center gap-3">
          {isGenerating ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <Sparkles size={20} className="text-white" />
            </motion.div>
          ) : (
             <Sparkles size={20} className="text-white" />
          )}
          <span className="font-bold text-white tracking-wide">
            {isGenerating ? 'Crafting Recipe...' : 'Generate Recipe'}
          </span>
        </div>
      </button>
    </div>
  );
};

export default SmartPantry;
