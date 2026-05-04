# Quick Start - ParsvaLearn

## Get it running in 2 minutes

### Step 1: Install
```bash
npm install
```

### Step 2: Run
```bash
npm run dev
```

### Step 3: Open Browser
Go to **http://localhost:3000** (or 3001 if 3000 is busy)

---

## Common Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start dev server (http://localhost:3000) |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run format` | Fix code formatting |
| `npm run lint` | Check for errors |

---

## Project Info

- **Framework:** Next.js 15
- **Language:** TypeScript + React 19
- **Styling:** Tailwind CSS 4
- **Pages:** 27 (home, about, contact + 22 products)

---

## Available Pages

- Home: `/`
- About: `/about`
- Contact: `/contact`
- Products: `/[product-name]` (e.g., `/o-ring`, `/rubber-profile`)

---

## Quick Fixes

**Port already in use?**
- Dev server will auto-use port 3001

**Changes not showing?**
- Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)

**Broken after changes?**
- Stop server: `Ctrl+C`
- Clear cache: `rm -rf .next`
- Restart: `npm run dev`

---

## File Locations

| What | Where |
|------|-------|
| Home page | `app/page.tsx` |
| Header/Footer | `src/components/site/` |
| Styles | `app/globals.css` |
| Images | `src/assets/` |
| Components | `src/components/ui/` |
| Data | `src/lib/` |

---

## Need Help?

See **SETUP.md** for detailed instructions and troubleshooting.

---

**Happy coding! 🚀**
