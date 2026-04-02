import { useEffect, useState } from "react";

const DarkModeToggle = () => {
  const [isDark, setIsDark] = useState(
    localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="px-3 py-1.5 rounded-md bg-(--code-bg) hover:bg-(--accent-bg) transition-all text-xs font-mono border border-(--border)"
    >
      {isDark ? "🌙 DARK" : "☀️ LIGHT"}
    </button>
  );
};

export default DarkModeToggle; // <-- BU SATIR EKSİK OLABİLİR!
