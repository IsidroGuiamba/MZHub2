
import React, { useState } from 'react';
import { User } from '../types';

interface ChatPageProps {
  user: User;
}

const ChatPage: React.FC<ChatPageProps> = ({ user }) => {
  const [selectedContact, setSelectedContact] = useState<number | null>(0);
  
  const contacts = [
    { name: 'Corte Real Maputo', lastMsg: 'Olá, gostaria de saber o preço...', time: '10:30', online: true, avatar: 'https://picsum.photos/seed/b1/100/100' },
    { name: 'Sabor da Terra', lastMsg: 'A vossa reserva foi confirmada.', time: 'Ontem', online: false, avatar: 'https://picsum.photos/seed/b2/100/100' },
    { name: 'Isidro Helder', lastMsg: 'Pode enviar a localização?', time: 'Segunda', online: true, avatar: 'https://picsum.photos/seed/u1/100/100' },
  ];

  return (
    <div className="h-[calc(100vh-64px)] bg-gray-50 flex overflow-hidden">
      {/* Sidebar - Contacts */}
      <div className="w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-black text-gray-900 mb-4">Mensagens</h2>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">🔍</span>
            <input 
              type="text" 
              placeholder="Pesquisar conversas..." 
              className="w-full pl-8 pr-4 py-2.5 bg-gray-50 rounded-xl outline-none text-xs focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        </div>
        <div className="flex-grow overflow-y-auto">
          {contacts.map((c, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedContact(idx)}
              className={`w-full p-4 flex gap-4 items-center hover:bg-gray-50 transition border-b border-gray-50 ${selectedContact === idx ? 'bg-blue-50/50' : ''}`}
            >
              <div className="relative">
                <img src={c.avatar} className="w-12 h-12 rounded-2xl object-cover" alt="" />
                {c.online && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>}
              </div>
              <div className="flex-grow text-left">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-sm text-gray-900">{c.name}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-black">{c.time}</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-1">{c.lastMsg}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="hidden md:flex flex-grow flex-col bg-white">
        {selectedContact !== null ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img src={contacts[selectedContact].avatar} className="w-10 h-10 rounded-xl object-cover" alt="" />
                <div>
                  <h4 className="font-bold text-sm">{contacts[selectedContact].name}</h4>
                  <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Online Agora</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="text-gray-400 hover:text-blue-600 transition">📞</button>
                <button className="text-gray-400 hover:text-blue-600 transition">⚙️</button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-gray-50/30">
              <div className="flex justify-center">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-sm">Hoje</span>
              </div>
              
              <div className="flex justify-start">
                <div className="max-w-[70%] bg-white p-4 rounded-[2rem] rounded-tl-none shadow-sm border border-gray-100">
                  <p className="text-sm text-gray-700">Olá! Vi o vosso perfil no MZHub. Ainda têm vagas para o corte das 16h?</p>
                  <p className="text-[9px] text-gray-400 mt-2 text-right">10:28</p>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="max-w-[70%] bg-blue-600 p-4 rounded-[2rem] rounded-tr-none shadow-lg text-white">
                  <p className="text-sm">Olá Isidro! Sim, temos essa vaga disponível. Podes confirmar o agendamento no botão abaixo.</p>
                  <p className="text-[9px] text-blue-200 mt-2 text-right">10:30</p>
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-gray-100">
              <div className="flex gap-4 items-center bg-gray-50 p-2 rounded-[2rem] border border-gray-100">
                <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-blue-600 transition">📎</button>
                <input 
                  type="text" 
                  placeholder="Escreve a tua mensagem..." 
                  className="flex-grow bg-transparent outline-none text-sm px-2"
                />
                <button className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition">
                  ➤
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-grow flex items-center justify-center text-center p-12">
            <div className="space-y-4 max-w-xs">
              <div className="text-6xl opacity-20">💬</div>
              <h3 className="text-xl font-bold text-gray-900">As tuas conversas</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Seleciona um contacto à esquerda para começar a conversar com empresas ou clientes.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
