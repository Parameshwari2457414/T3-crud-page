# T3 — CRUD Data Module

**Domain:** Full Stack Web Development (26T-M2-FSWD)

## Run
1. Install Node.js 22 or later. No npm packages are required.
2. Open this folder in VS Code.
3. Run `node server.js` in the terminal.
4. Open `http://localhost:4103`.
5. Stop with `Ctrl+C`.

## Validation
Run `npm test` (or `node --check server.js` and `node --check public/app.js`).

CRUD API persists records in data.json so records remain after restarting the server.

This is a learning implementation. Before public production deployment, add HTTPS, secure persistent database, robust authentication, authorization review, backups, logging, and security testing.

SQLite is provided by Node.js built-in `node:sqlite`; no native npm add-on is needed. The database file `megsyra.db` is created automatically.
