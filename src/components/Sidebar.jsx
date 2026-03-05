import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, LayoutDashboard, Users, Calendar, Activity, Settings } from 'lucide-react';

const Sidebar = () => {
    const { theme, toggleTheme } = useTheme();
    const navItems = [
        { icon: LayoutDashboard, label: 'Painel', path: '/' },
        { icon: Users, label: 'Pacientes', path: '/patients' },
        { icon: Calendar, label: 'Agendamentos', path: '/appointments' },
        { icon: Activity, label: 'Relatórios', path: '/reports' },
        { icon: Settings, label: 'Configurações', path: '/settings' },
    ];

    return (
        <aside className="w-64 bg-white dark:bg-gray-800 border-r border-blue-100 dark:border-gray-700 flex flex-col h-screen fixed left-0 top-0 z-10 shadow-sm transition-colors duration-200">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center gap-2">
                <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                    Speed-med
                </span>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                ? 'bg-white shadow-sm border border-sky-100 text-sky-600 font-bold'
                                : 'text-sky-900/70 hover:bg-white hover:text-sky-600 hover:shadow-sm hover:border hover:border-sky-100'
                            }`
                        }
                    >
                        <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-50 dark:border-gray-700 space-y-4">
                <button
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-between px-4 py-2 rounded-xl border border-sky-100 dark:border-gray-700 bg-white dark:bg-gray-700 text-sky-600 dark:text-gray-300 hover:border-sky-200 hover:text-sky-700 transition-colors"
                >
                    <span className="text-sm font-medium flex items-center gap-2">
                        {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                        {theme === 'dark' ? 'Modo Escuro' : 'Modo Claro'}
                    </span>
                </button>

                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-sky-100 dark:border-gray-700 bg-white dark:bg-gray-700 text-sky-900 dark:text-gray-200">
                    <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 font-bold text-sm">
                        DR
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">Dr. Felipe</p>
                        <p className="text-xs text-sky-500 dark:text-gray-400 truncate">Admin</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
