"use client";
import * as Theme from "../_enums/theme";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../_stores/themeStore";
const ThemeSwitcher = () => {

    const currentTheme = useTheme(s => s.currentTheme);
    const toggleTheme = useTheme(s => s.toggleTheme);

    return (
        <div className="flex items-center">
            <button
                onClick={toggleTheme}
                type="button"
                className="theme-toggle"
                aria-label={currentTheme === Theme.Dark ? "Activer le thème clair" : "Activer le thème sombre"}
                title={currentTheme === Theme.Dark ? "Thème clair" : "Thème sombre"}
            >
                {currentTheme === Theme.Dark ? <Moon /> : <Sun />}
            </button>
        </div>
    );
};
export default ThemeSwitcher;