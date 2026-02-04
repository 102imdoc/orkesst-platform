'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Erro ao realizar login');
            }

            // Redirecionar para o dashboard operacional
            router.push('/operational/dashboard');
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-background">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
            </div>

            <main className="login-content animate-fade-in">
                <header className="login-header">
                    <div className="logo-symbol">O</div>
                    <h1>Orkesst <span className="text-gradient">Intelligence</span></h1>
                    <p className="subtitle">SST Operational OS v1.1</p>
                </header>

                <div className="glass login-card">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="email">E-mail corporativo</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="ex: admin.piloto@orkesst.com.br"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="username"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Senha</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />
                        </div>

                        {error && (
                            <div className="error-message">
                                <span>⚠️</span> {error}
                            </div>
                        )}

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="btn-primary"
                        >
                            {loading ? 'Autenticando...' : 'Entrar na Plataforma'}
                        </button>
                    </form>

                    <footer className="card-footer">
                        <p>Ambiente Pilot - Acesso Restrito</p>
                    </footer>
                </div>

                <footer className="login-footer">
                    <p>© 2026 Orkesst. Todos os direitos reservados.</p>
                </footer>
            </main>

            <style jsx>{`
                .login-wrapper {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    padding: 2rem;
                    background: #020617;
                    overflow: hidden;
                }

                .login-background {
                    position: absolute;
                    inset: 0;
                    z-index: 0;
                }

                .blob {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(80px);
                    opacity: 0.15;
                    animation: float 20s infinite alternate ease-in-out;
                }

                .blob-1 {
                    width: 500px;
                    height: 500px;
                    background: #6366f1;
                    top: -100px;
                    right: -100px;
                }

                .blob-2 {
                    width: 400px;
                    height: 400px;
                    background: #06b6d4;
                    bottom: -50px;
                    left: -50px;
                    animation-delay: -5s;
                }

                @keyframes float {
                    from { transform: translate(0, 0) scale(1); }
                    to { transform: translate(50px, 50px) scale(1.1); }
                }

                .login-content {
                    width: 100%;
                    max-width: 420px;
                    position: relative;
                    z-index: 10;
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                }

                .login-header {
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.75rem;
                }

                .logo-symbol {
                    width: 48px;
                    height: 48px;
                    background: linear-gradient(135deg, #6366f1, #4f46e5);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 900;
                    font-size: 1.5rem;
                    color: white;
                    box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3);
                    margin-bottom: 0.5rem;
                }

                .text-gradient {
                    background: linear-gradient(to right, #818cf8, #c084fc);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .subtitle {
                    color: #94a3b8;
                    font-size: 0.875rem;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                }

                .login-card {
                    padding: 2.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                    background: rgba(15, 23, 42, 0.6);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                    margin-bottom: 1.25rem;
                }

                .form-group label {
                    font-size: 0.8125rem;
                    font-weight: 500;
                    color: #94a3b8;
                    margin-left: 0.25rem;
                }

                .form-group input {
                    background: rgba(2, 6, 23, 0.8);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 8px;
                    padding: 0.875rem 1rem;
                    color: white;
                    font-size: 0.9375rem;
                    transition: all 0.2s;
                }

                .form-group input:focus {
                    outline: none;
                    border-color: #6366f1;
                    background: rgba(2, 6, 23, 1);
                    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
                }

                .error-message {
                    background: rgba(239, 68, 68, 0.1);
                    border: 1px solid rgba(239, 68, 68, 0.2);
                    padding: 0.75rem;
                    border-radius: 8px;
                    color: #f87171;
                    font-size: 0.8125rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    margin-bottom: 1.25rem;
                }

                .btn-primary {
                    width: 100%;
                    background: #6366f1;
                    color: white;
                    border: none;
                    padding: 0.875rem;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 0.9375rem;
                    cursor: pointer;
                    transition: all 0.2s;
                    box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.2);
                }

                .btn-primary:hover {
                    background: #4f46e5;
                    transform: translateY(-1px);
                    box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3);
                }

                .btn-primary:active {
                    transform: translateY(0);
                }

                .btn-primary:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                    transform: none;
                }

                .card-footer {
                    margin-top: 1rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                    text-align: center;
                }

                .card-footer p {
                    font-size: 0.75rem;
                    color: #64748b;
                    letter-spacing: 0.02em;
                }

                .login-footer {
                    text-align: center;
                }

                .login-footer p {
                    font-size: 0.75rem;
                    color: #475569;
                }
            `}</style>
        </div>
    );
}
