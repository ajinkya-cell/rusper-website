// One strong accent + one contrasting pop + warm neutrals.
// Full token values for light and dark live in app/globals.css.
export const THEMES = [
  { id: "rusper", name: "Ember & Lime", rec: "#fe551e", pop: "#e6ff3d", paper: "#ecebe5" },
  { id: "tomato", name: "Tomato & Sage", rec: "#e5533d", pop: "#a8c3a0", paper: "#ebe6da" },
  { id: "navy", name: "Navy & Coral", rec: "#ff6b57", pop: "#1f3a5f", paper: "#eceae5" },
  { id: "teal", name: "Teal & Sunflower", rec: "#0e8f7e", pop: "#ffc94a", paper: "#ede8de" },
  { id: "violet", name: "Violet & Apricot", rec: "#6a4dff", pop: "#ffb547", paper: "#eae8f3" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
export type Mode = "light" | "dark" | "system";

export const THEME_KEY = "rusper-theme";
export const MODE_KEY = "rusper-mode";

// Runs before paint so there's never a white flash or a wrong theme.
export const NO_FLASH_SCRIPT = `(function(){try{
var t=localStorage.getItem("${THEME_KEY}")||"rusper";
var m=localStorage.getItem("${MODE_KEY}")||"system";
var d=m==="dark"||(m==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);
var r=document.documentElement;
if(t!=="rusper")r.setAttribute("data-theme",t);
if(d)r.classList.add("dark");
}catch(e){}})();`;
