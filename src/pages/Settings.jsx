import React from 'react';
import { User, Bell, Lock, Globe, Moon } from 'lucide-react';

const Settings = () => {
    return (
        <div className="max-w-4xl">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-sky-900 dark:text-white">Configurações</h1>
                <p className="text-sky-500 dark:text-gray-400 mt-1">Gerencie suas preferências e configurações da conta.</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3">
                    {/* Sidebar Settings Nav */}
                    <div className="bg-white dark:bg-gray-700/30 border-r border-sky-100 dark:border-gray-700 p-4">
                        <nav className="space-y-1">
                            {[
                                { icon: User, label: 'Perfil', active: true },
                                { icon: Bell, label: 'Notificações', active: false },
                                { icon: Lock, label: 'Segurança', active: false },
                                { icon: Globe, label: 'Idioma & Região', active: false },
                                { icon: Moon, label: 'Aparência', active: false },
                            ].map((item) => (
                                <button
                                    key={item.label}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left text-sm font-medium ${item.active
                                        ? 'bg-white dark:bg-gray-700 text-sky-600 dark:text-blue-400 shadow-sm border border-sky-100 dark:border-gray-600'
                                        : 'text-sky-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-sky-900 dark:hover:text-gray-200'
                                        }`}
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content Area */}
                    <div className="col-span-2 p-8 space-y-8">
                        <div>
                            <h2 className="text-lg font-bold text-sky-900 dark:text-white mb-4">Informações do Perfil</h2>
                            <div className="flex items-center gap-6 mb-6">
                                <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-700 border-4 border-white dark:border-gray-800 shadow-sm flex items-center justify-center text-2xl font-bold text-sky-400 dark:text-gray-500">
                                    DR
                                </div>
                                <div>
                                    <button className="bg-white dark:bg-gray-700 border border-sky-200 dark:border-gray-600 text-sky-700 dark:text-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                                        Alterar Foto
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-sky-700 dark:text-gray-300 mb-1">Nome</label>
                                        <input type="text" className="w-full px-4 py-2 rounded-lg border border-sky-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sky-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-100 dark:focus:ring-blue-900 focus:border-sky-400 transition-all" defaultValue="Felipe" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-sky-700 dark:text-gray-300 mb-1">Sobrenome</label>
                                        <input type="text" className="w-full px-4 py-2 rounded-lg border border-sky-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sky-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-100 dark:focus:ring-blue-900 focus:border-sky-400 transition-all" defaultValue="Silva" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-sky-700 dark:text-gray-300 mb-1">Email</label>
                                    <input type="email" className="w-full px-4 py-2 rounded-lg border border-sky-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sky-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-100 dark:focus:ring-blue-900 focus:border-sky-400 transition-all" defaultValue="dr.felipe@speedmed.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-sky-700 dark:text-gray-300 mb-1">Especialidade</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-sky-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sky-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-100 dark:focus:ring-blue-900 focus:border-sky-400 transition-all" defaultValue="Cardiologia" />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-sky-100 dark:border-gray-700 flex justify-end gap-3">
                            <button className="px-4 py-2 text-sky-600 dark:text-gray-400 font-medium hover:text-sky-900 dark:hover:text-white">Cancelar</button>
                            <button className="bg-sky-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-sky-600 transition-colors">Salvar Alterações</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
