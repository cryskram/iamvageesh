"use client";

function flip() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* private mode: the switch still works for this visit */
  }
}

// The new theme spreads out as a circle from (x, y); without View Transitions it just switches.
export function toggleTheme(x = innerWidth - 40, y = 28) {
  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return flip();
  const r = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  document.startViewTransition(flip).ready.then(() =>
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${r}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 450,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      },
    ),
  );
}

// Light unless the visitor chose dark. Runs before paint (inlined in <head>) so the page never flashes the wrong theme.
// Play the splash once per session (?splash replays it), never for reduced motion. Runs before paint.
export const splashScript = `try{if((sessionStorage.getItem("splash")&&!/[?&]splash/.test(location.search))||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("no-splash");else sessionStorage.setItem("splash","1")}catch(e){document.documentElement.classList.add("no-splash")}`;

export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function ThemeToggle() {
  // Label comes from CSS, so the server and client render the same markup.
  return (
    <button
      onClick={(e) => toggleTheme(e.clientX, e.clientY)}
      className="btn"
      aria-label="Switch between light and dark"
    >
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </button>
  );
}
