"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Rendered into <body> because a card with a CSS transform becomes the
// containing block for `position: fixed`, which would trap the overlay inside it.
export default function Modal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {children}
      </div>
    </div>,
    document.body,
  );
}
