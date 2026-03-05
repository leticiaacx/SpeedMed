import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, FileText, Dna, Pill, ArrowLeft, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import AdherenceCalendar from '../components/AdherenceCalendar';

const PatientDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('anamnese');

    // Mock Data
    const patient = {
        id: 1,
        name: 'João Silva',
        age: 45,
        bloodType: 'O+',
        height: '1.78m',
        weight: '82kg',
        interactions: 12
    };

    const tabs = [
        { id: 'anamnese', label: 'Anamnese', icon: FileText },
        { id: 'genetica', label: 'Hereditariedade', icon: Dna },
        { id: 'medicacoes', label: 'Medicações', icon: Pill },
    ];

    return (
        <div className="space-y-6">
            <button
                onClick={() => navigate('/patients')}
                className="flex items-center gap-2 text-sky-500 hover:text-sky-600 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar para Pacientes</span>
            </button>

            {/* Patient Header */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm flex flex-col md:flex-row items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-blue-900/40 flex items-center justify-center text-3xl font-bold text-sky-600 dark:text-blue-400">
                    {patient.name.charAt(0)}
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-2xl font-bold text-sky-900 dark:text-white">{patient.name}</h1>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2 text-sm text-sky-500 dark:text-gray-400">
                        <span className="bg-white border border-sky-100 dark:border-gray-600 dark:bg-gray-700 px-3 py-1 rounded-full">Idade: {patient.age} anos</span>
                        <span className="bg-white border border-sky-100 dark:border-gray-600 dark:bg-gray-700 px-3 py-1 rounded-full">Tipo Sanguíneo: {patient.bloodType}</span>
                        <span className="bg-white border border-sky-100 dark:border-gray-600 dark:bg-gray-700 px-3 py-1 rounded-full">Altura: {patient.height}</span>
                        <span className="bg-white border border-sky-100 dark:border-gray-600 dark:bg-gray-700 px-3 py-1 rounded-full">Peso: {patient.weight}</span>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="bg-sky-500 text-white px-4 py-2 rounded-xl font-medium hover:bg-sky-600 transition-colors">
                        Nova Consulta
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-sky-100 dark:border-gray-700">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors border-b-2 ${activeTab === tab.id
                            ? 'border-sky-500 text-sky-600'
                            : 'border-transparent text-sky-400 hover:text-sky-600'
                            }`}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="space-y-6">
                {activeTab === 'anamnese' && (
                    <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-sm space-y-6">
                        <h2 className="text-lg font-bold text-sky-900 border-b border-sky-100 pb-4">Ficha de Anamnese</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-sky-700 mb-2">Queixa Principal</label>
                                <textarea
                                    className="w-full p-3 bg-white rounded-xl border border-sky-200 focus:outline-none focus:border-sky-500"
                                    rows="3"
                                    defaultValue="Dores frequentes no peito após esforço físico moderado."
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-sky-700 mb-2">Histórico da Doença Atual</label>
                                <textarea
                                    className="w-full p-3 bg-white rounded-xl border border-sky-200 focus:outline-none focus:border-sky-500"
                                    rows="3"
                                    defaultValue="Paciente relata início dos sintomas há 3 semanas. Dor tipo compressiva, irradia para braço esquerdo."
                                ></textarea>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold text-sky-900 dark:text-white mb-4 flex items-center gap-2">
                                <AlertCircle className="w-5 h-5 text-amber-500" />
                                Fatores de Risco & Hábitos
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {['Tabagismo', 'Sedentarismo', 'Colesterol Alto', 'Estresse'].map(item => (
                                    <div key={item} className="flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg border border-red-100">
                                        <AlertCircle className="w-4 h-4" />
                                        <span className="text-sm font-medium">{item}</span>
                                    </div>
                                ))}
                                {['Etilismo', 'Diabetes'].map(item => (
                                    <div key={item} className="flex items-center gap-2 p-3 bg-green-50 text-green-700 rounded-lg border border-green-100">
                                        <CheckCircle className="w-4 h-4" />
                                        <span className="text-sm font-medium">Não: {item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'genetica' && (
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <Dna className="w-5 h-5 text-purple-600" />
                            Rastreamento de Doenças Hereditárias
                        </h2>

                        <div className="space-y-4">
                            <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-purple-900">Hipertensão Arterial Sistemática</h4>
                                        <p className="text-sm text-purple-700 mt-1">Histórico: Pai e Avô Paterno</p>
                                    </div>
                                    <span className="bg-purple-200 text-purple-800 text-xs font-bold px-2 py-1 rounded-lg">Alto Risco</span>
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-yellow-50 border border-yellow-100">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-yellow-900">Diabetes Mellitus Tipo 2</h4>
                                        <p className="text-sm text-yellow-700 mt-1">Histórico: Mãe (diagnóstico tardio)</p>
                                    </div>
                                    <span className="bg-yellow-200 text-yellow-800 text-xs font-bold px-2 py-1 rounded-lg">Médio Risco</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'medicacoes' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Current Meds */}
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm">
                                <h3 className="font-bold text-sky-900 dark:text-white mb-4 text-lg">Medicações em Uso</h3>
                                <div className="space-y-3">
                                    {[
                                        { name: 'Losartana Potássica', dose: '50mg', freq: '1x ao dia (Manhã)', start: '10/01/2025' },
                                        { name: 'Atenolol', dose: '25mg', freq: '2x ao dia (12/12h)', start: '15/02/2025' }
                                    ].map((med, i) => (
                                        <div key={i} className="flex justify-between items-center p-3 bg-white dark:bg-blue-900/20 rounded-xl border border-sky-100 dark:border-blue-900/40">
                                            <div>
                                                <p className="font-bold text-sky-900 dark:text-blue-300">{med.name}</p>
                                                <p className="text-xs text-sky-700 dark:text-blue-400">{med.dose} • {med.freq}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-sky-400 dark:text-gray-400">Início</p>
                                                <p className="text-sm font-medium text-sky-700 dark:text-gray-300">{med.start}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Past Meds */}
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-sky-100 dark:border-gray-700 shadow-sm opacity-80">
                                <h3 className="font-bold text-sky-500 dark:text-gray-400 mb-4 text-lg">Histórico de Medicações (Passado)</h3>
                                <div className="space-y-3">
                                    {[
                                        { name: 'Hidroclorotiazida', dose: '25mg', reason: 'Substituído por tosse seca', end: '09/01/2025' },
                                    ].map((med, i) => (
                                        <div key={i} className="flex justify-between items-center p-3 bg-white dark:bg-gray-700/50 rounded-xl border border-sky-100 dark:border-gray-600">
                                            <div>
                                                <p className="font-semibold text-sky-700 dark:text-gray-300">{med.name}</p>
                                                <p className="text-xs text-sky-500 dark:text-gray-400">{med.dose}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-red-500 dark:text-red-400 font-medium">{med.reason}</p>
                                                <p className="text-xs text-sky-400">Fim: {med.end}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Adherence Calendar */}
                        <AdherenceCalendar />
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientDetails;
