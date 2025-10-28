import { useCallback, useState } from 'react';
import { apiGetRecipes, apiGetRecipeById, apiCreateRecipe } from '../api/client';

// PUBLIC_INTERFACE
export default function useRecipes() {
  /** Hook to manage recipes list, loading, error, and CRUD operations. */
  const [recipes, setRecipes] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRecipes = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiGetRecipes(params);
      // Expecting { items: Recipe[], total: number }
      setRecipes(Array.isArray(data.items) ? data.items : Array.isArray(data) ? data : []);
      setTotal(typeof data.total === 'number' ? data.total : (Array.isArray(data.items) ? data.items.length : (Array.isArray(data) ? data.length : 0)));
    } catch (e) {
      setError(e.message || 'Failed to fetch');
      setRecipes([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRecipeById = useCallback(async (id) => {
    setError(null);
    try {
      return await apiGetRecipeById(id);
    } catch (e) {
      setError(e.message || 'Failed to fetch recipe');
      throw e;
    }
  }, []);

  const addRecipe = useCallback(async (payload) => {
    setError(null);
    try {
      const created = await apiCreateRecipe(payload);
      // Optimistically append to list if on first page
      setRecipes((prev) => [created, ...prev]);
      setTotal((t) => t + 1);
      return created;
    } catch (e) {
      setError(e.message || 'Failed to create recipe');
      return null;
    }
  }, []);

  return {
    recipes,
    total,
    loading,
    error,
    fetchRecipes,
    fetchRecipeById,
    addRecipe,
  };
}
