import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(false);

    const toggleTheme = () => {
        setIsDark(prev => !prev);
    };

    const theme = {
        isDark,
        toggleTheme,
        colors: isDark ? {
            // Dark theme colors
            background: '#1a1a2e',
            cardBg: '#16213e',
            headerBg: 'linear-gradient(135deg, #0f3460, #533483)',
            messageBg: '#0f3460',
            aiBubble: '#16213e',
            aiBubbleText: '#e0e0e0',
            userBubble: 'linear-gradient(135deg, #0f3460, #533483)',
            inputBg: '#16213e',
            inputBorder: '#0f3460',
            inputText: '#e0e0e0',
            text: '#e0e0e0',
            subText: '#a0a0a0',
            border: '#0f3460',
            buttonBg: 'linear-gradient(135deg, #0f3460, #533483)',
            toggleBg: '#16213e',
            toggleBorder: '#0f3460',
            placeholder: '#666'
        } : {
            // Light theme colors
            background: '#f0f2f5',
            cardBg: 'white',
            headerBg: 'linear-gradient(135deg, #667eea, #764ba2)',
            messageBg: 'white',
            aiBubble: 'white',
            aiBubbleText: '#333',
            userBubble: 'linear-gradient(135deg, #667eea, #764ba2)',
            inputBg: 'white',
            inputBorder: '#e1e5e9',
            inputText: '#333',
            text: '#333',
            subText: '#666',
            border: '#e1e5e9',
            buttonBg: 'linear-gradient(135deg, #667eea, #764ba2)',
            toggleBg: 'white',
            toggleBorder: '#e1e5e9',
            placeholder: '#999'
        }
    };

    return (
        <ThemeContext.Provider value={theme}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);