
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-bold text-white mb-4 block">MZHub</Link>
            <p className="max-w-md">
              A plataforma digital de confiança para moçambicanos descobrirem serviços,
              apoiarem negócios locais e construírem conexões reais em todo o país.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Institucional</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition">Sobre Nós</Link></li>
              <li><Link to="/terms" className="hover:text-white transition">Termos de Uso</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition">Privacidade</Link></li>
              <li><a href="#" className="hover:text-white transition">Segurança</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Suporte</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Centro de Ajuda</a></li>
              <li><a href="mailto:isidroguiamba87@gmail.com" className="hover:text-white transition">isidroguiamba87@gmail.com</a></li>
              <li><a href="https://kukuladevz.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Parcerias (kukuladevz.vercel.app)</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">© 2024 MZHub Moçambique. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white cursor-pointer hover:bg-blue-600 transition">f</span>
            <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white cursor-pointer hover:bg-pink-600 transition">i</span>
            <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white cursor-pointer hover:bg-blue-400 transition">t</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
