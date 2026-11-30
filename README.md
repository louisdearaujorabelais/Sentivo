# Sentivo — maquette (back + front séparés)

Deux terminaux :

    cd backend  && node src/main.js    # API      http://localhost:3000
    cd frontend && node server.js      # Front    http://localhost:5173

- `backend/` : API en monolithe modulaire (modules catalog, home, search dans `src/modules/`).
  Un module n'importe un autre que par son `index.js`. CORS limité à `FRONT_ORIGIN` (défaut : http://localhost:5173).
- `frontend/` : page statique ; l'URL de l'API se règle via `API` en haut du script de `index.html`.
