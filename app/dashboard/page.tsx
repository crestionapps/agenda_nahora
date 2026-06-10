// src/app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
      } else {
        setUser(user);
      }
      loading && setLoading(false);
    };
    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex justify-center items-center">
        <div className="animate-spin h-8 w-8 border-4 border-amber-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 font-sans p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header do Dashboard */}
        <header className="flex justify-between items-center border-b border-neutral-200 pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Painel de Controlo do Gestor de Negócio</h1>
            <p className="text-neutral-500 text-sm mt-1">Sessão iniciada como: <span className="text-amber-600 font-medium">{user?.email}</span></p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-600 hover:text-rose-600 px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-sm"
          >
            Terminar Sessão
          </button>
        </header>

        {/* Cards de Métricas Claras */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-neutral-400 text-xs font-bold uppercase tracking-wider mb-2">Próximos Agendamentos</h3>
            <p className="text-3xl font-black text-neutral-900 mt-2">0</p>
          </div>
          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-neutral-400 text-xs font-bold uppercase tracking-wider mb-2">SMS Consumidos (Brevo)</h3>
            <p className="text-3xl font-black text-neutral-900 mt-2">0 <span className="text-sm font-normal text-neutral-400">/ 100</span></p>
          </div>
          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-neutral-400 text-xs font-bold uppercase tracking-wider mb-2">Estado do Plano</h3>
            </div>
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 mt-2">
                Plano Bronze
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}