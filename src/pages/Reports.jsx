import React from 'react';
import { BarChart3, PieChart, TrendingUp, Download } from 'lucide-react';

const Reports = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-sky-900 dark:text-white">Relatórios</h1>
                    <p className="text-sky-500 dark:text-gray-400 mt-1">Analise o desempenho da sua clínica.</p>
                </div>
                <button className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-sky-200 dark:border-gray-700 text-sky-700 dark:text-gray-300 px-4 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium">
                    <Download className="w-4 h-4" />
                    <span>Exportar PDF</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gray-100 dark:bg-blue-900/30 text-sky-600 dark:text-blue-400 rounded-lg">
                            <BarChart3 className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-sky-900 dark:text-white">Atendimentos Mensais</h3>
                    </div>
                    <div className="h-40 flex items-end justify-between gap-2 px-2">
                        {[40, 65, 45, 80, 55, 70].map((h, i) => (
                            <div key={i} className="w-full bg-sky-500 rounded-t-sm hover:opacity-80 transition-opacity" style={{ height: `${h}%` }}></div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-sky-400 font-medium">
                        <span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span><span>Mai</span><span>Jun</span>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-sky-900 dark:text-white">Receita</h3>
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold text-sky-900 dark:text-white">R$ 45.2k</span>
                        <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-1">+12.5%</span>
                    </div>
                    <p className="text-sm text-sky-500 dark:text-gray-400 mt-1">vs. mês anterior</p>
                    <div className="mt-6 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-3/4 rounded-full"></div>
                    </div>
                    <p className="text-xs text-sky-400 mt-2 text-right">Meta: R$ 60k</p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg">
                            <PieChart className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-sky-900 dark:text-white">Pacientes por Convênio</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { label: 'Particular', val: '45%', color: 'bg-indigo-500' },
                            { label: 'Unimed', val: '30%', color: 'bg-blue-400' },
                            { label: 'Bradesco', val: '15%', color: 'bg-rose-400' },
                            { label: 'Outros', val: '10%', color: 'bg-gray-300' }
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-sky-600 dark:text-gray-300">{item.label}</span>
                                    <span className="font-medium text-sky-900 dark:text-white">{item.val}</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div className={`h-full ${item.color}`} style={{ width: item.val }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
