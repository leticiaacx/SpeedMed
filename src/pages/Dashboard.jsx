import React from 'react';
import { Users, Calendar, Activity, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-sky-100 dark:border-gray-700 hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm font-medium text-sky-500 dark:text-gray-400">{title}</p>
                <h3 className="text-2xl font-bold mt-2 text-sky-900 dark:text-white">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${color}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
            <span className="text-sm font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
                {change}
            </span>
            <span className="text-sm text-sky-400">vs last month</span>
        </div>
    </div>
);

const Dashboard = () => {
    const stats = [
        { title: 'Total de Pacientes', value: '1.234', change: '+12%', icon: Users, color: 'bg-sky-500' },
        { title: 'Agendamentos Hoje', value: '42', change: '+5%', icon: Calendar, color: 'bg-indigo-500' },
        { title: 'Tratamentos Ativos', value: '315', change: '+8%', icon: Activity, color: 'bg-rose-500' },
        { title: 'Receita', value: 'R$ 12.450', change: '+23%', icon: TrendingUp, color: 'bg-emerald-500' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-sky-900 dark:text-white">Visão Geral</h1>
                <p className="text-sky-600 dark:text-gray-400 mt-1">Bem-vindo de volta, Dr. Felipe. Aqui está o resumo de hoje.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Appointments */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-sky-100 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-sky-900 dark:text-white">Próximos Agendamentos</h2>
                        <button className="text-sm text-sky-600 font-medium hover:text-sky-700">Ver Todos</button>
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-sky-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sky-600 font-bold">
                                        JD
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-sky-900 dark:text-white">John Doe</h4>
                                        <p className="text-sm text-sky-400 dark:text-gray-400">General Checkup</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium text-sky-900 dark:text-white">09:00 AM</p>
                                    <p className="text-xs text-sky-300">Today</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-sky-100 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-sky-900 dark:text-white">Atividade Recente</h2>
                    </div>
                    <div className="space-y-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-4">
                                <div className="relative">
                                    <div className="w-2 h-2 rounded-full bg-sky-500 mt-2 z-10 relative"></div>
                                    {i !== 3 && <div className="absolute top-4 left-1 w-px h-full bg-gray-200 dark:bg-gray-700 -ml-px"></div>}
                                </div>
                                <div>
                                    <p className="text-sm text-sky-900 dark:text-gray-200">Novo paciente registrado: <span className="font-medium">Maria Silva</span></p>
                                    <p className="text-xs text-sky-400 mt-1">2 horas atrás</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
