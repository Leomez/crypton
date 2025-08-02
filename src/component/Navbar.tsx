// src/components/Navbar.tsx

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="bg-[var(--color-navbar)] text-[var(--color-text)] px-6 py-4 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <h1 className="text-xl font-bold tracking-tight hover:text-[var-(--color-primary)] ">
            💹 CryptoDashboard
          </h1>
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
