'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, School, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { navLinks } from '@/lib/data';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="flex items-center md:flex-1">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <School className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              Bulgaria MBBS Guide
            </span>
          </Link>
        </div>
        <nav className="hidden items-center justify-center space-x-8 text-base font-medium md:flex md:flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 transition-colors hover:text-primary"
            >
              <link.icon className="h-5 w-5" />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button className="hidden sm:inline-flex" asChild>
            <Link href="#cost-calculator">
              <Calculator className="h-4 w-4" />
              Estimate Cost
            </Link>
          </Button>
          <button
            className="p-2 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="container absolute grid w-full grid-flow-row auto-rows-max overflow-hidden bg-background/95 p-4 pb-8 text-sm shadow-md animate-in slide-in-from-top-4 md:hidden">
          <nav className="grid gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center text-lg font-medium transition-colors hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                <link.icon className="h-5 w-5 mr-3" />
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
