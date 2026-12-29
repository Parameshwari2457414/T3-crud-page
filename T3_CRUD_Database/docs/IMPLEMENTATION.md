# Implementation Notes

## Objective
T3 · CRUD business module with data persistence

## Structure
- `server.js` — Node.js built-in HTTP server and API routes.
- `public/index.html` — page structure.
- `public/style.css` — responsive styling.
- `public/app.js` — browser-side behaviour and API calls.

## Test checklist
- Start the server and open the local URL.
- Test each visible action and verify the displayed result.
- Refresh the page and check expected persistence (where implemented).
- Resize the browser to mobile width.
- Check the terminal for errors.

SQLite is provided by Node.js built-in `node:sqlite`; no native npm add-on is needed. The database file `megsyra.db` is created automatically.
