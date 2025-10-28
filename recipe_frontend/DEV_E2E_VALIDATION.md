End-to-end validation checklist (Frontend perspective)

Config:
- Ensure backend is running on http://localhost:3001.
- Optionally create .env:
  REACT_APP_API_BASE_URL=http://localhost:3001

Run:
- npm install
- npm start (serves at http://localhost:3000)

Validate:
- List loads seed recipes (Pancakes, Carbonara, etc.).
- Search "pasta" returns Carbonara.
- Filter Category "Dessert" narrows results.
- Add Recipe creates a new item and refreshes page 1.

If anything fails:
- Check browser network panel for 4xx/5xx and CORS.
- Confirm backend CORS ALLOW_ORIGINS includes http://localhost:3000.
- Confirm API endpoints:
  GET /recipes
  GET /recipes/:id
  POST /recipes (JSON body per RecipeCreate schema)
