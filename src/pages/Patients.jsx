import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, MoreVertical, FileText, Phone, Mail } from 'lucide-react';

const Patients = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    // Mock data
    const patients = [
        { id: 1, name: 'João Silva', age: 45, phone: '(11) 99999-1234', email: 'joao.silva@email.com', lastVisit: '10/10/2025', status: 'Ativo' },
        { id: 2, name: 'Maria Santos', age: 32, phone: '(11) 98888-5678', email: 'maria.s@email.com', lastVisit: '05/11/2025', status: 'Ativo' },
        { id: 3, name: 'José Oliveira', age: 67, phone: '(11) 97777-9012', email: 'jose.oliveira@email.com', lastVisit: '15/09/2025', status: 'Inativo' },
        { id: 4, name: 'Ana Costa', age: 28, phone: '(11) 96666-3456', email: 'ana.costa@email.com', lastVisit: '20/10/2025', status: 'Ativo' },
        { id: 5, name: 'Pedro Souza', age: 54, phone: '(11) 95555-7890', email: 'pedro.souza@email.com', lastVisit: '01/10/2025', status: 'Ativo' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-sky-900 dark:text-white">Pacientes</h1>
                    <p className="text-sky-500 dark:text-gray-400 mt-1">Gerencie os registros médicos e informações dos pacientes.</p>
                </div>
                <button className="flex items-center gap-2 bg-sky-500 text-white px-4 py-2.5 rounded-xl hover:bg-sky-600 transition-colors font-medium shadow-lg shadow-sky-200 dark:shadow-none">
                    <Plus className="w-5 h-5" />
                    <span>Novo Paciente</span>
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm overflow-hidden transition-colors">
                <div className="p-4 border-b border-sky-100 dark:border-gray-700 bg-white dark:bg-gray-800/50">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sky-300" />
                        <input
                            type="text"
                            placeholder="Buscar pacientes por nome, CPF ou email..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-700 border border-sky-100 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-100 dark:focus:ring-blue-900 focus:border-sky-400 dark:text-white transition-all placeholder:text-sky-300 dark:placeholder:text-gray-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white dark:bg-gray-700/50 border-b border-sky-100 dark:border-gray-700">
                                <th className="px-6 py-4 text-xs font-semibold text-sky-400 dark:text-gray-400 uppercase tracking-wider">Nome</th>
                                <th className="px-6 py-4 text-xs font-semibold text-sky-400 dark:text-gray-400 uppercase tracking-wider">Contato</th>
                                <th className="px-6 py-4 text-xs font-semibold text-sky-400 dark:text-gray-400 uppercase tracking-wider">Última Visita</th>
                                <th className="px-6 py-4 text-xs font-semibold text-sky-400 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-sky-400 dark:text-gray-400 uppercase tracking-wider">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
                            {patients.map((patient) => (
                                <tr
                                    key={patient.id}
                                    onClick={() => navigate(`/patients/${patient.id}`)}
                                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-blue-900/40 flex items-center justify-center text-sky-600 dark:text-blue-400 font-bold shrink-0">
                                                {patient.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sky-900 dark:text-white">{patient.name}</p>
                                                <p className="text-xs text-sky-400 dark:text-gray-400">{patient.age} anos</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 text-sm text-sky-600 dark:text-gray-300">
                                                <Phone className="w-3.5 h-3.5" />
                                                {patient.phone}
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-sky-600 dark:text-gray-300">
                                                <Mail className="w-3.5 h-3.5" />
                                                {patient.email}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-sky-600 dark:text-gray-300">{patient.lastVisit}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${patient.status === 'Ativo'
                                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                                                : 'bg-sky-100 dark:bg-gray-700/50 text-sky-800 dark:text-gray-300'
                                                }`}
                                        >
                                            {patient.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-sky-300 hover:text-sky-600 dark:hover:text-gray-200 p-1 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t border-gray-50 dark:border-gray-700 flex justify-center">
                    <button className="text-sm text-sky-500 dark:text-gray-400 hover:text-sky-600 dark:hover:text-blue-400 font-medium transition-colors">Carregar mais</button>
                </div>
            </div>
        </div>
    );
};

export default Patients;
