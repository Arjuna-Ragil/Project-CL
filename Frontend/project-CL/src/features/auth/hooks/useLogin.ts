import { useState } from 'react';
import { authService } from '../services/authService';

export const useLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            await authService.login({});
            // Handle navigation or state update here
        } catch (err) {
            setError('Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    return { handleLogin, isLoading, error };
};
