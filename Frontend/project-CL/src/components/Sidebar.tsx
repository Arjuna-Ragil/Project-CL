import { NavLink } from "react-router";


export default function Sidebar() {
    const links = [
        { name: "Home", path: "/", icon: "🏠" },
        { name: "Academic", path: "/academic", icon: "🎓" },
        { name: "Finance", path: "/finance", icon: "💰" },
        { name: "Projects", path: "/projects", icon: "🚀" },
        { name: "Inventory", path: "/inventory", icon: "📦" },
    ];

    return (
        <div className="group w-20 hover:w-64 min-h-screen fixed z-50 bg-slate-900 text-white flex flex-col shadow-xl transition-all duration-300 ease-in-out overflow-hidden">
            <div className="border-b border-slate-800 items-center justify-center flex h-20">
                <h2 className="text-2xl font-bold tracking-tight text-white whitespace-nowrap hidden group-hover:flex transition-opacity duration-300">Core Life</h2>
                <h2 className="text-2xl font-bold text-white whitespace-nowrap flex group-hover:hidden transition-opacity duration-300">CL</h2>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/"}
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 rounded-lg transition-all duration-200 whitespace-nowrap overflow-hidden ${isActive
                                ? "bg-blue-600 text-white shadow-md shadow-blue-900/20"
                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            }`
                        }
                    >
                        <span className="text-xl min-w-[24px] flex justify-center">{link.icon}</span>
                        <span className="font-medium ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{link.name}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-slate-800">
                <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                        `flex items-center px-4 py-3 rounded-lg transition-all duration-200 whitespace-nowrap overflow-hidden ${isActive
                            ? "bg-blue-600 text-white shadow-md shadow-blue-900/20"
                            : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`
                    }
                >
                    <span className="text-xl min-w-[24px] flex justify-center">👤</span>
                    <span className="font-medium ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Profile</span>
                </NavLink>
            </div>
            <div className="p-4 border-t border-slate-800 whitespace-nowrap overflow-hidden">
                <div className="px-4 py-2 text-xs text-slate-500 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    v1.0.0
                </div>
            </div>
        </div>
    );
}
