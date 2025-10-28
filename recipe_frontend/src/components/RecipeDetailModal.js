import React from 'react';

// PUBLIC_INTERFACE
export default function RecipeDetailModal({ isOpen, recipe, onClose }) {
  /** Modal showing full recipe detail */
  if (!isOpen || !recipe) return null;
  // Backend schema uses ingredients: [{name, quantity?, unit?}] and steps: [{order, instruction}]
  const { title, description, ingredients = [], steps = [], category, tags = [] } = recipe;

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
                {ingredients.map((ing, idx) => {
                  const parts = [ing.name].filter(Boolean);
                  const qty = typeof ing.quantity !== 'undefined' && ing.quantity !== null ? ing.quantity : null;
                  const unit = ing.unit || null;
                  const meta = [qty, unit].filter(Boolean).join(' ');
                  return <li key={idx}>{parts.join(' ')} {meta ? `(${meta})` : ''}</li>;
                })}
              </ul>
            </>
          )}
          {steps?.length > 0 && (
            <>
              <h4>Instructions</h4>
              <ol>
                {steps
                  .slice()
                  .sort((a, b) => (a.order || 0) - (b.order || 0))
                  .map((step, idx) => <li key={idx}>{step.instruction}</li>)}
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
