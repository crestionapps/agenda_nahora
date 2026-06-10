// src/app/admin/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSalons: 0,
    totalRevenue: 0,
    activeSubscriptions: 0,
    smsDispatched: 0
  });

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }

      // [Segurança Futura]: Aqui vais validar se o user.email é o teu ou se tem a role 'admin'
      
      // Simulando dados iniciais enquanto não puxamos do Supabase
      setStats({
        totalSalons: 12,
        totalRevenue: 349.00,
        activeSubscriptions: 9,
        smsDispatched: 1420
      });
      
      setLoading(false);
    };

    checkAdmin();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex justify-center items-center">
        <div className="animate-spin h-8 w-8 border-4 border-amber-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 font-sans flex">
      
      {/* Barra Lateral de Navegação (Sidebar) */}
      <aside className="w-64 bg-white border-r border-neutral-200 p-6 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center font-black text-xl">
              B
            </div>
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block">SaaS Admin</span>
              <span className="text-sm font-bold text-neutral-900">Painel Geral</span>
            </div>
          </div>

          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-neutral-100 text-neutral-900 font-semibold text-sm transition-all">
              📊 Visão Geral
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 font-medium text-sm transition-all">
              🏬 Salões Parceiros
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 font-medium text-sm transition-all">
              💳 Faturação e Planos
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 font-medium text-sm transition-all">
              💬 Logs de SMS/IA
            </a>
          </nav>
        </div>

        <button 
          onClick={async () => { await supabase.auth.signOut(); router.push('/login'); }}
          className="text-left px-4 py-2.5 text-neutral-500 hover:text-rose-600 text-sm font-medium rounded-xl hover:bg-rose-50 transition-all"
        >
          🚪 Sair da Plataforma
        </button>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center pb-6 mb-8 border-b border-neutral-200">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">Métricas Globais da Plataforma</h1>
            <p className="text-neutral-500 text-sm mt-0.5">Acompanha a saúde do teu ecossistema de agendamentos em tempo real.</p>
          </div>
          <div className="flex gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              ● Sistemas OK
            </span>
          </div>
        </header>

        {/* Cards de Métricas de Negócio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-neutral-400 text-xs font-bold uppercase tracking-wider">Total de Salões</h3>
            <p className="text-3xl font-black text-neutral-900 mt-2">{stats.totalSalons}</p>
            <span className="text-xs text-emerald-600 font-medium mt-1 inline-block">↑ 2 novos esta semana</span>
          </div>
          
          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-neutral-400 text-xs font-bold uppercase tracking-wider">Faturação Mensal (MRR)</h3>
            <p className="text-3xl font-black text-neutral-900 mt-2">{stats.totalRevenue.toFixed(2)}€</p>
            <span className="text-xs text-neutral-400 font-medium mt-1 inline-block">Baseado em subscrições Stripe</span>
          </div>

          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-neutral-400 text-xs font-bold uppercase tracking-wider">Subscrições Ativas</h3>
            <p className="text-3xl font-black text-neutral-900 mt-2">{stats.activeSubscriptions}</p>
            <span className="text-xs text-neutral-500 font-medium mt-1 inline-block">Taxa de conversão: 75%</span>
          </div>

          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-neutral-400 text-xs font-bold uppercase tracking-wider">SMS Disparados (Brevo)</h3>
            <p className="text-3xl font-black text-neutral-900 mt-2">{stats.smsDispatched}</p>
            <span className="text-xs text-amber-600 font-medium mt-1 inline-block">Custo total est.: ~42.60€</span>
          </div>
        </div>

        {/* Lista de Salões Recentes */}
        <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-neutral-200 flex justify-between items-center">
            <h2 className="text-lg font-bold text-neutral-900">Últimos Salões Registados</h2>
            <button className="text-xs font-bold text-amber-600 hover:text-amber-700">Ver todos os parceiros →</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                  <th className="px-6 py-3">Nome do Salão</th>
                  <th className="px-6 py-3">Responsável</th>
                  <th className="px-6 py-3">Plano</th>
                  <th className="px-6 py-3">Data de Registo</th>
                  <th className="px-6 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                <tr className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-neutral-900">Barbearia Elitista</td>
                  <td className="px-6 py-4 text-neutral-500">Carlos Antunes</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">Ouro</span>
                  </td>
                  <td className="px-6 py-4 text-neutral-400">Hoje às 09:14</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-xs font-bold text-neutral-600 hover:text-neutral-900 bg-neutral-100 px-3 py-1.5 rounded-lg border border-neutral-200 transition-all">Gerir</button>
                  </td>
                </tr>
                <tr className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-neutral-900">Studio Glamour Coiffure</td>
                  <td className="px-6 py-4 text-neutral-500">Mariana Costa</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 border border-neutral-200">Bronze</span>
                  </td>
                  <td className="px-6 py-4 text-neutral-400">08 Jun 2026</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-xs font-bold text-neutral-600 hover:text-neutral-900 bg-neutral-100 px-3 py-1.5 rounded-lg border border-neutral-200 transition-all">Gerir</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}