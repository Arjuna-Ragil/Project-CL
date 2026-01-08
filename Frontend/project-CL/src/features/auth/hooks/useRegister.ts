import { useState } from 'react';
import { authService } from '../services/authService';

interface UseRegisterProps {
    onSuccess?: () => void;
}

export const useRegister = ({ onSuccess }: UseRegisterProps = {}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);

        try {
            await authService.register(data);
            if (onSuccess) {
                onSuccess();
            }
        } catch (err: any) {
            setError(err.response?.data?.error || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return { handleRegister, isLoading, error };
};
