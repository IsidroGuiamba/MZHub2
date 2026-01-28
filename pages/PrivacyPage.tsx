
import React from 'react';

const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white border-b py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4 tracking-tight">Política de Privacidade do MZHub</h1>
          <p className="text-gray-500 font-medium">Última atualização: Janeiro de 2026</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-gray-100 space-y-12 text-gray-700 leading-relaxed">
            
            <div className="bg-teal-50/50 p-6 rounded-3xl border border-teal-100 italic">
              O <strong>MZHub</strong> valoriza a privacidade e a confiança dos seus utilizadores. Esta Política de Privacidade explica como recolhemos, utilizamos, armazenamos e protegemos as informações pessoais ao utilizar a nossa plataforma.
              <br/><br/>
              Ao acessar ou utilizar o MZHub, você concorda com esta Política de Privacidade.
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">1. Informações que Recolhemos</h2>
              <p>Podemos recolher os seguintes dados:</p>
              
              <h3 className="text-lg font-bold text-gray-800 mt-4">1.1 Informações fornecidas pelo utilizador</h3>
              <ul className="list-disc ml-6 space-y-2">
                <li>Nome completo ou nome do negócio</li>
                <li>Número de telefone</li>
                <li>Endereço de e-mail</li>
                <li>Foto de perfil e imagens publicadas</li>
                <li>Descrição de serviços ou atividades</li>
              </ul>

              <h3 className="text-lg font-bold text-gray-800 mt-4">1.2 Informações de uso da plataforma</h3>
              <ul className="list-disc ml-6 space-y-2">
                <li>Tipo de conta (utilizador, profissional ou empresa)</li>
                <li>Publicações, comentários e avaliações</li>
                <li>Interações no feed e no chat</li>
                <li>Localização aproximada para fins de mapa e descoberta</li>
              </ul>

              <h3 className="text-lg font-bold text-gray-800 mt-4">1.3 Informações de pagamento</h3>
              <ul className="list-disc ml-6 space-y-2">
                <li>Número de telefone utilizado para M-Pesa ou e-Mola</li>
                <li>Comprovativos de pagamento enviados manualmente</li>
              </ul>
              <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 text-sm font-bold text-orange-800 flex items-center gap-3 mt-4">
                <span className="text-xl">⚠️</span>
                O MZHub não armazena dados bancários sensíveis.
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">2. Como Utilizamos as Informações</h2>
              <p>As informações recolhidas são usadas para:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Criar e gerir contas de utilizador</li>
                <li>Ativar planos pagos e funcionalidades premium</li>
                <li>Permitir a criação de perfis públicos, posts e sites internos</li>
                <li>Facilitar comunicação entre utilizadores e empresas</li>
                <li>Melhorar a experiência e a segurança da plataforma</li>
                <li>Cumprir obrigações legais</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">3. Informações Públicas e Privadas</h2>
              <ul className="list-disc ml-6 space-y-2">
                <li>Perfis públicos podem exibir: nome, serviços, fotos, avaliações e contactos profissionais</li>
                <li>Informações privadas como pagamentos, chats privados e dados sensíveis <strong>não são exibidos publicamente</strong></li>
                <li>O utilizador pode editar as informações públicas nas definições da conta</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">4. Partilha de Informações</h2>
              <p>O MZHub <strong>não vende nem aluga dados pessoais</strong>.</p>
              <p>As informações podem ser partilhadas apenas com:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Serviços de pagamento (M-Pesa e e-Mola) para processar transações</li>
                <li>Autoridades legais, quando exigido por lei</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">5. Segurança dos Dados</h2>
              <p>Adotamos medidas técnicas e organizacionais para proteger os dados, incluindo:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Controlo de acesso</li>
                <li>Proteção contra acessos não autorizados</li>
                <li>Monitorização de atividades suspeitas</li>
              </ul>
              <p className="italic text-gray-500">Apesar disso, nenhum sistema é 100% seguro.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">6. Cookies e Tecnologias Semelhantes</h2>
              <p>O MZHub pode utilizar cookies e tecnologias semelhantes para:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Manter sessões ativas</li>
                <li>Melhorar desempenho</li>
                <li>Analisar uso da plataforma</li>
              </ul>
              <p>O utilizador pode configurar o navegador para recusar cookies.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">7. Direitos do Utilizador</h2>
              <p>O utilizador tem direito a:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Acessar os seus dados</li>
                <li>Atualizar ou corrigir informações</li>
                <li>Solicitar a eliminação da conta</li>
                <li>Retirar consentimento, quando aplicável</li>
              </ul>
              <p>Solicitações podem ser feitas através dos canais oficiais do MZHub.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">8. Conteúdos Gerados pelo Utilizador</h2>
              <ul className="list-disc ml-6 space-y-2">
                <li>O utilizador é responsável pelo conteúdo que publica</li>
                <li>O MZHub pode remover conteúdos que violem leis ou os Termos de Uso</li>
                <li>Ao publicar conteúdo, o utilizador concede ao MZHub permissão para exibição dentro da plataforma</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">9. Privacidade de Menores</h2>
              <p>O MZHub não é destinado a menores de idade. Contas identificadas como pertencentes a menores podem ser removidas.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">10. Alterações desta Política</h2>
              <p>Esta Política de Privacidade pode ser atualizada periodicamente. O uso contínuo da plataforma indica aceitação das alterações.</p>
            </div>

            <div className="pt-12 border-t border-gray-100 text-center">
              <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">11. Contacto</h2>
              <p className="text-xl font-bold text-blue-600 mb-2">MZHub – O Hub Digital de Moçambique</p>
              <p className="text-gray-600">Email: <a href="mailto:isidroguiamba87@gmail.com" className="text-blue-600 hover:underline">isidroguiamba87@gmail.com</a></p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage;
