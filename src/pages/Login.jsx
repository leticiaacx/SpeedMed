import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, ArrowRight, Lock, Mail } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 p-4 transition-colors">
            <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-3xl shadow-xl overflow-hidden transition-colors">
                <div className="p-10">
                    <div className="flex justify-center mb-8">
                        <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-200 dark:shadow-none">
                            <Stethoscope className="w-8 h-8 text-white" />
                        </div>
                    </div>

                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-sky-900 dark:text-white mb-2">Área do Profissional</h1>
                        <p className="text-sky-500 dark:text-gray-400">Acesse para gerenciar seus pacientes</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-sky-700 dark:text-gray-300 ml-1">Email Profissional</label>
                            <div className="relative">
                                <Mail className="w-5 h-5 text-sky-300 absolute left-4 top-1/2 -translate-y-1/2" />
                                <input
                                    type="email"
                                    required
                                    placeholder="dr.exemplo@speedmed.com"
                                    className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-gray-700 border border-sky-100 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-100 dark:focus:ring-blue-900 focus:border-sky-500 dark:text-white transition-all font-medium placeholder:text-sky-200 dark:placeholder:text-gray-500"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-sky-700 dark:text-gray-300 ml-1">Senha</label>
                            <div className="relative">
                                <Lock className="w-5 h-5 text-sky-300 absolute left-4 top-1/2 -translate-y-1/2" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-gray-700 border border-sky-100 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-100 dark:focus:ring-blue-900 focus:border-sky-500 dark:text-white transition-all font-medium placeholder:text-sky-200 dark:placeholder:text-gray-500"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-sky-200 text-sky-600 focus:ring-sky-500" />
                                <span className="text-sky-500">Lembrar-me</span>
                            </label>
                            <button type="button" className="text-sky-600 font-medium hover:text-sky-700">Esqueci a senha</button>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-sky-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-sky-200 hover:bg-sky-600 hover:shadow-xl hover:shadow-sky-300 transition-all flex items-center justify-center gap-2 group"
                        >
                            <span>Entrar no Sistema</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>

                <div className="bg-white dark:bg-gray-700/50 p-6 text-center text-sm text-sky-300 dark:text-gray-400 border-t border-sky-50 dark:border-gray-700">
                    Protegido por criptografia de ponta a ponta
                </div>
            </div>
        </div>
    );
};

export default Login;
