export function ThemeScript() {
  const script = `
    (() => {
      const storedTheme = localStorage.getItem("theme");
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const theme = storedTheme ?? (systemDark ? "dark" : "light");
      document.documentElement.classList.toggle("dark", theme === "dark");
      document.documentElement.setAttribute("data-theme", theme);
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
