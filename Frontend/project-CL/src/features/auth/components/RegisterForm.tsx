import { Mail, Lock, User } from 'lucide-react';
import { Input } from './Input';
import { Button } from './Button';
import { useRegister } from '../hooks/useRegister';

interface RegisterFormProps {
    onLoginClick: () => void;
}

export function RegisterForm({ onLoginClick }: RegisterFormProps) {
    const { handleRegister, isLoading, error } = useRegister();

    return (
        <form onSubmit={handleRegister} className="space-y-4">
            <Input
                label="Full Name"
                type="text"
                placeholder="John Doe"
                icon={User}
                required
            />
            <Input
                label="Email"
                type="email"
                placeholder="name@example.com"
                icon={Mail}
                required
            />
            <Input
                label="Password"
                type="password"
                placeholder="Create a password"
                icon={Lock}
                required
            />

            {error && <div className="text-red-500 text-sm">{error}</div>}

            <Button type="submit" fullWidth disabled={isLoading}>
                {isLoading ? 'Creating account...' : 'Create account'}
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
                onClick={onLoginClick}
            >
                Already have an account? Sign in
            </Button>
        </form>
    );
}
