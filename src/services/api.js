import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message);
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export const recipeAPI = {
  generateRecipe: async (ingredients) => {
    const response = await api.post('/recipes/generate', { ingredients });
    return response.data;
  },
  getCuratedRecipes: async () => {
    const response = await api.get('/recipes/curated');
    return response.data;
  },
  getCuratedRecipeById: async (id) => {
    const response = await api.get(`/recipes/curated/${id}`);
    return response.data;
  },
  getRandomCuratedRecipe: async () => {
    const allRecipes = await api.get('/recipes/curated');
    const recipes = allRecipes.data.data;
    return {
      success: true,
      data: recipes[Math.floor(Math.random() * recipes.length)],
      source: 'curated'
    };
  }
};

export default api;
