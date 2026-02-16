/**
 * Hook personalizado para manejo de estados de modal/diálogo
 * Simplifica la gestión de componentes que requieren mostrar/ocultar
 */

import { useState, useCallback } from 'react';

/**
 * Hook para controlar estado de modales
 * @param {boolean} initialState - Estado inicial del modal (por defecto false)
 * @returns {Object} Objeto con estado y funciones de control
 */
export const useModal = (initialState = false) => {
    const [isOpen, setIsOpen] = useState(initialState);

    const open = useCallback(() => {
        setIsOpen(true);
    }, []);

    const close = useCallback(() => {
        setIsOpen(false);
    }, []);

    const toggle = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    return {
        isOpen,
        open,
        close,
        toggle,
    };
};
