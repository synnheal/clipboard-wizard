"use client";

import { Header } from "./Header";
import { usePersistedStore } from "@/hooks/usePersistedStore";

export function AppShell({ children }: { children: React.ReactNode }) {
  usePersistedStore();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
        {children}
      </main>
    </div>
  );
}
