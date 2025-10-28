import React from 'react';

// PUBLIC_INTERFACE
export default function RecipeDetailModal({ isOpen, recipe, onClose }) {
  /** Modal showing full recipe detail */
  if (!isOpen || !recipe) return null;
  const { title, description, ingredients = [], instructions = [], category, total_time, tags = [] } = recipe;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button className="btn" onClick={onClose} aria-label="Close detail">Close</button>
        </div>
        <div className="modal-body">
          <div className="card-meta" style={{ marginBottom: 10 }}>
            {category && <span className="badge">{category}</span>}
            {typeof total_time !== 'undefined' && total_time !== null && (
              <span>{total_time} min</span>
            )}
            {tags?.length > 0 && (
              <div className="tag-chips" style={{ marginLeft: 'auto' }}>
                {tags.map(t => <span key={t} className="chip">{t}</span>)}
              </div>
            )}
          </div>
          {description && <p style={{ color: 'var(--muted)' }}>{description}</p>}
          {ingredients?.length > 0 && (
            <>
              <h4>Ingredients</h4>
              <ul>
                {ingredients.map((ing, idx) => <li key={idx}>{ing}</li>)}
              </ul>
            </>
          )}
          {instructions?.length > 0 && (
            <>
              <h4>Instructions</h4>
              <ol>
                {instructions.map((step, idx) => <li key={idx}>{step}</li>)}
              </ol>
            </>
          )}
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
