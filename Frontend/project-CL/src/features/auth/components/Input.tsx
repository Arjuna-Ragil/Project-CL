import type { LucideIcon } from 'lucide-react';
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    icon?: LucideIcon;
    error?: string;
}

export function Input({ label, icon: Icon, error, className = '', ...props }: InputProps) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {label}
            </label>
            <div className="relative">
                <input
                    className={`flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${Icon ? 'pl-10' : ''
                        } ${error ? 'border-red-500 focus-visible:ring-red-500' : ''} ${className}`}
                    {...props}
                />
                {Icon && (
                    <div className="absolute left-3 top-2.5 text-slate-500">
                        <Icon size={18} />
                    </div>
                )}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}
