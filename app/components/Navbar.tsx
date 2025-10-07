'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-blue-600 text-xl">
              K0s
            </div>
            <span className="text-xl font-bold">K0s 中文网</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-blue-200 transition font-medium">
              首页
            </Link>
            <Link href="/docs" className="hover:text-blue-200 transition font-medium">
              文档
            </Link>
            <Link href="/docs/quickstart" className="hover:text-blue-200 transition font-medium">
              快速开始
            </Link>
            <Link href="/docs/guide" className="hover:text-blue-200 transition font-medium">
              使用指南
            </Link>
            <a 
              href="https://github.com/k0sproject/k0s" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-200 transition font-medium"
            >
              GitHub
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-blue-700 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-blue-500">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="py-2 hover:text-blue-200 transition" onClick={() => setIsMenuOpen(false)}>
                首页
              </Link>
              <Link href="/docs" className="py-2 hover:text-blue-200 transition" onClick={() => setIsMenuOpen(false)}>
                文档
              </Link>
              <Link href="/docs/quickstart" className="py-2 hover:text-blue-200 transition" onClick={() => setIsMenuOpen(false)}>
                快速开始
              </Link>
              <Link href="/docs/guide" className="py-2 hover:text-blue-200 transition" onClick={() => setIsMenuOpen(false)}>
                使用指南
              </Link>
              <a 
                href="https://github.com/k0sproject/k0s" 
                target="_blank" 
                rel="noopener noreferrer"
                className="py-2 hover:text-blue-200 transition"
              >
                GitHub
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

