import React, { useState } from 'react';

// PUBLIC_INTERFACE
export default function RecipeFormModal({ isOpen, onClose, onSubmit }) {
  /** Modal form to add a new recipe */
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [totalTime, setTotalTime] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [tags, setTags] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const reset = () => {
    setTitle(''); setCategory(''); setTotalTime('');
    setDescription(''); setIngredients(''); setInstructions('');
    setTags(''); setError('');
  };

  const handleClose = () => { if (!submitting) { reset(); onClose(); } };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const payload = {
        title: title.trim(),
        category: category || undefined,
        description: description.trim() || undefined,
        // Map newline text to ingredient objects with only name
        ingredients: ingredients
          .split('\n')
          .map(s => s.trim())
          .filter(Boolean)
          .map(name => ({ name })),
        // Map instructions to steps with order and instruction
        steps: instructions
          .split('\n')
          .map(s => s.trim())
          .filter(Boolean)
          .map((instruction, idx) => ({ order: idx + 1, instruction })),
        tags: tags.split(',').map(s => s.trim()).filter(Boolean),
      };
      if (!payload.title) {
        setError('Title is required.');
        setSubmitting(false);
        return;
      }
      await onSubmit(payload);
      reset();
    } catch (err) {
      setError('Failed to create recipe.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ margin: 0 }}>Add Recipe</h3>
          <button className="btn" onClick={handleClose} disabled={submitting} aria-label="Close add recipe">Close</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div className="state state-error" style={{ marginTop: 0, padding: '10px 12px' }}>
                {error}
              </div>
            )}
            <div className="form-grid">
              <div className="form-field full">
                <label htmlFor="title">Title*</label>
                <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Creamy Garlic Pasta" />
              </div>
              <div className="form-field">
                <label htmlFor="category">Category</label>
                <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">Select</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Snack">Snack</option>
                  <option value="Beverage">Beverage</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="time">Total Time (min)</label>
                <input id="time" type="number" min="0" value={totalTime} onChange={(e) => setTotalTime(e.target.value)} placeholder="30" />
              </div>
              <div className="form-field full">
                <label htmlFor="desc">Description</label>
                <textarea id="desc" rows="2" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description..." />
              </div>
              <div className="form-field">
                <label htmlFor="ingredients">Ingredients (one per line)</label>
                <textarea id="ingredients" rows="6" value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="- 200g pasta&#10;- 2 cloves garlic" />
              </div>
              <div className="form-field">
                <label htmlFor="instructions">Instructions (one step per line)</label>
                <textarea id="instructions" rows="6" value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="1. Boil pasta&#10;2. Saute garlic..." />
              </div>
              <div className="form-field full">
                <label htmlFor="tags">Tags (comma separated)</label>
                <input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="quick, vegetarian, pasta" />
              </div>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={handleClose} disabled={submitting}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Recipe'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
