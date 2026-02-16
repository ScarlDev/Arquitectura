/**
 * Hook personalizado para manejo de autenticación
 * Centraliza la lógica de login, registro y gestión del usuario actual
 */

import { useState, useEffect } from 'react';
import AuthService from '../services/authService';

/**
 * Hook para manejo de autenticación
 * @returns {Object} Estado y funciones de autenticación
 */
export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Verificar si hay usuario en localStorage al montar
        const storedUser = AuthService.getUser();
        const token = AuthService.getToken();

        if (storedUser && token) {
            setUser(storedUser);
            setIsAuthenticated(true);
        }

        setIsLoading(false);
    }, []);

    /**
     * Actualiza el estado del usuario después de login/registro
     */
    const updateUser = (userData, token) => {
        AuthService.saveToken(token);
        AuthService.saveUser(userData);
        setUser(userData);
        setIsAuthenticated(true);
    };

    /**
     * Cierra sesión del usuario
     */
    const logout = () => {
        AuthService.logout();
        setUser(null);
        setIsAuthenticated(false);
    };

    return {
        user,
        isAuthenticated,
        isLoading,
        updateUser,
        logout,
    };
};
