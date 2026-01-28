
import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-blue-700 to-teal-600 py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl lg:text-7xl font-black mb-6 tracking-tight animate-in fade-in slide-in-from-top-10 duration-700">Sobre o MZHub</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed">
            Conectando Moçambique ao digital de forma simples, justa e poderosa.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg prose-blue mx-auto space-y-12">
            
            <div className="space-y-6">
              <p className="text-xl text-gray-700 leading-relaxed font-medium border-l-4 border-blue-600 pl-6 italic bg-blue-50/50 py-8 rounded-r-3xl">
                O MZHub é uma plataforma digital moçambicana criada para conectar pessoas, profissionais e empresas, facilitando a descoberta de serviços, a promoção de negócios e a criação de presença digital de forma simples e acessível.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">O Nosso Desafio</h2>
                <p className="text-gray-600 leading-relaxed">
                  Em Moçambique, muitos negócios enfrentam dificuldades para serem encontrados online, criar sites profissionais e receber pagamentos digitais. O MZHub surge como resposta a esse desafio, oferecendo uma solução completa adaptada à realidade local.
                </p>
              </div>
              <div className="bg-gray-100 rounded-[2.5rem] aspect-video overflow-hidden shadow-xl border border-gray-100">
                <img src="https://images.unsplash.com/photo-1551288049-bbbda540d3ad?auto=format&fit=crop&q=80&w=800" alt="Tecnologia" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">A Nossa Solução</h2>
              <p className="text-gray-600 leading-relaxed">
                Através de perfis públicos estilo landing page, sites personalizados dentro da plataforma, feed social, mapa interativo e integração com M-Pesa e e-Mola, ajudamos utilizadores a ganharem visibilidade, confiança e mais clientes.
              </p>
            </div>

            <div className="bg-blue-600 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                <h2 className="text-3xl font-black tracking-tight">O Diferencial MZHub</h2>
                <p className="text-blue-100 leading-relaxed text-lg">
                  O nosso diferencial está no foco no mercado moçambicano, na tecnologia moderna e num modelo justo, onde cada utilizador paga apenas pelas funcionalidades que realmente precisa.
                </p>
              </div>
              <div className="absolute -right-12 -bottom-12 text-9xl opacity-10 group-hover:rotate-12 transition-transform duration-700">🇲🇿</div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-10 bg-gray-50 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition">
                <h3 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-4">Nossa Missão</h3>
                <p className="text-lg font-bold text-gray-900">Democratizar a presença digital em Moçambique.</p>
              </div>
              <div className="p-10 bg-gray-50 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition">
                <h3 className="text-xs font-black text-teal-600 uppercase tracking-widest mb-4">Nossa Visão</h3>
                <p className="text-lg font-bold text-gray-900">Tornar o MZHub a principal plataforma de negócios e serviços digitais do país.</p>
              </div>
            </div>

            <div className="text-center pt-12 space-y-8">
              <h2 className="text-4xl font-black text-gray-900 tracking-tight">MZHub — conectando Moçambique ao digital.</h2>
              <div className="flex justify-center gap-4">
                <Link to="/register" className="px-10 py-5 bg-blue-600 text-white font-black rounded-3xl shadow-xl hover:bg-blue-700 transition transform hover:scale-105 active:scale-95">
                  Começar Hoje
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
