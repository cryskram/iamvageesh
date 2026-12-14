"use client";

export function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* private mode: the switch still works for this visit */
  }
}

// Stored choice, else the system setting. Runs before paint (inlined in <head>) so the page never flashes the wrong theme.
export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function ThemeToggle() {
  // Label comes from CSS, so the server and client render the same markup.
  return (
    <button
      onClick={toggleTheme}
      className="border-ink hover:bg-ink hover:text-paper border px-2.5 py-1 text-sm"
      aria-label="Switch between light and dark"
    >
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </button>
  );
}
