import { create } from "zustand";
import * as Theme from "../_enums/theme";

// Étape 7 — Conserve le thème courant en mémoire et expose son basculement.
export const useTheme = create((set) => {

    return {
        currentTheme: Theme.Light,

        toggleTheme: () => {
            set(state => {
                if (state.currentTheme === Theme.Dark) {
                    return { currentTheme: Theme.Light };
                }
                
                return { currentTheme: Theme.Dark };

            })
        },

        setTheme: (theme) => {
            set({ currentTheme: theme });
        }
    };
});