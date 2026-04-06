"use client";
import { useTheme } from "@/app/context/ThemeContext";
// import { useTheme } from "@/context/ThemeContext";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div 
      onClick={toggleTheme}
      className="bg-base-content/5 p-1 rounded-full flex items-center gap-1 border border-base-content/10 cursor-pointer w-fit"
    >
      <div className={`p-1.5 rounded-full transition-all duration-300 ${
        theme === "darkPpaTheme" ? "bg-base-100 text-primary shadow-sm" : "text-base-content/30"
      }`}>
        <Moon size={14} strokeWidth={2.5} />
      </div>
      <div className={`p-1.5 rounded-full transition-all duration-300 ${
        theme === "lightPpaTheme" ? "bg-base-100 text-primary shadow-sm" : "text-base-content/30"
      }`}>
        <Sun size={14} strokeWidth={2.5} />
      </div>
    </div>
  );
};

export default ThemeToggle;