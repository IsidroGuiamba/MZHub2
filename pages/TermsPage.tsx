
import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white border-b py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4 tracking-tight">Termos de Uso do MZHub</h1>
          <p className="text-gray-500 font-medium">Última atualização: Janeiro de 2026</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-gray-100 space-y-12 text-gray-700 leading-relaxed">
            
            <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 italic">
              Bem-vindo ao <strong>MZHub</strong>. Ao acessar, criar uma conta ou utilizar qualquer funcionalidade da plataforma, você concorda com os presentes <strong>Termos de Uso</strong>. Caso não concorde, não utilize a plataforma.
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">1. Sobre o MZHub</h2>
              <p>
                O <strong>MZHub</strong> é uma plataforma digital moçambicana que conecta utilizadores, profissionais e empresas, permitindo a criação de perfis públicos, divulgação de serviços, publicações, sites internos, interação social e acesso a funcionalidades premium mediante pagamento.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">2. Elegibilidade e Cadastro</h2>
              <ul className="list-disc ml-6 space-y-2">
                <li>O utilizador declara que fornece informações verdadeiras, completas e atualizadas.</li>
                <li>Contas podem ser criadas como <strong>Utilizador</strong>, <strong>Profissional/Empresa</strong> ou <strong>Administrador</strong>.</li>
                <li>O MZHub reserva-se o direito de suspender ou encerrar contas com informações falsas, uso indevido ou violação destes termos.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">3. Tipos de Conta e Planos</h2>
              <ul className="list-disc ml-6 space-y-2">
                <li>O MZHub opera com <strong>planos gratuitos e pagos</strong>, baseados em funcionalidades.</li>
                <li>Algumas funcionalidades (postagens, perfis públicos, sites internos, destaque no feed ou mapa) só ficam disponíveis após pagamento.</li>
                <li>O utilizador é responsável por escolher o plano adequado às suas necessidades.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">4. Pagamentos e Subscrições</h2>
              <ul className="list-disc ml-6 space-y-2">
                <li>Os pagamentos são realizados através de <strong>M-Pesa</strong> e <strong>e-Mola</strong>, ou outros métodos que venham a ser integrados.</li>
                <li>Ao efetuar um pagamento, o utilizador autoriza a ativação imediata das funcionalidades associadas ao plano escolhido.</li>
                <li>Os valores pagos <strong>não são reembolsáveis</strong>, salvo em casos de erro comprovado do sistema.</li>
                <li>O MZHub pode alterar preços, planos ou funcionalidades mediante aviso prévio.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">5. Perfis, Sites e Conteúdo Publicado</h2>
              <p>Utilizadores com plano ativo podem criar:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Perfis públicos estilo <em>landing page</em></li>
                <li>Publicações no feed</li>
                <li>Sites internos dentro do MZHub (conforme o plano)</li>
              </ul>
              <p>Todo o conteúdo publicado é de responsabilidade exclusiva do utilizador. É proibido publicar:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Conteúdo ilegal, ofensivo, enganoso ou fraudulento</li>
                <li>Conteúdo que viole direitos de terceiros</li>
                <li>Spam ou esquemas de fraude</li>
              </ul>
              <p>O MZHub reserva-se o direito de remover conteúdos que violem estes termos.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">6. Postagens Pagas</h2>
              <p>A publicação de conteúdos pode estar condicionada a:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Um plano ativo</li>
                <li>Ou pagamento individual por post</li>
              </ul>
              <p>Posts pagos podem receber maior visibilidade, sem garantia de resultados comerciais.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">7. Avaliações e Comentários</h2>
              <ul className="list-disc ml-6 space-y-2">
                <li>Avaliações devem ser honestas e baseadas em experiências reais.</li>
                <li>Comentários ofensivos, falsos ou abusivos podem ser removidos.</li>
                <li>O MZHub não se responsabiliza por conflitos entre utilizadores e empresas.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">8. Responsabilidades do Utilizador</h2>
              <p>O utilizador concorda em:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Usar a plataforma de forma ética e legal</li>
                <li>Não tentar burlar sistemas de pagamento ou segurança</li>
                <li>Não copiar, explorar ou revender funcionalidades sem autorização</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">9. Limitação de Responsabilidade</h2>
              <ul className="list-disc ml-6 space-y-2">
                <li>O MZHub atua como intermediário digital e <strong>não garante resultados financeiros, vendas ou contratos</strong>.</li>
                <li>Não nos responsabilizamos por perdas, danos ou disputas entre utilizadores.</li>
                <li>A disponibilidade da plataforma pode sofrer interrupções temporárias.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">10. Suspensão e Encerramento de Conta</h2>
              <p>O MZHub pode, a qualquer momento:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Suspender contas suspeitas</li>
                <li>Encerrar contas que violem estes termos</li>
                <li>Remover conteúdos sem aviso prévio, quando necessário</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">11. Propriedade Intelectual</h2>
              <ul className="list-disc ml-6 space-y-2">
                <li>O nome, marca, logotipo, design e código do MZHub são protegidos por direitos de propriedade intelectual.</li>
                <li>O utilizador mantém os direitos sobre o conteúdo que publica, concedendo ao MZHub licença para exibição dentro da plataforma.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">12. Alterações dos Termos</h2>
              <p>Os Termos de Uso podem ser atualizados periodicamente. O uso contínuo da plataforma após alterações significa aceitação automática dos novos termos.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 border-b pb-2">13. Legislação Aplicável</h2>
              <p>Estes termos são regidos pelas leis da <strong>República de Moçambique</strong>.</p>
            </div>

            <div className="pt-12 border-t border-gray-100 text-center">
              <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">14. Contacto</h2>
              <p className="text-xl font-bold text-blue-600 mb-2">MZHub – O Hub Digital de Moçambique</p>
              <p className="text-gray-600">Email: <a href="mailto:isidroguiamba87@gmail.com" className="text-blue-600 hover:underline">isidroguiamba87@gmail.com</a></p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;
