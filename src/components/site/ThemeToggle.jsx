import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

function getSystemIsDark() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getRenderedIsDark() {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('color-scheme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // ignore storage errors
  }
  return getSystemIsDark();
}

function applyScheme(stored) {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored === 'dark' || stored === 'light' ? stored : 'light dark';
  }
  const isDark = stored === 'dark' ? true : stored === 'light' ? false : getSystemIsDark();
  document.documentElement.classList.toggle('dark', isDark);
}

export function useColorScheme() {
  const [isDark, setIsDark] = useState(getRenderedIsDark);

  useEffect(() => {
    const sync = () => {
      let saved = null;
      try {
        saved = localStorage.getItem('color-scheme');
      } catch {
        // ignore
      }
      applyScheme(saved);
      setIsDark(getRenderedIsDark());
    };

    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      let saved = null;
      try {
        saved = localStorage.getItem('color-scheme');
      } catch {
        // ignore
      }
      if (!saved) {
        applyScheme(null);
        setIsDark(mql.matches);
      }
    };

    const handleStorage = (e) => {
      if (e.key === 'color-scheme') sync();
    };

    const handleCustom = () => sync();

    mql.addEventListener?.('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('kt-color-scheme-change', handleCustom);
    return () => {
      mql.removeEventListener?.('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('kt-color-scheme-change', handleCustom);
    };
  }, []);

  const toggle = () => {
    const target = getRenderedIsDark() ? 'light' : 'dark';
    const sysDark = getSystemIsDark();
    const sysScheme = sysDark ? 'dark' : 'light';

    try {
      if (target === sysScheme) {
        localStorage.removeItem('color-scheme');
        applyScheme(null);
      } else {
        localStorage.setItem('color-scheme', target);
        applyScheme(target);
      }
    } catch {
      applyScheme(target);
    }

    setIsDark(target === 'dark');
    window.dispatchEvent(new Event('kt-color-scheme-change'));
  };

  return { isDark, toggle };
}

export function ThemeToggle({ className = '' }) {
  const { isDark, toggle } = useColorScheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200/80 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
