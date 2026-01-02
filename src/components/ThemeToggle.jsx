import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  // Load saved theme
  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    
    // Apply theme to document
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    
    // Apply theme to document
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <button
        className="p-2 rounded-lg bg-slate-700 text-slate-300"
        disabled
        aria-label="Loading theme toggle"
      >
        <Sun className="h-5 w-5" />
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`
        inline-flex items-center justify-center
        w-10 h-10 rounded-lg
        transition-all duration-300 ease-in-out
        ${theme === "dark" 
          ? "bg-slate-800 border border-slate-700 hover:border-[#ea005a] text-[#ea005a] hover:shadow-lg hover:shadow-primary/20" 
          : "bg-slate-100 border border-slate-300 hover:border-slate-400 text-slate-700 hover:shadow-lg hover:shadow-slate-300/30"
        }
        focus:outline-none focus:ring-2 focus:ring-[#ea005a]/50
        active:scale-95
      `}
    >
      {theme === "dark" ? (
        <Moon className="h-5 w-5" strokeWidth={2} />
      ) : (
        <Sun className="h-5 w-5" strokeWidth={2} />
      )}
    </button>
  );
};

export default ThemeToggle;
