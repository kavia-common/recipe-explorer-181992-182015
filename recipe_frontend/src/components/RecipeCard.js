import React from 'react';

// PUBLIC_INTERFACE
export default function RecipeCard({ recipe, onClick }) {
  /** Displays brief info for a recipe. */
  const { id, title, category, total_time, tags = [] } = recipe;
  return (
    <article className="card" onClick={() => onClick(id)} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick(id); }}>
      <div className="card-media" aria-hidden="true" />
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <div className="card-meta">
          {category && <span className="badge">{category}</span>}
          {typeof total_time !== 'undefined' && total_time !== null && (
            <span aria-label="Total time" title="Total time">{total_time} min</span>
          )}
        </div>
        {tags?.length > 0 && (
          <div className="card-meta" style={{ marginTop: 8, flexWrap: 'wrap' }}>
            {tags.slice(0, 4).map((t) => (
              <span key={t} className="chip" style={{ background: 'transparent' }}>{t}</span>
            ))}
            {tags.length > 4 && <span className="chip">+{tags.length - 4}</span>}
          </div>
        )}
      </div>
    </article>
  );
}
