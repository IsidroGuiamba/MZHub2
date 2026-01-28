
import React, { useState } from 'react';
import { User, SubscriptionTier } from '../types';
import { Link } from 'react-router-dom';

interface MyBusinessPageProps {
  user: User;
}

const MyBusinessPage: React.FC<MyBusinessPageProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'site' | 'posts'>('stats');

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <h2 className="text-4xl font-black text-gray-900 tracking-tight">Gestão do Negócio</h2>
             <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
               user.tier === SubscriptionTier.PREMIUM ? 'bg-yellow-400 text-yellow-900 shadow-lg' : 'bg-blue-600 text-white'
             }`}>
               Plano {user.tier}
             </span>
          </div>
          <p className="text-gray-500">Mzhub.co.mz/p/isidro-barber</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link to="/subscription" className="px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-2xl hover:bg-gray-200 transition">
            🔄 Mudar Plano
          </Link>
          <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl shadow-xl hover:bg-blue-700 transition">
            📢 Criar Anúncio
          </button>
        </div>
      </div>

      {/* Internal Navigation */}
      <div className="flex gap-4 p-1.5 bg-gray-100 rounded-[2rem] mb-12 max-w-lg">
        {['stats', 'site', 'posts'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-[1.5rem] transition ${
              activeTab === tab ? 'bg-white text-blue-600 shadow-md' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab === 'stats' ? 'Estatísticas' : tab === 'site' ? 'Mini-Site' : 'Publicações'}
          </button>
        ))}
      </div>

      {activeTab === 'stats' && (
        <div className="grid md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-5">
           {[
            { label: 'Cliques no WhatsApp', val: '452', trend: '+12%', color: 'text-green-600' },
            { label: 'Visitas ao Perfil', val: '2.4k', trend: '+5%', color: 'text-blue-600' },
            { label: 'Alcance do Feed', val: '12.8k', trend: '+25%', color: 'text-purple-600' },
           ].map((stat, i) => (
             <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">{stat.label}</p>
                <div className="flex items-end gap-3">
                   <p className={`text-5xl font-black ${stat.color}`}>{stat.val}</p>
                   <span className="text-xs font-bold text-green-500 mb-2">{stat.trend}</span>
                </div>
                <div className="absolute -right-4 -bottom-4 text-9xl text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity">📈</div>
             </div>
           ))}
        </div>
      )}

      {activeTab === 'site' && (
        <div className="grid lg:grid-cols-12 gap-12 animate-in fade-in slide-in-from-right-5">
           {/* Editor Sidebar */}
           <div className="lg:col-span-4 space-y-8">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
                 <h3 className="text-xl font-black text-gray-900">Editor de Blocos</h3>
                 <div className="space-y-4">
                    {['Cabeçalho Hero', 'Nossos Serviços', 'Galeria de Fotos', 'Testemunhos', 'Contactos Mapa'].map(block => (
                       <div key={block} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <span className="text-sm font-bold">{block}</span>
                          <input type="checkbox" defaultChecked className="w-5 h-5 rounded-lg border-gray-300 text-blue-600 focus:ring-blue-500" />
                       </div>
                    ))}
                 </div>
                 {user.tier !== SubscriptionTier.PREMIUM && (
                   <div className="p-6 bg-yellow-50 rounded-3xl border border-yellow-100 space-y-3">
                      <p className="text-xs font-bold text-yellow-800 italic">Upgrade para PREMIUM para desbloquear o editor completo e URL dedicada.</p>
                      <Link to="/subscription" className="text-xs font-black text-yellow-600 uppercase hover:underline">Saber Mais →</Link>
                   </div>
                 )}
              </div>
           </div>

           {/* Preview Area */}
           <div className="lg:col-span-8">
              <div className="bg-gray-900 rounded-[3rem] p-4 shadow-2xl relative">
                 <div className="absolute top-8 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-800 rounded-full"></div>
                 <div className="bg-white rounded-[2rem] h-[600px] overflow-hidden">
                    <div className="p-8 text-center space-y-4">
                       <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto"></div>
                       <h4 className="text-2xl font-black">Previsão do Teu Site</h4>
                       <p className="text-sm text-gray-400">Personaliza as cores e blocos acima.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'posts' && (
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 animate-in fade-in zoom-in">
           <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black">Tuas Publicações</h3>
              <button className="px-6 py-2 bg-blue-600 text-white font-bold rounded-full shadow-lg">Novo Post</button>
           </div>
           <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex gap-4 p-4 border rounded-3xl hover:border-blue-200 transition">
                   <div className="w-24 h-24 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={`https://picsum.photos/seed/p${i}/200/200`} className="w-full h-full object-cover" />
                   </div>
                   <div className="flex-grow">
                      <div className="flex justify-between items-start">
                         <h5 className="font-bold text-sm">Post de Exemplo #{i}</h5>
                         <span className="text-[10px] text-gray-400">Ontem</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">Conteúdo da publicação enviada para o feed do MZHub...</p>
                      <div className="mt-3 flex gap-4 text-[10px] font-black uppercase text-blue-600">
                         <span>45 Likes</span>
                         <span>12 Comentários</span>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default MyBusinessPage;
