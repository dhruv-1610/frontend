import Link from 'next/link';
import { Home, PlusCircle, Mic, Activity, PieChart } from 'lucide-react';

export default function Navigation() {
    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 md:sticky md:top-0 md:h-screen md:w-64 md:border-r md:border-t-0 md:flex md:flex-col md:px-4 md:py-8 z-50">
            <div className="hidden md:block mb-10 px-2">
                <h1 className="text-xl font-bold text-blue-600">Money Runway AI</h1>
            </div>

            <div className="flex justify-between items-center md:flex-col md:items-start md:space-y-4 w-full">
                <NavItem href="/" icon={<Home size={24} />} label="Dashboard" />
                <NavItem href="/add" icon={<PlusCircle size={24} />} label="Add" />
                <NavItem href="/voice" icon={<Mic size={24} />} label="Voice" />
                <NavItem href="/simulation" icon={<Activity size={24} />} label="Simulate" />
                <NavItem href="/insights" icon={<PieChart size={24} />} label="Insights" />
            </div>
        </nav>
    );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <Link
            href={href}
            className="flex flex-col md:flex-row items-center md:space-x-3 text-slate-500 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-slate-50 md:w-full"
        >
            {icon}
            <span className="text-[10px] md:text-sm font-medium mt-1 md:mt-0">{label}</span>
        </Link>
    );
}
