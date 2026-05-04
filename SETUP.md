# ParsvaLearn - Local Development Setup Guide

This guide will help you get the ParsvaLearn Next.js 15 application running on your local machine.

## Quick Start (5 minutes)

### 1. Prerequisites Check

Make sure you have the following installed:

```bash
# Check Node.js version (should be 18+)
node --version

# Check npm version
npm --version
```

If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/)

### 2. Install Dependencies

Open your terminal/command prompt and run:

```bash
# Navigate to project directory
cd /path/to/parshva-learn

# Install all dependencies
npm install
```

This will take 1-3 minutes depending on your internet speed.

### 3. Start Development Server

```bash
npm run dev
```

You should see output like:
```
  ▲ Next.js 15.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local
```

### 4. Open in Browser

Click the link or open your browser to: **http://localhost:3000**

Done! The website should load. Any changes you make to the code will automatically refresh in the browser.

---

## Detailed Setup Instructions

### Using Different Package Managers

#### With npm (default)
```bash
npm install
npm run dev
```

#### With pnpm (faster)
```bash
# Install pnpm first if you don't have it
npm install -g pnpm

# Then run
pnpm install
pnpm dev
```

#### With yarn
```bash
# Install yarn first if you don't have it
npm install -g yarn

# Then run
yarn install
yarn dev
```

---

## Available Scripts

Once installed, you can use these commands:

```bash
# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Format code with Prettier
npm run format

# Check for linting errors
npm run lint
```

---

## Troubleshooting

### Problem: "npm: command not found"

**Solution:** Node.js isn't installed. Download from [nodejs.org](https://nodejs.org/) and install it.

---

### Problem: "Port 3000 already in use"

**Solution:** Either:
- Stop the app using port 3000, or
- Next.js will automatically try port 3001

Check if the server started on 3001 instead in the terminal output.

---

### Problem: "Module not found" error

**Solution:** Delete `node_modules` and reinstall:

```bash
rm -rf node_modules
npm install
npm run dev
```

---

### Problem: Build fails with "error during build"

**Solution:** 

1. Clear the build cache:
```bash
rm -rf .next
```

2. Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

3. Try building again:
```bash
npm run build
```

---

### Problem: Styles not loading / CSS missing

**Solution:** This is usually a caching issue. Hard refresh your browser:
- **Windows/Linux:** `Ctrl + Shift + R`
- **Mac:** `Cmd + Shift + R`

If that doesn't work:
```bash
# Stop the dev server (Ctrl+C)
rm -rf .next
npm run dev
```

---

### Problem: Changes not reflecting in browser

**Solution:** Next.js should auto-refresh. If it doesn't:

1. Stop the dev server: `Ctrl + C`
2. Clear cache: `rm -rf .next`
3. Restart: `npm run dev`
4. Hard refresh browser: `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)

---

## Project Structure Reference

```
parshva-learn/
├── app/                          # Next.js app directory (routes)
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   ├── page.tsx                 # Home page (/)
│   ├── about/
│   │   └── page.tsx             # About page (/about)
│   ├── contact/
│   │   └── page.tsx             # Contact page (/contact)
│   └── [slug]/
│       └── page.tsx             # Product pages (/product-name)
│
├── src/
│   ├── components/
│   │   ├── site/                # Site components (Header, Footer, etc.)
│   │   └── ui/                  # UI components (Button, Card, etc.)
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Utilities and constants
│   └── assets/                  # Images
│
├── public/                      # Static files (favicon, etc.)
├── package.json                 # Project dependencies
├── next.config.ts               # Next.js configuration
├── tsconfig.json                # TypeScript configuration
└── postcss.config.mjs           # CSS processing config
```

---

## Environment Variables (Optional)

If you need to configure environment variables:

1. Create a file named `.env.local` in the project root
2. Add your variables:
```
NEXT_PUBLIC_API_URL=https://api.example.com
```

Available environment variables:
- Prefixed with `NEXT_PUBLIC_` are available in the browser
- Others are server-only

---

## Building for Production

When you're ready to deploy:

```bash
# Create production build
npm run build

# Test production build locally
npm start
```

The production build is optimized for performance and is what gets deployed to servers.

---

## Git & Version Control

To save your changes:

```bash
# Check what files changed
git status

# Stage files for commit
git add .

# Create a commit
git commit -m "Description of changes"

# Push to remote (if using GitHub/GitLab)
git push
```

---

## Performance Tips

1. **Keep .next folder small:** It's auto-generated, no need to commit it
2. **Use pnpm instead of npm:** Faster installation and better disk usage
3. **Clean cache regularly:** `rm -rf .next node_modules` when things feel slow
4. **Use Code Editor:** VS Code with Prettier extension recommended

---

## Getting Help

If you encounter issues:

1. Check the error message carefully
2. Try the troubleshooting section above
3. Clear cache and reinstall: `rm -rf .next node_modules && npm install`
4. Check if Node.js version is 18+: `node --version`
5. Restart the dev server: `Ctrl+C` then `npm run dev`

---

## Next Steps

- Explore the project in your code editor
- Open http://localhost:3000 in your browser
- Try editing `app/page.tsx` and see changes live
- Check out the different pages: /about, /contact
- Review the design system in `app/globals.css`

Happy coding! 🚀
