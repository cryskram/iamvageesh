"use client";

function flip() {
  const dark = document.documentElement.classList.toggle("dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? "#151b23" : "#f6f8fa");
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
  // A second click mid-animation skips this transition; the theme still flips, so drop the rejection.
  document
    .startViewTransition(flip)
    .ready.then(() =>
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
    )
    .catch(() => {});
}

// Play the splash on every load, never for reduced motion. Runs before paint.
export const splashScript = `if(matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("no-splash")`;

// Dark by default; a saved "light" choice wins.
export const themeScript = `var d=document.documentElement;d.classList.add("dark");try{if(localStorage.getItem("theme")==="light"){d.classList.remove("dark");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#f6f8fa")}}catch(e){}`;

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
