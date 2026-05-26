import { useEffect,useState } from "react";
import "../App.css";
const Theme=()=>{
  const[theme,setTheme]=useState(
    localStorage.getItem("theme")||"light"
  );
  useEffect(()=>{
    if(theme ==="system"){
      const darkMode=window.matchMedia("(prefers-color-scheme:dark)").matches;
    document.body.className=darkMode ?"dark" :"light";
    }
    else{
      document.body.className=theme;
    }
    localStorage.setItem("theme",theme);
  },[theme]); 
  return(
    <div className="container">
      <h1>{theme} Mode</h1>
      <div className="btns">
        <button onClick={()=>setTheme("light")}>Light Mode</button>

        <button onClick={()=>setTheme("dark")}>Dark mode</button>
        <button onClick={()=>setTheme("system")}>System mode</button>
      </div>
    </div>
  )  
}
export default Theme;