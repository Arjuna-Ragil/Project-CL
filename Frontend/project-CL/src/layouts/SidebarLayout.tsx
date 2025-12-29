import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";

export default function SidebarLayout() {
    return (
        <div className="flex min-h-screen max-w-screen h-full w-full overflow-x-hidden bg-slate-50">
            <Sidebar />
            <main className="flex-1 transition-all duration-300 w-full pl-20">
                <Outlet />
            </main>
        </div>
    );
}
