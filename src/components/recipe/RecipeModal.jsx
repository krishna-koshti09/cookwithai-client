import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Flame, ChefHat } from 'lucide-react';

const RecipeModal = ({ recipe, isOpen, onClose }) => {
  if (!recipe) return null;

  // Handle both field naming conventions
  const recipeName = recipe.title || recipe.recipe_name || 'Unknown Recipe';
  const prepTime = recipe.prepTime || recipe.prep_time || 15;
  const calories = recipe.calories || 350;
  const difficulty = recipe.difficulty || 'Easy';
  const macros = recipe.macros || { protein: 20, carbs: 35, fat: 12 };
  const ingredients = recipe.ingredients || [];
  const steps = recipe.steps || recipe.instructions || [];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-[#121212] border border-white/10 rounded-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-white/10">
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-white mb-3">{recipeName}</h2>
                <div className="flex items-center gap-4 text-gray-400 text-sm">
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
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <X className="text-gray-400 hover:text-white" size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-4xl mx-auto space-y-8">
                {/* Macros */}
                {macros && (
                  <div>
                    <h3 className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3">
                      Nutritional Information
                    </h3>
                    <div className="flex gap-4">
                      {Object.entries(macros).map(([key, value]) => (
                        <div
                          key={key}
                          className="bg-white/5 rounded-xl px-4 py-3 flex-1 text-center border border-white/5"
                        >
                          <div className="text-[#FF4D00] font-bold text-xl mb-1">{value}g</div>
                          <div className="text-gray-500 text-xs uppercase tracking-wider">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ingredients */}
                <div>
                  <h3 className="text-white text-xl font-bold mb-4">Ingredients</h3>
                  <ul className="space-y-2">
                    {ingredients && ingredients.length > 0 ? (
                      ingredients.map((ingredient, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-gray-300 bg-white/5 p-3 rounded-lg"
                        >
                          <span className="text-[#FF4D00] font-bold mt-0.5">•</span>
                          <span>{typeof ingredient === 'string' ? ingredient : JSON.stringify(ingredient)}</span>
                        </li>
                      ))
                    ) : (
                      <p className="text-gray-400">No ingredients listed</p>
                    )}
                  </ul>
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="text-white text-xl font-bold mb-4">Instructions</h3>
                  <ol className="space-y-4">
                    {steps && steps.length > 0 ? (
                      steps.map((step, index) => (
                        <li key={index} className="flex gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#FF4D00] rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {step.step ? step.step : index + 1}
                          </div>
                          <p className="text-gray-300 flex-1 pt-1">
                            {step.description ? step.description : (typeof step === 'string' ? step : JSON.stringify(step))}
                          </p>
                        </li>
                      ))
                    ) : (
                      <p className="text-gray-400">No instructions available</p>
                    )}
                  </ol>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default RecipeModal;
