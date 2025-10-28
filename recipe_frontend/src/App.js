import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import './index.css';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import RecipeList from './components/RecipeList';
import RecipeDetailModal from './components/RecipeDetailModal';
import RecipeFormModal from './components/RecipeFormModal';
import useRecipes from './hooks/useRecipes';

// PUBLIC_INTERFACE
function App() {
  /**
   * App state for theme, selections, filters and pagination
   * Also delegates data fetching/mutations to useRecipes hook.
   */
  const [theme, setTheme] = useState('light');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const { recipes, total, loading, error, fetchRecipes, fetchRecipeById, addRecipe } = useRecipes();

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Fetch recipes on filter/pagination change
  useEffect(() => {
    fetchRecipes({ q: searchText, category, tags, page, page_size: pageSize });
  }, [searchText, category, tags, page, pageSize, fetchRecipes]);

  // PUBLIC_INTERFACE
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const onCardClick = async (id) => {
    try {
      const full = await fetchRecipeById(id);
      setSelectedRecipe(full);
    } catch (e) {
      // Error handled in hook; keep UI stable
    }
  };

  const onCloseDetail = () => setSelectedRecipe(null);

  const onOpenAdd = () => setIsAddOpen(true);
  const onCloseAdd = () => setIsAddOpen(false);

  const onSubmitAdd = async (data) => {
    const created = await addRecipe(data);
    if (created) {
      // After successful creation, refresh first page with current filters
      setPage(1);
      fetchRecipes({ q: searchText, category, tags, page: 1, page_size: pageSize });
      setIsAddOpen(false);
    }
  };

  const totalPages = useMemo(() => {
    if (!total) return 1;
    return Math.max(1, Math.ceil(total / pageSize));
  }, [total, pageSize]);

  const goPrev = () => setPage(p => Math.max(1, p - 1));
  const goNext = () => setPage(p => Math.min(totalPages, p + 1));

  return (
    <div className="App" style={{ background: 'var(--background)', minHeight: '100vh' }}>
      <div className="app-shell">
        <Header theme={theme} onToggleTheme={toggleTheme} onAddClick={onOpenAdd} />
        <main className="container">
          <SearchBar
            searchText={searchText}
            setSearchText={(t) => { setSearchText(t); setPage(1); }}
            category={category}
            setCategory={(c) => { setCategory(c); setPage(1); }}
            tags={tags}
            setTags={(tg) => { setTags(tg); setPage(1); }}
          />

          {loading && (
            <div className="state state-loading">
              <div className="spinner" />
              <p>Loading recipes...</p>
            </div>
          )}

          {error && !loading && (
            <div className="state state-error">
              <p>We ran into an issue loading recipes.</p>
              <code>{String(error)}</code>
            </div>
          )}

          {!loading && !error && recipes.length === 0 && (
            <div className="state state-empty">
              <p>No recipes found. Try adjusting your search or filters.</p>
            </div>
          )}

          {!loading && !error && recipes.length > 0 && (
            <>
              <RecipeList recipes={recipes} onCardClick={onCardClick} />
              <div className="pagination">
                <button className="btn" onClick={goPrev} disabled={page <= 1}>Prev</button>
                <span className="page-indicator">Page {page} of {totalPages}</span>
                <button className="btn" onClick={goNext} disabled={page >= totalPages}>Next</button>
              </div>
            </>
          )}
        </main>
      </div>

      <RecipeDetailModal
        isOpen={!!selectedRecipe}
        recipe={selectedRecipe}
        onClose={onCloseDetail}
      />

      <RecipeFormModal
        isOpen={isAddOpen}
        onClose={onCloseAdd}
        onSubmit={onSubmitAdd}
      />
    </div>
  );
}

export default App;
