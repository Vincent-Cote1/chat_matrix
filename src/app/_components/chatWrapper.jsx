'use client';
import { useTheme } from "../_stores/themeStore";

const ChatWrapper = ({ children }) => {
    const currentTheme = useTheme(s => s.currentTheme);

    return (
        <div className={`chat-app theme-${currentTheme.toLowerCase()}`}>
            {children}
        </div >
    )
};

export default ChatWrapper;