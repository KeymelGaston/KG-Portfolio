// src/components/sections/ThemeToggle.jsx
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = saved === 'dark' || (!saved && prefersDark);

    // Aplicar con add/remove (más seguro que toggle sin parámetro)
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    setIsDark(shouldBeDark);

    // Seguir cambios del sistema solo si no hay preferencia guardada
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      if (!localStorage.getItem('theme')) {
        if (e.matches) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        setIsDark(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);

    if (newIsDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    localStorage.setItem('theme', newIsDark ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 w-14 h-14 rounded-full bg-gray-100 dark:bg-gray-900/90 border border-gray-300 dark:border-gray-700 shadow-lg hover:shadow-2xl backdrop-blur-sm flex items-center justify-center text-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/30 transition-all duration-500 hover:scale-110"
      aria-label="Cambiar tema claro/oscuro"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <span className={`absolute transition-all duration-700 ease-in-out ${!isDark ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 -rotate-180'}`}>
          ☀
        </span>
        <span className={`absolute transition-all duration-700 ease-in-out ${isDark ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 rotate-180'}`}>
          ☾
        </span>
      </div>
    </button>
  );
}