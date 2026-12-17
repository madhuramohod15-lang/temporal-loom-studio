# Temporal Loom — An Atlas of Motion

An immersive, responsive React + TypeScript website built around the supplied Temporal Loom WebGL component.

## Run locally
1. Install Node.js (18+ recommended).
2. Open this folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## Stack
- React 18 + TypeScript + Vite
- Tailwind CSS 3
- Three.js / WebGL
- Lucide React icons

## Notes
- The main interactive field is in `src/components/ui/temporal-loom.tsx`.
- The page layout and content are in `src/App.tsx`.
- Global styling and responsive layouts are in `src/index.css`.
- The component uses WebGL; performance and visual quality depend on the device/browser GPU.
