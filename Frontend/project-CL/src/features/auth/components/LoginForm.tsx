import { Lock, User } from 'lucide-react';
import { Input } from './Input';
import { Button } from './Button';
import { useLogin } from '../hooks/useLogin';

interface LoginFormProps {
    onRegisterClick: () => void;
}

export function LoginForm({ onRegisterClick }: LoginFormProps) {
    const { handleLogin, isLoading, error } = useLogin();

    return (
        <form onSubmit={handleLogin} className="space-y-4">
            <Input
                label="Username or Email"
                type="text"
                name="username"
                placeholder="Enter your username"
                icon={User}
                required
            />
            <Input
                label="Password"
                type="password"
                name="password"
                placeholder="Enter your password"
                icon={Lock}
                required
            />

            {error && <div className="text-red-500 text-sm">{error}</div>}

            <Button type="submit" fullWidth disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>

            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-slate-500">Or</span>
                </div>
            </div>

            <Button
                type="button"
                variant="ghost"
                fullWidth
                onClick={onRegisterClick}
            >
                Create an account
            </Button>
        </form>
    );
}
