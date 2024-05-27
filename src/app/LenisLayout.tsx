"use client";

import { ReactLenis, useLenis } from "lenis/react";

function LenisLayout({ children }: { children: React.ReactNode }) {
  return <ReactLenis root>{children}</ReactLenis>;
}

export default LenisLayout;
