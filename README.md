# React + Vite Project

A minimal React app powered by [Vite](https://vitejs.dev/) with Hot Module Replacement (HMR) and ESLint.

---

## Requirements

- **Node.js** v14.18 or higher (v24 LTS recommended)
- **npm** v7 or higher

> This project was set up with **nvm** (Node Version Manager). If Node is not found, run:
> ```bash
> export NVM_DIR="$HOME/.nvm" && \. "$NVM_DIR/nvm.sh" && nvm use --lts
> ```

---

## How to Enable (Start) the Dev Server

```bash
npm run dev
```

The app will be available at:
- **Local:** http://localhost:5173
- **Network:** http://<your-ip>:5173

To expose on all network interfaces (accessible from other devices on the same network):

```bash
npm run dev -- --host 0.0.0.0
```

---

## How to Disable (Stop) the Dev Server

Press **Ctrl + C** in the terminal where the server is running.

If the server is running in the background, find and kill its process:

```bash
# Find the process using port 5173
lsof -ti :5173

# Kill it
kill $(lsof -ti :5173)
```

---

## Other Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check for code issues |

---

## Project Structure

```
react/
├── public/          # Static assets (favicon, etc.)
├── src/
│   ├── assets/      # Images and other assets
│   ├── App.jsx      # Main app component
│   ├── App.css      # App styles
│   ├── main.jsx     # Entry point
│   └── index.css    # Global styles
├── index.html       # HTML entry point
├── vite.config.js   # Vite configuration
├── eslint.config.js # ESLint configuration
└── package.json     # Project metadata and scripts
```

---

## Changing the Port

Edit `vite.config.js` to set a custom port:

```js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // change to any available port
  },
})
```

---

## Environment Variables

Create a `.env` file in the project root. All variables must start with `VITE_` to be exposed to the browser:

```env
VITE_API_URL=https://api.example.com
```

Access in code:

```js
const url = import.meta.env.VITE_API_URL
```

Restart the dev server after changing `.env` files.
