import React, { useState } from 'react';

// PUBLIC_INTERFACE
export default function SearchBar({ searchText, setSearchText, category, setCategory, tags, setTags }) {
  /** Search & Filters panel with category and tag chips input */
  const [tagInput, setTagInput] = useState('');

  const onTagKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = tagInput.trim();
      if (val && !tags.includes(val)) {
        setTags([...tags, val]);
      }
      setTagInput('');
    }
  };

  const removeTag = (t) => setTags(tags.filter(x => x !== t));

  return (
    <section className="search-panel">
      <div className="search-row">
        <div className="search-input">
          <input
            type="text"
            placeholder="Search recipes (e.g., pasta, vegan, quick)..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            aria-label="Search recipes"
          />
        </div>
        <div className="select">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Dessert">Dessert</option>
            <option value="Snack">Snack</option>
            <option value="Beverage">Beverage</option>
          </select>
        </div>
        <div>
          <div className="tags-input">
            <input
              type="text"
              placeholder="Add tag and press Enter"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={onTagKeyDown}
              aria-label="Add a tag"
            />
          </div>
          {tags.length > 0 && (
            <div className="tag-chips" style={{ marginTop: 8 }}>
              {tags.map(t => (
                <span key={t} className="chip">
                  {t}
                  <span className="remove" onClick={() => removeTag(t)} title="Remove tag">×</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
