/**
 * Backend base URL:
 * - Set REACT_APP_API_BASE_URL in environment for production/dev overrides.
 * - Defaults to http://localhost:3001 for local FastAPI.
 */
const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';

/**
 * Build query string from params object
 */
function toQuery(params = {}) {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    if (Array.isArray(v)) {
      v.forEach((item) => q.append(k, item));
    } else {
      q.set(k, v);
    }
  });
  const s = q.toString();
  return s ? `?${s}` : '';
}

// PUBLIC_INTERFACE
export async function apiGetRecipes(params = {}) {
  /** Fetch recipes with optional search and filter params. Returns {items, total}. */
  const res = await fetch(`${BASE_URL}/recipes${toQuery(params)}`);
  if (!res.ok) throw new Error(`GET /recipes failed: ${res.status}`);
  return res.json();
}

// PUBLIC_INTERFACE
export async function apiGetRecipeById(id) {
  /** Fetch a single recipe by ID. */
  const res = await fetch(`${BASE_URL}/recipes/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error(`GET /recipes/${id} failed: ${res.status}`);
  return res.json();
}

// PUBLIC_INTERFACE
export async function apiCreateRecipe(body) {
  /** Create a new recipe. */
  const res = await fetch(`${BASE_URL}/recipes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`POST /recipes failed: ${res.status}`);
  return res.json();
}

export default {
  apiGetRecipes,
  apiGetRecipeById,
  apiCreateRecipe,
};
