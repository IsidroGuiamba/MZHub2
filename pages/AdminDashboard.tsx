
import React from 'react';

const AdminDashboard: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8">Painel Administrativo MZHub</h2>
      
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Utilizadores', val: '1,240', color: 'bg-blue-500' },
          { label: 'Negócios Activos', val: '458', color: 'bg-green-500' },
          { label: 'Receita Mensal', val: '229,000 MT', color: 'bg-purple-500' },
          { label: 'Pendentes Approval', val: '12', color: 'bg-orange-500' },
        ].map((stat, idx) => (
          <div key={idx} className={`${stat.color} p-6 rounded-2xl text-white shadow-lg`}>
            <p className="text-xs font-bold uppercase opacity-80">{stat.label}</p>
            <p className="text-2xl font-black mt-1">{stat.val}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <h3 className="font-bold mb-4">Aprovações de Negócios</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded"></div>
                  <div>
                    <p className="text-sm font-bold">Barbearia Elite X</p>
                    <p className="text-[10px] text-gray-400">Plano Anual • Pago via STK Push</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-green-100 text-green-600 text-xs font-bold rounded">Aprovar</button>
                  <button className="px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded">Rejeitar</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <h3 className="font-bold mb-4">Denúncias & Moderacão</h3>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-start justify-between border-b pb-4 last:border-0">
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase">Avaliação Reportada</p>
                  <p className="text-sm italic mt-1 text-gray-600">"Comentário contendo linguagem imprópria..."</p>
                  <p className="text-[10px] text-gray-400 mt-2">Por: User_999 • Contra: Restaurante Y</p>
                </div>
                <button className="text-xs text-gray-400 hover:text-red-500">Remover</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
