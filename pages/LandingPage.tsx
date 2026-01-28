
import React from 'react';
import { UserRole, SubscriptionPlan } from '../types';
import { SUBSCRIPTION_PLANS, CATEGORIES } from '../constants';

interface LandingPageProps {
  onLogin: (role: UserRole) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-blue-700 via-blue-800 to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center lg:text-left grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
              MZHub – Descobre, Avalia e Contrata Serviços Perto de Ti
            </h1>
            <p className="text-xl text-blue-100 font-light max-w-xl mx-auto lg:mx-0">
              A maior comunidade de negócios locais, trabalhadores autónomos e empresas de Moçambique.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => onLogin(UserRole.USER)}
                className="px-8 py-4 bg-white text-blue-700 font-bold rounded-xl shadow-xl hover:scale-105 transition transform active:scale-95"
              >
                Criar Conta Gratuita
              </button>
              <button
                onClick={() => onLogin(UserRole.BUSINESS)}
                className="px-8 py-4 bg-teal-400 text-teal-900 font-bold rounded-xl shadow-xl hover:scale-105 transition transform active:scale-95"
              >
                Registar o Meu Negócio
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              <img
                src="https://picsum.photos/seed/mzhub-hero/800/600"
                alt="Moçambique Local"
                className="rounded-2xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-16">O que podes fazer no MZHub?</h2>
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { icon: '📍', title: 'Descobre Local', desc: 'Encontra rapidamente serviços perto de ti usando geolocalização.' },
              { icon: '⭐', title: 'Avaliações Reais', desc: 'Lê opiniões de clientes moçambicanos antes de contratar.' },
              { icon: '📅', title: 'Agenda e Paga', desc: 'Marca horários e paga com M-Pesa de forma segura.' },
              { icon: '📢', title: 'Promoções', desc: 'Segue os teus negócios favoritos e recebe descontos exclusivos.' },
            ].map((feature, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Horizontal Carousel */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">Categorias Populares</h2>
          <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide no-scrollbar">
            {CATEGORIES.map((cat, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 px-6 py-4 bg-white rounded-xl shadow-sm border border-gray-200 cursor-pointer hover:border-blue-500 transition"
              >
                <span className="font-medium whitespace-nowrap">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Impulsiona o teu Negócio</h2>
            <p className="text-gray-600">Escolhe o plano que melhor se adapta à tua empresa e começa a crescer hoje.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div key={plan.id} className="relative p-8 rounded-3xl border border-gray-200 bg-white hover:border-blue-500 hover:shadow-2xl transition flex flex-col">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-gray-500"> MZN</span>
                </div>
                <ul className="space-y-4 mb-8 text-sm flex-grow">
                  <li className="flex items-center gap-2">✅ Perfil Empresarial Completo</li>
                  <li className="flex items-center gap-2">✅ Posts ilimitados no Feed</li>
                  <li className="flex items-center gap-2">✅ Aparecer no Mapa Local</li>
                  <li className="flex items-center gap-2">✅ Gestão de Avaliações</li>
                </ul>
                <button
                  onClick={() => onLogin(UserRole.BUSINESS)}
                  className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition"
                >
                  Começar Agora
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
