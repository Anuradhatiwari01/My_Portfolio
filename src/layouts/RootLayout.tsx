import { Outlet } from 'react-router-dom';

/**
 * Top-level page shell. Deliberately minimal for Phase 1: no Header,
 * Footer or nav content yet (those are page sections, out of scope here).
 * Its job right now is just background + full-height frame; Header/Footer
 * components will mount in components/layout and get added here in the
 * next phase.
 */
export function RootLayout() {
  return (
    <div className="bg-background text-body flex min-h-dvh flex-col">
      <Outlet />
    </div>
  );
}
