import type { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
}

export default function Card({ children, className = '', onClick }: CardProps) {
    return (
        <div onClick={onClick} className={`bg-white rounded-xl shadow-sm border border-slate-100 p-6 ${className}`}>
            {children}
        </div>
    );
}
