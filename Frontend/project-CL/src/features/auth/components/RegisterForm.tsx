import { Mail, Lock, User, Phone, MapPin, Send } from 'lucide-react';
import { Input } from './Input';
import { Button } from './Button';
import { useRegister } from '../hooks/useRegister';

interface RegisterFormProps {
    onLoginClick: () => void;
}

export function RegisterForm({ onLoginClick }: RegisterFormProps) {
    const { handleRegister, isLoading, error } = useRegister({ onSuccess: onLoginClick });

    return (
        <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="First Name"
                    type="text"
                    name="first_name"
                    placeholder="First Name"
                    required
                />
                <Input
                    label="Last Name"
                    type="text"
                    name="last_name"
                    placeholder="Last Name"
                    required
                />
            </div>

            <Input
                label="Username"
                type="text"
                name="username"
                placeholder="Choose a username"
                icon={User}
                required
            />

            <Input
                label="Email"
                type="email"
                name="email"
                placeholder="name@example.com"
                icon={Mail}
                required
            />

            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Phone Number"
                    type="tel"
                    name="phone_number"
                    placeholder="+1 234..."
                    icon={Phone}
                    required
                />
                <Input
                    label="Country"
                    type="text"
                    name="country"
                    placeholder="Country"
                    icon={MapPin}
                    required
                />
            </div>

            <Input
                label="Telegram Username"
                type="text"
                name="tele_username"
                placeholder="@username"
                icon={Send}
            />

            <Input
                label="Password"
                type="password"
                name="password"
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
