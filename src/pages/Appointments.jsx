import React from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, User, ChevronRight, Plus } from 'lucide-react';

const Appointments = () => {
    const appointments = [
        { id: 1, patient: 'João Silva', type: 'Checkup Geral', date: '04 Fev 2026', time: '09:00', status: 'Confirmado', doctor: 'Dr. Felipe' },
        { id: 2, patient: 'Maria Santos', type: 'Retorno', date: '04 Fev 2026', time: '10:30', status: 'Pendente', doctor: 'Dr. Felipe' },
        { id: 3, patient: 'Ana Costa', type: 'Consulta Inicial', date: '05 Fev 2026', time: '14:00', status: 'Confirmado', doctor: 'Dr. Felipe' },
        { id: 4, patient: 'Pedro Souza', type: 'Exames', date: '05 Fev 2026', time: '16:15', status: 'Cancelado', doctor: 'Dr. Felipe' },
        { id: 5, patient: 'Carla Dias', type: 'Checkup Geral', date: '06 Fev 2026', time: '08:45', status: 'Confirmado', doctor: 'Dr. Felipe' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-sky-900 dark:text-white">Agendamentos</h1>
                    <p className="text-sky-500 dark:text-gray-400 mt-1">Visualize e gerencie sua agenda médica.</p>
                </div>
                <button className="flex items-center gap-2 bg-sky-500 text-white px-4 py-2.5 rounded-xl hover:bg-sky-600 transition-colors font-medium shadow-lg shadow-sky-200 dark:shadow-none">
                    <Plus className="w-5 h-5" />
                    <span>Novo Agendamento</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Calendar Widget Placeholder */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm">
                        <h3 className="font-semibold text-sky-900 dark:text-white mb-4">Fevereiro 2026</h3>
                        {/* Simplified Calendar Visual */}
                        <div className="grid grid-cols-7 gap-2 text-center text-sm">
                            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => <div key={d} className="text-sky-400 dark:text-gray-500 font-medium py-1">{d}</div>)}
                            {Array.from({ length: 28 }, (_, i) => (
                                <div key={i} className={`py-2 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 ${i === 3 ? 'bg-sky-500 text-white hover:bg-sky-600' : 'text-sky-600 dark:text-gray-300'}`}>
                                    {i + 1}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-sky-100 dark:border-gray-700">
                        <h3 className="font-semibold text-sky-900 dark:text-white mb-2">Próximo Horário Livre</h3>
                        <p className="text-sky-600 dark:text-blue-400 text-sm mb-4">Você tem um horário disponível hoje à tarde.</p>
                        <div className="flex items-center gap-2 text-sky-700 dark:text-blue-300 font-medium bg-white/50 dark:bg-gray-800/50 p-3 rounded-xl border border-sky-100 dark:border-gray-700">
                            <Clock className="w-5 h-5" />
                            <span>Hoje, 15:30</span>
                        </div>
                    </div>
                </div>

                {/* Appointments List */}
                <div className="lg:col-span-2 space-y-4">
                    <h3 className="font-semibold text-sky-900 dark:text-white">Próximos Agendamentos</h3>
                    {appointments.map((apt) => (
                        <div key={apt.id} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group">
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col items-center justify-center w-14 h-14 bg-white dark:bg-gray-700 rounded-xl border border-sky-100 dark:border-gray-600">
                                    <span className="text-xs text-sky-500 dark:text-gray-400 font-medium uppercase">{apt.date.split(' ')[1]}</span>
                                    <span className="text-xl font-bold text-sky-900 dark:text-white">{apt.date.split(' ')[0]}</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sky-900 dark:text-white text-lg">{apt.patient}</h4>
                                    <div className="flex items-center gap-3 text-sm text-sky-400 dark:text-gray-400 mt-1">
                                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {apt.time}</span>
                                        <span className="w-1 h-1 rounded-full bg-sky-200 dark:bg-gray-600"></span>
                                        <span>{apt.type}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${apt.status === 'Confirmado' ? 'bg-green-100 text-green-700' :
                                    apt.status === 'Pendente' ? 'bg-amber-100 text-amber-700' :
                                        'bg-red-100 text-red-700'
                                    }`}>
                                    {apt.status}
                                </span>
                                <button className="p-2 text-sky-300 hover:text-sky-600 hover:bg-gray-50 rounded-lg transition-colors">
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Appointments;
