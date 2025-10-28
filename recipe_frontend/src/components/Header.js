import React from 'react';

/**
 * Header with brand, theme toggle, and add recipe action.
 * Applies Ocean Professional styling via classes from App.css.
 */
// PUBLIC_INTERFACE
export default function Header({ theme, onToggleTheme, onAddClick }) {
  /** Header Component */
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-mark" />
          <div>
            <div className="brand-title">Recipe Explorer</div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>Discover and share great recipes</div>
          </div>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title="Toggle Theme"
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
          <button className="btn btn-primary" onClick={onAddClick}>
            + Add Recipe
          </button>
        </div>
      </div>
    </header>
  );
}
