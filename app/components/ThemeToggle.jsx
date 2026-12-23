'use client';

import React from 'react';

// The current theme lives in the `dark` class on <html>, which the inline script
// in layout.js sets before first paint. The icons switch with CSS, so there is no
// React state to get out of sync with it.
const ThemeToggle = () => {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the toggle still works for this page view.
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light/dark mode"
      title="Toggle light/dark mode"
      className="flex items-center justify-center w-6 h-6 mr-1 rounded cursor-pointer text-gray-700 hover:text-green-500 dark:text-gray-300 dark:hover:text-green-500"
    >
      {/* Moon, shown in light mode */}
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-5 h-5 dark:hidden">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      {/* Sun, shown in dark mode */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
        className="hidden w-5 h-5 dark:block"
      >
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
};

export default ThemeToggle;
