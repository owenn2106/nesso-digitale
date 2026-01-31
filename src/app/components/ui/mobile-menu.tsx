'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface NavItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  activeHref: string;
}

export function MobileMenu({ isOpen, onClose, navItems, activeHref }: MobileMenuProps) {
  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[80vw] bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close button */}
        <div className="flex justify-end p-4">
          <button
            onClick={onClose}
            className="p-2 text-neutral-700 hover:text-neutral-900 transition-colors"
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Navigation items */}
        <nav className="px-6">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = item.href === activeHref;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 py-4 px-4 rounded-lg text-lg font-medium transition-colors ${
                      isActive
                        ? 'text-neutral-900 bg-gray-100'
                        : 'text-neutral-600 hover:text-neutral-900 hover:bg-gray-50'
                    }`}
                  >
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-blue" />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="absolute bottom-8 left-6 right-6">
          <Link
            href="/contatti"
            onClick={onClose}
            className="block w-full text-center border-2 border-blue text-blue bg-transparent hover:bg-blue/10 rounded-full px-6 py-3 font-medium transition-colors"
          >
            Contatti
          </Link>
        </div>
      </div>
    </>
  );
}
