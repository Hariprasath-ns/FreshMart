import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCurrentUser, logout as logoutService, getToken } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const restoreAuth = useCallback(async () => {
        const token = getToken();
        if (!token) {
            setLoading(false);
            return;
        }
        try {
            const currentUser = await getCurrentUser();
            setUser(currentUser);
        } catch {
            // Token is invalid or expired – clear it
            logoutService();
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        restoreAuth();
    }, [restoreAuth]);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        logoutService();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
