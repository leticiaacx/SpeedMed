import React from 'react';
import { useTheme } from '../context/ThemeContext';

const AdherenceCalendar = ({ data = [] }) => {
    const { theme } = useTheme();

    // Mock generating last 365 days
    const generateYearData = () => {
        const days = [];
        const today = new Date();
        for (let i = 364; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];

            // Find mocked adherence level (0-4)
            const dayData = data.find(item => item.date === dateStr);
            const level = dayData ? dayData.level : Math.floor(Math.random() * 5);

            days.push({ date: d, level });
        }
        return days;
    };

    const days = generateYearData();
    const weeks = [];
    let currentWeek = [];

    days.forEach((day, index) => {
        currentWeek.push(day);
        if (day.date.getDay() === 6 || index === days.length - 1) {
            weeks.push(currentWeek);
            currentWeek = [];
        }
    });

    const getLevelColor = (level) => {
        switch (level) {
            case 0: return 'bg-gray-50 dark:bg-gray-700';
            case 1: return 'bg-red-200 dark:bg-red-900/50'; // Missed
            case 2: return 'bg-emerald-200 dark:bg-emerald-800';
            case 3: return 'bg-emerald-400 dark:bg-emerald-600';
            case 4: return 'bg-emerald-600 dark:bg-emerald-400'; // Perfect
            default: return 'bg-gray-50 dark:bg-gray-700';
        }
    };

    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

    return (
        <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-x-auto transition-colors">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Adesão à Medicação (Último Ano)</h3>
            <div className="min-w-max">
                <div className="flex text-xs text-gray-400 dark:text-gray-500 mb-2 gap-10 pl-8">
                    {months.map(m => <span key={m}>{m}</span>)}
                </div>
                <div className="flex gap-1">
                    <div className="flex flex-col gap-1 text-[10px] text-gray-400 dark:text-gray-500 font-medium pt-2 mr-2">
                        <span>Seg</span>
                        <span>Qua</span>
                        <span>Sex</span>
                    </div>
                    <div className="flex gap-1">
                        {weeks.map((week, wIndex) => (
                            <div key={wIndex} className="flex flex-col gap-1">
                                {week.map((day, dIndex) => (
                                    <div
                                        key={dIndex}
                                        title={`${day.date.toLocaleDateString('pt-BR')}: Nível ${day.level}`}
                                        className={`w-3 h-3 rounded-sm ${getLevelColor(day.level)} hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-500 transition-all cursor-pointer`}
                                    ></div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Improved Legend */}
                <div className="mt-6 flex items-center gap-6 text-xs text-gray-500 dark:text-gray-400 justify-end">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-gray-50 dark:bg-gray-700"></div>
                        <span>Sem dados</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-red-200 dark:bg-red-900/50"></div>
                        <span>Não tomou</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span>Baixa</span>
                        <div className="flex gap-1">
                            <div className="w-3 h-3 rounded-sm bg-emerald-200 dark:bg-emerald-800"></div>
                            <div className="w-3 h-3 rounded-sm bg-emerald-400 dark:bg-emerald-600"></div>
                            <div className="w-3 h-3 rounded-sm bg-emerald-600 dark:bg-emerald-400"></div>
                        </div>
                        <span>Alta</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdherenceCalendar;
