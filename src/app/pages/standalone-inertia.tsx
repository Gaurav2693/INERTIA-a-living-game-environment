/**
 * ============================================================================
 * INERTIA — Standalone Entry Point
 * ============================================================================
 * 
 * This file wraps the INERTIA game as a fully self-contained, standalone
 * deployable application. It provides its own context providers, routing,
 * and navigation — zero portfolio dependencies.
 * 
 * DEPLOYMENT INSTRUCTIONS:
 * 1. Create a new Vite + React + TS project
 * 2. Copy all files listed in /src/app/pages/extraction-manifest.tsx
 * 3. Replace all `@/assets/xxx.png` imports with local asset paths
 * 4. Replace all `@/app/` path aliases with relative imports
 * 5. Use this file as your App.tsx entry point
 * 6. npm run build && deploy
 * ============================================================================
 */

import { useState, useEffect } from 'react';
import { createBrowserRouter, RouterProvider, Outlet, Link, useLocation } from 'react-router';
import { SoundProvider } from '@/app/context/sound-context';

// Game pages
import GamePlay from '@/app/pages/game/play';
import GameCanvas from '@/app/pages/game/game-canvas';
import EnvironmentLayers from '@/app/pages/game/environment-layers';
import UIHud from '@/app/pages/game/ui-hud';
import Character from '@/app/pages/game/character';
import MotionStates from '@/app/pages/game/motion-states';
import ColorSignalSystem from '@/app/pages/game/color-signal-system';
import NotesRules from '@/app/pages/game/notes-rules';

// ─── Standalone Navigation (replaces game-navigation.tsx portfolio link) ───

function StandaloneGameNav() {
  const location = useLocation();

  const pages = [
    { path: '/', label: 'Play', exact: true },
    { path: '/canvas', label: 'Game Canvas', exact: false },
    { path: '/environment', label: 'Environment', exact: false },
    { path: '/hud', label: 'UI / HUD', exact: false },
    { path: '/character', label: 'Character', exact: false },
    { path: '/motion', label: 'Motion & States', exact: false },
    { path: '/color-system', label: 'Color & Signal', exact: false },
    { path: '/notes', label: 'Notes / Rules', exact: false },
  ];

  const isActive = (path: string, exact: boolean) =>
    exact ? location.pathname === path : location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#0A0A0A] border-b border-gray-800 z-50">
      <div className="flex items-center gap-1 px-4 py-3 overflow-x-auto">
        {/* Brand */}
        <div className="flex items-center gap-2 mr-4 pr-4 border-r border-gray-800">
          <span className="text-sm font-['Exo_2',sans-serif] font-bold text-white tracking-[0.15em] uppercase">
            INERTIA
          </span>
          <span className="text-[9px] font-['Cambay',sans-serif] text-gray-600 uppercase tracking-wider">
            Standalone
          </span>
        </div>

        {/* Page Links */}
        {pages.map((page) => (
          <Link
            key={page.path}
            to={page.path}
            className={`px-3 py-2 rounded text-xs font-['Cambay',sans-serif] transition-colors whitespace-nowrap ${
              isActive(page.path, page.exact)
                ? 'bg-white text-black'
                : 'text-gray-500 hover:text-white hover:bg-gray-900'
            }`}
          >
            {page.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

// ─── Standalone Layout ───

function StandaloneGameLayout() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <StandaloneGameNav />
      <div className="pt-14">
        <Outlet />
      </div>
    </div>
  );
}

// ─── Router ───

const standaloneGameRouter = createBrowserRouter([
  {
    path: '/',
    Component: StandaloneGameLayout,
    children: [
      { index: true, Component: GamePlay },
      { path: 'canvas', Component: GameCanvas },
      { path: 'environment', Component: EnvironmentLayers },
      { path: 'hud', Component: UIHud },
      { path: 'character', Component: Character },
      { path: 'motion', Component: MotionStates },
      { path: 'color-system', Component: ColorSignalSystem },
      { path: 'notes', Component: NotesRules },
    ],
  },
]);

// ─── Standalone App Entry ───

export default function StandaloneInertia() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Set page title
    document.title = 'INERTIA — Precision Platformer';
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-['Exo_2',sans-serif] font-bold text-white tracking-[0.2em] uppercase">
            INERTIA
          </h1>
          <p className="text-[10px] font-['Cambay',sans-serif] text-gray-600 uppercase tracking-wider">
            Loading systems...
          </p>
        </div>
      </div>
    );
  }

  return (
    <SoundProvider>
      <RouterProvider router={standaloneGameRouter} />
    </SoundProvider>
  );
}
