import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('cyan');
    const [loading, setLoading] = useState(true);

    // Fetch theme from backend on mount
    useEffect(() => {
        const fetchTheme = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/admin/theme');
                if (response.data.theme) {
                    setTheme(response.data.theme);
                    applyTheme(response.data.theme);
                }
            } catch (error) {
                console.error('Error fetching theme:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTheme();
    }, []);

    const applyTheme = (themeName) => {
        document.documentElement.setAttribute('data-theme', themeName);
    };

    const changeTheme = (newTheme) => {
        setTheme(newTheme);
        applyTheme(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, changeTheme, loading }}>
            {children}
        </ThemeContext.Provider>
    );
};
