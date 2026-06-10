'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        
        setMessage({ type: 'success', text: 'Login efetuado com sucesso! Redirecionando...' });
        setTimeout(() => { router.push('/dashboard'); }, 1500);
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          phone: phone || undefined,
          options: { data: { name: name } },
        });
        if (error) throw error;
        setMessage({ type: 'success', text: 'Registo efetuado! Verifica o teu email para confirmar.' });
      }
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Ocorreu um erro.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-center items-center px-4 font-sans">
      <div className="max-w-md w-full bg-white border border-neutral-200/60 p-8 rounded-2xl shadow-xl shadow-neutral-200/50">
        
        {/* Identidade da Marca */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber-500/10 text-amber-600 mb-4 text-2xl font-black border border-amber-500/20">
            B
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">
            {isLogin ? 'Aceder à Plataforma' : 'Registar o meu Negócio'}
          </h1>
          <p className="text-neutral-500 mt-1 text-sm">
            {isLogin ? 'Gerencia a tua agenda e marcações' : 'Cria a tua conta e começa em minutos'}
          </p>
        </div>

        {/* Alternador de Abas (Tabs) */}
        <div className="flex bg-neutral-100 p-1 rounded-xl mb-6 border border-neutral-200">
          <button
            type="button"
            onClick={() => { setIsLogin(true); setMessage(null); }}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${isLogin ? 'bg-white text-amber-600 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'}`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => { setIsLogin(false); setMessage(null); }}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${!isLogin ? 'bg-white text-amber-600 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'}`}
          >
            Criar Conta
          </button>
        </div>

        {/* Mensagens de Feedback */}
        {message && (
          <div className={`p-4 rounded-xl mb-6 text-sm border ${message.type === 'success' ? 'bg-emerald-50/60 border-emerald-200 text-emerald-700' : 'bg-rose-50/60 border-rose-200 text-rose-700'}`}>
            {message.text}
          </div>
        )}

        {/* Formulário */}
        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Carlos Silva"
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">Telemóvel (Opcional)</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex: 912345678"
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-sm"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemplo@email.com"
              className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">Palavra-passe</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-neutral-900 hover:bg-neutral-800 disabled:bg-neutral-400 text-white font-bold py-3 px-4 rounded-xl transition-colors mt-6 text-sm flex justify-center items-center shadow-md shadow-neutral-900/10"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : isLogin ? (
              'Entrar na Conta'
            ) : (
              'Concluir Registo'
            )}
          </button>
        </form>

      </div>
    </div>
  );
}