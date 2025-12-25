import { Link } from 'react-router';
import Card from './Card';

interface ModuleCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    to: string;
    color?: string;
}

export default function ModuleCard({ title, description, icon, to, color = 'bg-blue-50 text-blue-600' }: ModuleCardProps) {
    return (
        <Link to={to} className="block group transition-transform hover:-translate-y-1">
            <Card className="h-full hover:shadow-md transition-all duration-300 border-transparent hover:border-slate-200">
                <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${color}`}>
                        {icon}
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {title}
                    </h3>
                    <p className="text-slate-500 mt-1 text-sm leading-relaxed">
                        {description}
                    </p>
                </div>
            </Card>
        </Link>
    );
}
