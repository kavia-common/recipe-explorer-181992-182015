import React from 'react';
import RecipeCard from './RecipeCard';

// PUBLIC_INTERFACE
export default function RecipeList({ recipes, onCardClick }) {
  /** Grid list for recipes */
  return (
    <section className="grid" aria-live="polite">
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} onClick={onCardClick} />
      ))}
    </section>
  );
}
