import { useEffect, useState } from "react";
import "./Theme.css";

const ThemeToggle=()=> {

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {

   
    document.body.className=theme;
    localStorage.setItem("theme", theme);
    

  }, [theme]);

  return (
    <div className={theme}>

      <h1>{theme} Mode</h1>

      <button
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Toggle Theme
      </button>

    </div>
  );
}

export default ThemeToggle;