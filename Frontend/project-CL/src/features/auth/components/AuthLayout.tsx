import type { ReactNode } from 'react';

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-[400px] bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-6">
                <div className="space-y-2 text-center">
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
                    <p className="text-sm text-slate-500">{subtitle}</p>
                </div>
                {children}
            </div>
        </div>
    );
}
