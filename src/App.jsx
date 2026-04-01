import React, { useState } from 'react';
import { ChefHat, Github } from 'lucide-react';
import SmartPantry from './components/pantry/SmartPantry';
import RecipeCard from './components/recipe/RecipeCard';
import { recipeAPI } from './services/api';

function App() {
  const [recipe, setRecipe] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateRecipe = async (ingredients) => {
    if (!ingredients || ingredients.length === 0) {
      setError("Please add at least one ingredient");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setRecipe(null);
    
    try {
      const response = await recipeAPI.generateRecipe(ingredients);
      
      if (response.success) {
        setRecipe(response.data);
      } else {
        setError("Failed to generate recipe.");
      }
    } catch (err) {
      console.error("Error generating recipe:", err);
      const errorMessage = err.response?.data?.error || 
                          err.message || 
                          "We encountered an issue communicating with the AI. Please try again.";
      setError(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col selection:bg-[#FF4D00]/30 selection:text-[#FF4D00]">
      {/* Background ambient glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#FF4D00]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-orange-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 border-b border-white/5 bg-[#121212]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-[#FF4D00] p-1.5 rounded-lg group-hover:scale-105 transition-transform">
              <ChefHat className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-gray-200 transition-colors">
              FlavorMind<span className="text-[#FF4D00]">AI</span>
            </span>
          </div>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
             <Github size={20} />
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center justify-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              Your Personal AI <br className="md:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D00] to-orange-400">Head Chef</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Enter the ingredients you have on hand, and let our advanced Gemini AI models craft the perfect recipe tailored for you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Input */}
            <div className="lg:col-span-5 lg:col-start-2">
              <SmartPantry onGenerateRecipe={handleGenerateRecipe} isGenerating={isGenerating} />
              
              {error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
                  {error}
                </div>
              )}
            </div>

            {/* Right Column: Output */}
            <div className="lg:col-span-5 flex justify-center items-center min-h-[400px]">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center text-gray-400">
                   <div className="w-16 h-16 border-4 border-white/5 border-t-[#FF4D00] rounded-full animate-spin mb-4" />
                   <p className="animate-pulse">Curating flavors...</p>
                </div>
              ) : recipe ? (
                <RecipeCard recipe={recipe} />
              ) : (
                <div className="text-center p-8 border border-white/5 border-dashed rounded-2xl w-full max-w-sm">
                  <ChefHat className="mx-auto text-gray-600 mb-3" size={48} />
                  <p className="text-gray-500 text-sm">Your generated recipe will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 py-6 border-t border-white/5 text-center text-sm text-gray-500">
        <p>Built with React, Express, MongoDB & Google Gemini AI</p>
      </footer>
    </div>
  );
}

export default App;
