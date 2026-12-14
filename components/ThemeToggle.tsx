"use client";

export function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* private mode: the switch still works for this visit */
  }
}

// Light unless the visitor chose dark. Runs before paint (inlined in <head>) so the page never flashes the wrong theme.
export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function ThemeToggle() {
  // Label comes from CSS, so the server and client render the same markup.
  return (
    <button
      onClick={toggleTheme}
      className="btn"
      aria-label="Switch between light and dark"
    >
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </button>
  );
}
