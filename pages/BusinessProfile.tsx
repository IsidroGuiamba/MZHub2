
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_BUSINESSES } from '../constants';
import { User, SubscriptionTier } from '../types';

interface BusinessProfileProps {
  user: User | null;
}

const BusinessProfile: React.FC<BusinessProfileProps> = ({ user }) => {
  const { id } = useParams();
  const business = MOCK_BUSINESSES.find((b) => b.id === id);
  const [activeTab, setActiveTab] = useState<'info' | 'reviews' | 'gallery'>('info');

  if (!business) return <div className="p-20 text-center">Negócio não encontrado.</div>;

  const isPremium = business.tier === SubscriptionTier.PREMIUM;

  return (
    <div className={`min-h-screen pb-20 ${isPremium ? 'bg-gray-50' : 'bg-white'}`}>
      {/* Dynamic Header based on Tier */}
      <div className={`relative ${isPremium ? 'h-screen' : 'h-[500px]'} flex items-center overflow-hidden`}>
        <img src={business.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-white text-center md:text-left space-y-6 animate-in slide-in-from-bottom-10 duration-700">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 text-xs font-black uppercase tracking-[0.2em]">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Disponível para Agendamento
          </div>
          <h1 className={`${isPremium ? 'text-6xl lg:text-8xl' : 'text-4xl lg:text-6xl'} font-black tracking-tight leading-none`}>
            {business.name}
          </h1>
          <p className="text-xl lg:text-2xl text-white/80 max-w-2xl font-light">
            {business.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <button className="px-10 py-5 bg-blue-600 text-white font-black rounded-3xl shadow-2xl hover:bg-blue-700 transition transform hover:scale-105 active:scale-95">
              Contactar Agora
            </button>
            <button className="px-10 py-5 bg-white/10 backdrop-blur-md text-white font-black rounded-3xl border border-white/20 hover:bg-white/20 transition">
              Ver Portfólio
            </button>
          </div>
        </div>

        {isPremium && (
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce opacity-50">
             ↓ desliza para ver mais
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="grid lg:grid-cols-12 gap-12">
           <div className="lg:col-span-8 space-y-12">
              {/* Features List for LP Style */}
              <section className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-gray-100">
                 <h2 className="text-3xl font-black mb-8">Nossos Diferenciais</h2>
                 <div className="grid md:grid-cols-2 gap-8">
                    {[
                      { t: 'Atendimento Rápido', d: 'Respondemos em menos de 10 minutos via Chat.' },
                      { t: 'Profissionais Certificados', d: 'Equipa com mais de 10 anos de experiência local.' },
                      { t: 'Localização Central', d: 'Fácil acesso no coração de Maputo.' },
                      { t: 'Preços Justos', d: 'Qualidade premium que cabe no teu bolso.' }
                    ].map((f, i) => (
                      <div key={i} className="space-y-2">
                         <h4 className="font-black text-blue-600 uppercase text-xs tracking-widest">{f.t}</h4>
                         <p className="text-gray-500 text-sm leading-relaxed">{f.d}</p>
                      </div>
                    ))}
                 </div>
              </section>

              {/* Dynamic Content Tabs */}
              <div className="bg-white rounded-[3.5rem] shadow-xl border border-gray-50 overflow-hidden">
                <div className="flex border-b">
                   {['serviços', 'avaliações', 'galeria'].map(t => (
                     <button 
                       key={t}
                       onClick={() => setActiveTab(t === 'serviços' ? 'info' : t === 'avaliações' ? 'reviews' : 'gallery' as any)}
                       className={`flex-1 py-6 text-xs font-black uppercase tracking-widest transition ${activeTab === (t === 'serviços' ? 'info' : t === 'avaliações' ? 'reviews' : 'gallery') ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-blue-600'}`}
                     >
                       {t}
                     </button>
                   ))}
                </div>
                <div className="p-12">
                   {activeTab === 'info' && (
                      <div className="space-y-6">
                         <div className="grid grid-cols-2 gap-4">
                            {[1, 2, 3, 4].map(s => (
                              <div key={s} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 flex justify-between items-center group hover:bg-white hover:shadow-xl transition duration-500">
                                 <div>
                                    <p className="font-bold">Serviço Premium {s}</p>
                                    <p className="text-[10px] text-gray-400">60 Minutos</p>
                                 </div>
                                 <span className="text-blue-600 font-black">500 MT</span>
                              </div>
                            ))}
                         </div>
                      </div>
                   )}
                   {activeTab === 'gallery' && (
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                          <div key={i} className="aspect-square bg-gray-100 rounded-[2rem] overflow-hidden group">
                             <img src={`https://picsum.photos/seed/img${i}/400/400`} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                          </div>
                        ))}
                     </div>
                   )}
                </div>
              </div>
           </div>

           {/* Sidebar Info */}
           <div className="lg:col-span-4 space-y-8">
              <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 sticky top-24">
                 <div className="text-center mb-8">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Classificação Média</p>
                    <div className="text-6xl font-black text-gray-900">{business.rating}</div>
                    <div className="text-yellow-400 text-xl mt-2">★★★★★</div>
                    <p className="text-xs text-gray-400 mt-2">Baseado em {business.reviewCount} clientes reais</p>
                 </div>
                 <div className="space-y-4">
                    <button className="w-full py-5 bg-green-600 text-white font-black rounded-3xl shadow-xl hover:bg-green-700 transition transform hover:scale-105">
                       WhatsApp Direto
                    </button>
                    <button className="w-full py-5 border-2 border-gray-100 text-gray-900 font-black rounded-3xl hover:bg-gray-50 transition">
                       Ver Mapa Local
                    </button>
                 </div>
                 <div className="mt-10 pt-10 border-t border-gray-50 space-y-4">
                    <div className="flex items-center gap-4 text-sm">
                       <span className="text-gray-400">📞</span>
                       <span className="font-bold">{business.phoneNumber}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                       <span className="text-gray-400">📍</span>
                       <span className="font-bold">{business.location.neighborhood}, Maputo</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;
