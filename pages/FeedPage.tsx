
import React, { useState } from 'react';
import { User, Post, UserRole, SubscriptionTier } from '../types';
import { MOCK_POSTS, CATEGORIES } from '../constants';
import { formatDistanceToNow } from 'date-fns';
import { pt } from 'date-fns/locale';
import { Link } from 'react-router-dom';

interface FeedPageProps {
  user: User | null;
}

const FeedPage: React.FC<FeedPageProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'social' | 'reels'>('social');
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);

  const canPost = user?.role === UserRole.BUSINESS && user.tier !== SubscriptionTier.FREE;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="font-black text-sm uppercase tracking-widest mb-6">Categorias</h3>
            <ul className="space-y-4">
              {CATEGORIES.slice(0, 8).map((cat, idx) => (
                <li key={idx} className="flex items-center justify-between text-sm text-gray-500 hover:text-blue-600 cursor-pointer font-bold group transition">
                  <span className="group-hover:translate-x-1 transition-transform">{cat}</span>
                  <span className="text-[10px] bg-gray-50 px-2 py-1 rounded-full">{Math.floor(Math.random() * 50)}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Feed Content */}
        <main className="lg:col-span-6 space-y-8">
          {/* Post Creation (Restricted) */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden">
            {!canPost && user?.role === UserRole.BUSINESS && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-8 space-y-4">
                 <div className="text-4xl">🔒</div>
                 <p className="font-black text-gray-900">Ativa um Plano para Publicar</p>
                 <Link to="/subscription" className="bg-blue-600 text-white px-6 py-2 rounded-full font-black text-xs uppercase shadow-xl hover:bg-blue-700 transition">
                    Ver Planos Profissionais
                 </Link>
              </div>
            )}
            {user?.role === UserRole.USER && (
               <div className="absolute inset-0 bg-gray-50/50 z-10 flex flex-col items-center justify-center text-center p-8 space-y-2">
                 <p className="font-black text-gray-400 text-xs uppercase tracking-widest">Apenas empresas e profissionais podem publicar</p>
              </div>
            )}
            
            <div className="flex gap-4">
              <img src={user?.avatar || 'https://picsum.photos/100'} alt="" className="w-12 h-12 rounded-2xl shadow-sm" />
              <textarea
                placeholder="Partilha uma promoção ou novidade..."
                className="flex-grow p-4 bg-gray-50 rounded-2xl resize-none focus:ring-2 focus:ring-blue-500 outline-none transition"
                rows={3}
              ></textarea>
            </div>
            <div className="flex justify-between items-center border-t border-gray-50 pt-6 mt-6">
              <div className="flex gap-6 text-xs font-black uppercase text-gray-400 tracking-widest">
                <button className="hover:text-blue-600 transition">📸 Foto</button>
                <button className="hover:text-blue-600 transition">🎥 Vídeo</button>
              </div>
              <button disabled={!canPost} className="px-8 py-3 bg-blue-600 text-white font-black rounded-2xl shadow-xl hover:bg-blue-700 transition disabled:bg-gray-200">
                Publicar
              </button>
            </div>
          </div>

          {/* Posts List */}
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.id} className={`bg-white rounded-[3rem] shadow-sm border overflow-hidden transition-all duration-500 ${post.isBoosted ? 'border-yellow-200 ring-2 ring-yellow-50' : 'border-gray-100 hover:border-blue-200'}`}>
                {post.isBoosted && (
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-[9px] font-black py-1.5 text-center uppercase tracking-widest">
                    Post em Destaque ★
                  </div>
                )}
                
                <div className="p-8 flex items-start justify-between">
                  <div className="flex gap-4">
                    <img src={post.businessImage} alt={post.businessName} className="w-14 h-14 rounded-2xl object-cover shadow-sm" />
                    <div>
                      <h4 className="font-black text-gray-900">{post.businessName}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                        {formatDistanceToNow(new Date(post.date), { addSuffix: true, locale: pt })}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {post.type === 'PROMO' && (
                      <span className="px-3 py-1 bg-red-100 text-red-600 text-[9px] font-black rounded-full uppercase">Promoção</span>
                    )}
                  </div>
                </div>
                
                <div className="px-8 pb-6">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">{post.content}</p>
                </div>
                
                {post.media && (
                  <div className="aspect-[16/10] w-full bg-gray-50">
                    <img src={post.media} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                
                <div className="px-8 py-6 flex items-center justify-between border-t border-gray-50 bg-gray-50/30">
                  <div className="flex gap-8">
                    <button className="flex items-center gap-2 text-xs font-black uppercase text-gray-400 hover:text-red-500 transition">
                      <span className="text-lg">❤️</span> {post.likes}
                    </button>
                    <button className="flex items-center gap-2 text-xs font-black uppercase text-gray-400 hover:text-blue-500 transition">
                      <span className="text-lg">💬</span> Comentar
                    </button>
                  </div>
                  <button className="text-xs font-black uppercase text-gray-400 hover:text-teal-600 transition">
                    <span className="text-lg">🔄</span> Partilhar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 space-y-8">
          <div className="bg-gradient-to-br from-blue-700 to-teal-500 p-10 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-4">Alcance mais clientes!</h3>
              <p className="text-sm opacity-90 leading-relaxed mb-8">Sabias que posts destacados têm 5x mais cliques? Ativa o plano Pro agora.</p>
              <Link to="/subscription" className="block w-full py-4 bg-white text-blue-700 text-center font-black rounded-2xl shadow-lg hover:bg-blue-50 transition">
                Fazer Upgrade
              </Link>
            </div>
            <div className="absolute -right-10 -bottom-10 text-9xl opacity-10 group-hover:rotate-12 transition-transform duration-700">🚀</div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default FeedPage;
