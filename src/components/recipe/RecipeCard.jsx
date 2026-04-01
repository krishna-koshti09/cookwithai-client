import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, ChefHat, ChevronRight } from 'lucide-react';
import RecipeModal from './RecipeModal';

const RecipeCard = ({ recipe }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!recipe) return null;

  // Handle both title and recipe_name fields
  const recipeName = recipe.title || recipe.recipe_name || 'Unknown Recipe';
  const prepTime = recipe.prepTime || recipe.prep_time || 15;
  const calories = recipe.calories || 350;
  const difficulty = recipe.difficulty || 'Easy';
  const macros = recipe.macros || { protein: 20, carbs: 35, fat: 12 };

  return (
    <>
      <RecipeModal 
        recipe={recipe} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl bg-[#121212]/60 backdrop-blur-xl border border-white/10 shadow-2xl group max-w-sm w-full mx-auto"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF4D00] to-orange-400 opacity-80" />
      
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2 tracking-tight line-clamp-2">
          {recipeName}
        </h3>
        
        <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
          <div className="flex items-center gap-1.5">
            <Clock size={16} className="text-[#FF4D00]" />
            <span>{prepTime} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Flame size={16} className="text-[#FF4D00]" />
            <span>{calories} kcal</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ChefHat size={16} className="text-[#FF4D00]" />
            <span>{difficulty}</span>
          </div>
        </div>

        <div className="mb-8">
          <h4 className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3">Macros</h4>
          <div className="flex justify-between gap-3">
            {macros && Object.entries(macros).map(([key, value]) => (
              <div key={key} className="bg-white/5 rounded-xl px-2 py-3 flex-1 text-center border border-white/5 shadow-inner">
                <div className="text-[#FF4D00] font-bold text-lg mb-0.5">{value}g</div>
                <div className="text-gray-500 text-[10px] uppercase tracking-wider">{key}</div>
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full py-3.5 px-4 bg-white/5 hover:bg-[#FF4D00] text-white rounded-xl transition-all duration-300 flex items-center justify-between group-hover:shadow-[0_0_20px_rgba(255,77,0,0.3)] border border-white/5 hover:border-transparent"
        >
          <span className="font-medium text-sm tracking-wide">View Recipe Steps</span>
          <ChevronRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
    </>
  );
};

export default RecipeCard;
