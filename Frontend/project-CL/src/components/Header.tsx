interface HeaderProps {
    title?: string;
    subtitle?: string;
}

export default function Header({
    title = "Personal ERP",
    subtitle = "Welcome back, Arjuna"
}: HeaderProps) {
    return (
        <header className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{title}</h1>
            <p className="text-slate-500 mt-2 text-lg">{subtitle}</p>
        </header>
    );
}
