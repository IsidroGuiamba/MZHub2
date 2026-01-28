
import React, { useState } from 'react';
import { User, SubscriptionPlan, SubscriptionTier } from '../types';
import { SUBSCRIPTION_PLANS } from '../constants';

interface SubscriptionPageProps {
  user: User | null;
}

type PaymentMethod = 'mpesa' | 'emola';

const SubscriptionPage: React.FC<SubscriptionPageProps> = ({ user }) => {
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mpesa');
  const [mpesaNumber, setMpesaNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'plan' | 'payment' | 'manual' | 'success'>('plan');

  const validateNumber = () => {
    if (paymentMethod === 'mpesa') {
      return mpesaNumber.startsWith('84') || mpesaNumber.startsWith('85');
    } else {
      return mpesaNumber.startsWith('86') || mpesaNumber.startsWith('87');
    }
  };

  const handleSTKPush = () => {
    if (!validateNumber()) {
      const provider = paymentMethod === 'mpesa' ? 'Vodacom (84/85)' : 'Movitel (86/87)';
      alert(`Por favor, insira um número ${paymentMethod === 'mpesa' ? 'M-Pesa' : 'e-Mola'} válido.`);
      return;
    }
    
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
    }, 3500);
  };

  if (step === 'success') {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="text-7xl">🚀</div>
        <h2 className="text-4xl font-black text-gray-900">Plano Ativado!</h2>
        <p className="text-gray-600 max-w-md mx-auto">
          Agora tens acesso total às ferramentas do plano <strong>{selectedPlan?.name}</strong>. Começa a configurar o teu mini-site e landing page agora!
        </p>
        <button
          onClick={() => window.location.href = '#/my-business'}
          className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg hover:bg-blue-700 transition"
        >
          Ir para o Meu Painel
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mb-4 block">Planos e Preços</span>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 tracking-tight">Potencializa o teu Negócio</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">Desde um perfil profissional básico até um site completo dentro do MZHub. Escolhe o teu nível.</p>
        </div>

        {step === 'plan' && (
          <div className="grid lg:grid-cols-3 gap-8">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan)}
                className={`group relative cursor-pointer p-8 rounded-[3rem] border-2 transition-all duration-500 ${
                  selectedPlan?.id === plan.id 
                    ? 'border-blue-600 bg-blue-50/50 shadow-2xl scale-[1.02]' 
                    : 'border-gray-100 bg-white shadow-xl hover:border-blue-200'
                }`}
              >
                {plan.tier === SubscriptionTier.PREMIUM && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-[10px] font-black px-6 py-2 rounded-full shadow-lg uppercase tracking-widest">
                    Poder Máximo
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="font-black text-2xl text-gray-900 mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black text-blue-600">{plan.price}</span>
                    <span className="text-gray-400 font-bold">MTN/mês</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-10">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-[10px]">✓</div>
                      {feat}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setStep('payment')}
                  className={`w-full py-5 rounded-[2rem] font-black text-sm transition-all shadow-xl ${
                    selectedPlan?.id === plan.id 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-900 text-white hover:bg-black'
                  }`}
                >
                  {selectedPlan?.id === plan.id ? 'Confirmar Escolha' : 'Ativar Este Plano'}
                </button>
              </div>
            ))}
          </div>
        )}

        {step === 'payment' && selectedPlan && (
           <div className="max-w-lg mx-auto bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 animate-in slide-in-from-bottom-10">
              {/* Reaproveita lógica de pagamento anterior com visual aprimorado */}
              <div className="flex justify-between items-center mb-8">
                 <h3 className="text-2xl font-black">Pagamento Seguro</h3>
                 <button onClick={() => setStep('plan')} className="text-xs font-bold text-gray-400 hover:text-blue-600 uppercase tracking-widest">Mudar Plano</button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <button 
                  onClick={() => setPaymentMethod('mpesa')}
                  className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'mpesa' ? 'border-red-500 bg-red-50' : 'border-gray-50 hover:bg-gray-50'}`}
                >
                  <span className="text-2xl">📱</span>
                  <span className="text-xs font-black uppercase text-red-600">M-Pesa</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('emola')}
                  className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'emola' ? 'border-orange-500 bg-orange-50' : 'border-gray-50 hover:bg-gray-50'}`}
                >
                  <span className="text-2xl">💰</span>
                  <span className="text-xs font-black uppercase text-orange-600">e-Mola</span>
                </button>
              </div>

              <div className="space-y-6">
                 <input 
                    type="tel" 
                    placeholder="Número de Telefone"
                    className="w-full px-6 py-5 bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl outline-none font-black text-xl transition-all"
                    value={mpesaNumber}
                    onChange={(e) => setMpesaNumber(e.target.value)}
                 />
                 <div className="bg-blue-50 p-6 rounded-3xl">
                    <p className="text-xs font-black text-blue-400 uppercase tracking-widest mb-2">Resumo</p>
                    <div className="flex justify-between font-black text-blue-900">
                       <span>{selectedPlan.name}</span>
                       <span>{selectedPlan.price} MT</span>
                    </div>
                 </div>
                 <button
                    disabled={isProcessing}
                    onClick={handleSTKPush}
                    className="w-full py-5 bg-blue-600 text-white font-black rounded-3xl shadow-xl hover:bg-blue-700 transition transform active:scale-95"
                 >
                    {isProcessing ? 'A Processar STK Push...' : 'Confirmar Pagamento'}
                 </button>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionPage;
