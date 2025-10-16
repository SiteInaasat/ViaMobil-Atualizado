import React, { useState } from 'react';
import { Smartphone, Download, X } from 'lucide-react';

const DownloadApp = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <section id="app" className="py-16 lg:py-24 bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-3xl p-4 w-fit mx-auto mb-8">
            <Smartphone className="text-white" size={48} />
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
              Baixe a Viamobil
            </span>
            <br />
            <span className="text-white">e transforme sua forma de se mover.</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
            Com apenas um toque, você chama motoboy, guincho ou corrida nos bairros.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-lg mx-auto">
          <a href="https://play.google.com/store/apps/details?id=com.app.xjmnjbviamobil" target="_blank" rel="noopener noreferrer" className="group bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-[#33aefe]/50 rounded-2xl p-4 flex items-center space-x-4 transition-all duration-300 w-full sm:w-auto">
            <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-xl p-3">
              <Download className="text-white" size={24} />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-400 uppercase tracking-wide">Baixar no</div>
              <div className="text-white font-semibold text-lg">Google Play</div>
            </div>
          </a>

          <button onClick={() => setShowPopup(true)} className="group bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-[#33aefe]/50 rounded-2xl p-4 flex items-center space-x-4 transition-all duration-300 w-full sm:w-auto">
            <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-xl p-3">
              <Download className="text-white" size={24} />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-400 uppercase tracking-wide">Baixar na</div>
              <div className="text-white font-semibold text-lg">App Store</div>
            </div>
          </button>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-400">
            Disponível para Android e iOS
          </p>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setShowPopup(false)}>
          <div className="bg-gray-900 rounded-2xl p-8 max-w-md mx-4 border-2 border-[#00e2f6] relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowPopup(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <X size={24} />
            </button>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Em breve</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DownloadApp;