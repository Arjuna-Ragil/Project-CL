import { AuthLayout } from './components/AuthLayout';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { useAuthView } from './hooks/useAuthView';

export default function Auth() {
    const { view, toggleView } = useAuthView();

    return (
        <AuthLayout
            title={view === 'login' ? 'Welcome back' : 'Create an account'}
            subtitle={
                view === 'login'
                    ? 'Enter your credentials to access your account'
                    : 'Enter your information to get started'
            }
        >
            <div className="mt-4">
                {view === 'login' ? (
                    <LoginForm onRegisterClick={toggleView} />
                ) : (
                    <RegisterForm onLoginClick={toggleView} />
                )}
            </div>
        </AuthLayout>
    );
}
