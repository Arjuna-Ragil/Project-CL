import { useState } from 'react';

type AuthView = 'login' | 'register';

export const useAuthView = (initialView: AuthView = 'login') => {
    const [view, setView] = useState<AuthView>(initialView);

    const toggleView = () => {
        setView((prev) => (prev === 'login' ? 'register' : 'login'));
    };

    return { view, setView, toggleView };
};
