import { useState } from 'react';
import { authService } from '../services/authService';

export const useLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);

        try {
            const response = await authService.login(data);
            localStorage.setItem('token', response.token);
            // Reload the page to refresh app state (and auth context if any)
            window.location.reload();
        } catch (err: any) {
            setError(err.response?.data?.error || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    return { handleLogin, isLoading, error };
};
