
import React, { useState } from 'react';
import { UserRole, SubscriptionTier } from '../types';
import { CATEGORIES, SUBSCRIPTION_PLANS } from '../constants';

interface RegisterPageProps {
  onLogin: (role: UserRole) => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>(UserRole.USER);
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Account
    ownerName: '',
    email: '',
    password: '',
    confirmPassword: '',
    mpesaNumber: '',
    // Step 2: Business Info
    businessName: '',
    businessType: 'Empresa',
    category: CATEGORIES[0],
    description: '',
    // Step 3: Location
    city: 'Maputo',
    neighborhood: '',
    address: '',
    inPerson: true,
    // Step 4: Public Contact
    whatsapp: '',
    altPhone: '',
    publicEmail: '',
    // Step 5: Verification
    logo: null as any,
    // Step 6: Plan
    selectedPlan: SUBSCRIPTION_PLANS[1] // Default Pro
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const nextStep = () => {
    if (currentStep === 1) {
      if (!formData.ownerName || !formData.email || !formData.password || !formData.mpesaNumber) {
        setError('Por favor, preencha todos os campos obrigatórios da conta.');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('As palavras-passe não coincidem.');
        return;
      }
      if (formData.password.length < 6) {
        setError('A palavra-passe deve ter pelo menos 6 caracteres.');
        return;
      }
    }
    if (currentStep === 2) {
      if (!formData.businessName || !formData.description) {
        setError('Dê um nome e uma descrição ao seu negócio.');
        return;
      }
    }
    if (currentStep === 3) {
      if (!formData.neighborhood) {
        setError('Indique o bairro do seu negócio.');
        return;
      }
    }
    if (currentStep === 4) {
      if (!formData.whatsapp) {
        setError('O WhatsApp é obrigatório para os clientes o contactarem.');
        return;
      }
    }
    
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => setCurrentStep(prev => prev - 1);

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simular ativação M-Pesa
    setTimeout(() => {
      onLogin(role);
    }, 2000);
  };

  if (role === UserRole.USER) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-8 border border-gray-100 animate-in fade-in zoom-in duration-500">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Cria a tua Conta</h2>
            <p className="text-gray-500 mt-2">Descobre os melhores serviços de Moçambique.</p>
          </div>

          <div className="flex p-1 bg-gray-100 rounded-2xl mb-8">
            <button onClick={() => setRole(UserRole.USER)} className="flex-1 py-3 text-sm font-bold rounded-xl bg-white shadow-sm text-blue-600">Utilizador</button>
            <button onClick={() => setRole(UserRole.BUSINESS)} className="flex-1 py-3 text-sm font-bold rounded-xl text-gray-500">Empresa</button>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(UserRole.USER); }}>
             <input type="text" placeholder="Nome Completo" className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" required />
             <input type="email" placeholder="Email" className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" required />
             <input type="password" placeholder="Palavra-passe" className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" required />
             <button className="w-full py-5 bg-blue-600 text-white font-bold rounded-2xl shadow-xl hover:bg-blue-700 transition">Entrar Agora</button>
          </form>
        </div>
      </div>
    );
  }

  // Business Multi-Step UI
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
        
        {/* Progress Header */}
        <div className="bg-gray-900 p-8 text-white">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-black">Registo Empresarial</h2>
              <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">Passo {currentStep} de 6</p>
            </div>
            <button onClick={() => setRole(UserRole.USER)} className="text-[10px] font-black uppercase text-gray-500 hover:text-white transition">Sou Utilizador</button>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5, 6].map(s => (
              <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${s <= currentStep ? 'bg-blue-500' : 'bg-gray-800'}`} />
            ))}
          </div>
        </div>

        <div className="p-10 flex-grow">
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-bold animate-pulse">
              ⚠️ {error}
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-10">
              <h3 className="text-xl font-black">Etapa 1: Dados da Conta</h3>
              <div className="grid gap-4">
                <input type="text" placeholder="Nome do Responsável" value={formData.ownerName} onChange={e => updateField('ownerName', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                <input type="email" placeholder="Email de Gestão" value={formData.email} onChange={e => updateField('email', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                <input type="tel" placeholder="Número M-Pesa / e-Mola" value={formData.mpesaNumber} onChange={e => updateField('mpesaNumber', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="password" placeholder="Palavra-passe" value={formData.password} onChange={e => updateField('password', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                  <input type="password" placeholder="Confirmar" value={formData.confirmPassword} onChange={e => updateField('confirmPassword', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-10">
              <h3 className="text-xl font-black">Etapa 2: O Teu Negócio</h3>
              <div className="grid gap-4">
                <input type="text" placeholder="Nome do Negócio / Marca" value={formData.businessName} onChange={e => updateField('businessName', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                <select value={formData.businessType} onChange={e => updateField('businessType', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none appearance-none font-bold">
                  <option>Empresa</option>
                  <option>Profissional Independente</option>
                  <option>Loja / Marketplace</option>
                  <option>Vendedor Ambulante</option>
                </select>
                <select value={formData.category} onChange={e => updateField('category', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none appearance-none font-bold">
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
                <textarea placeholder="Descrição curta do que fazes..." value={formData.description} onChange={e => updateField('description', e.target.value)} rows={4} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none resize-none" />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right-10">
              <h3 className="text-xl font-black">Etapa 3: Onde Estás?</h3>
              <div className="grid gap-4">
                <select value={formData.city} onChange={e => updateField('city', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none appearance-none font-bold">
                  <option>Maputo</option>
                  <option>Matola</option>
                  <option>Beira</option>
                  <option>Nampula</option>
                  <option>Tete</option>
                  <option>Pemba</option>
                </select>
                <input type="text" placeholder="Bairro" value={formData.neighborhood} onChange={e => updateField('neighborhood', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                <input type="text" placeholder="Endereço / Referência" value={formData.address} onChange={e => updateField('address', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl cursor-pointer">
                   <input type="checkbox" checked={formData.inPerson} onChange={e => updateField('inPerson', e.target.checked)} className="w-5 h-5 rounded border-gray-300" />
                   <span className="text-sm font-bold text-gray-700">Atendo presencialmente no local</span>
                </label>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6 animate-in slide-in-from-right-10">
              <h3 className="text-xl font-black">Etapa 4: Contactos Públicos</h3>
              <p className="text-xs text-gray-400">Estes dados aparecerão no seu perfil para os clientes.</p>
              <div className="grid gap-4">
                <input type="tel" placeholder="WhatsApp Principal (Obrigatório)" value={formData.whatsapp} onChange={e => updateField('whatsapp', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                <input type="tel" placeholder="Telefone Alternativo" value={formData.altPhone} onChange={e => updateField('altPhone', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
                <input type="email" placeholder="Email Público" value={formData.publicEmail} onChange={e => updateField('publicEmail', e.target.value)} className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none" />
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6 animate-in slide-in-from-right-10">
              <h3 className="text-xl font-black">Etapa 5: Verificação Visual</h3>
              <div className="grid gap-6">
                 <div className="p-8 border-2 border-dashed border-gray-200 rounded-[2rem] text-center space-y-4 hover:border-blue-300 transition group cursor-pointer">
                    <div className="text-4xl group-hover:scale-110 transition-transform">🖼️</div>
                    <div>
                      <p className="font-bold text-gray-900">Logotipo do Negócio</p>
                      <p className="text-xs text-gray-400 mt-1">PNG ou JPG até 2MB</p>
                    </div>
                 </div>
                 <div className="p-8 border-2 border-dashed border-gray-200 rounded-[2rem] text-center space-y-4 hover:border-blue-300 transition group cursor-pointer">
                    <div className="text-4xl group-hover:scale-110 transition-transform">🏠</div>
                    <div>
                      <p className="font-bold text-gray-900">Foto de Capa / Local</p>
                      <p className="text-xs text-gray-400 mt-1">Mostra o teu espaço ou trabalho principal</p>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div className="space-y-8 animate-in slide-in-from-right-10">
              <div className="text-center">
                <h3 className="text-2xl font-black mb-2">Etapa Final: Plano & Ativação</h3>
                <p className="text-gray-500 text-sm">Escolhe como queres aparecer no MZHub.</p>
              </div>

              <div className="grid gap-4">
                {SUBSCRIPTION_PLANS.map(plan => (
                  <div 
                    key={plan.id} 
                    onClick={() => updateField('selectedPlan', plan)}
                    className={`p-6 rounded-[2rem] border-2 transition-all cursor-pointer flex justify-between items-center ${formData.selectedPlan.id === plan.id ? 'border-blue-600 bg-blue-50 shadow-lg' : 'border-gray-100 hover:border-blue-200'}`}
                  >
                    <div>
                      <p className="font-black text-gray-900">{plan.name}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{plan.durationDays} dias de visibilidade</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-blue-600">{plan.price} MT</p>
                      <p className="text-[8px] font-bold text-gray-400">PAGAMENTO ÚNICO</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-gray-900 rounded-[2rem] text-white flex items-center justify-between shadow-2xl">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center font-black">M</div>
                    <div>
                       <p className="text-xs font-bold text-gray-400">Total a Pagar</p>
                       <p className="text-2xl font-black">{formData.selectedPlan.price} MT</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-bold text-gray-400">Número M-Pesa</p>
                    <p className="font-black text-blue-400">{formData.mpesaNumber}</p>
                 </div>
              </div>
              <p className="text-[10px] text-center text-gray-400 px-8 italic">Ao clicar em "Ativar Agora", receberá um STK Push (pedido de PIN) no seu telemóvel para confirmar o pagamento.</p>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="p-8 bg-gray-50 border-t border-gray-100 flex gap-4">
          {currentStep > 1 && (
            <button onClick={prevStep} className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-600 font-bold rounded-2xl hover:bg-gray-100 transition">
              Voltar
            </button>
          )}
          {currentStep < 6 ? (
            <button onClick={nextStep} className="flex-grow py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl hover:bg-blue-700 transition transform active:scale-95">
              Continuar
            </button>
          ) : (
            <button 
              onClick={handleFinalSubmit} 
              disabled={isProcessing}
              className="flex-grow py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl hover:bg-blue-700 transition transform active:scale-95 disabled:bg-gray-400"
            >
              {isProcessing ? 'A Processar M-Pesa...' : 'Ativar Agora & Publicar'}
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-gray-400">
        Problemas no registo? Contacta o suporte: <a href="mailto:suporte@mzhub.co.mz" className="text-blue-500 font-bold">suporte@mzhub.co.mz</a>
      </div>
    </div>
  );
};

export default RegisterPage;
