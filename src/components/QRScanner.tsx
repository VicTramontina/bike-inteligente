import { useState } from 'react';

interface QRScannerProps {
  onScanComplete: () => void;
  onBack: () => void;
  mode: 'lock' | 'unlock';
}

export default function QRScanner({ onScanComplete, onBack, mode }: QRScannerProps) {
  const [scanning, setScanning] = useState(false);

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      onScanComplete();
      setScanning(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="px-4 pt-6 pb-4">
        <button 
          onClick={onBack}
          className="flex items-center text-white mb-4"
        >
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </button>
        <h1 className="text-2xl font-bold">Escanear QR Code</h1>
        <p className="text-gray-400 mt-1">
          {mode === 'lock' ? 'Escaneie para travar a bike' : 'Escaneie para destravar e retirar'}
        </p>
      </div>

      <div className="px-4 flex flex-col items-center justify-center mt-12">
        <div className="relative w-64 h-64 mb-8">
          <div className="absolute inset-0 border-4 border-primary rounded-2xl"></div>
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white rounded-tl-2xl"></div>
          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-white rounded-tr-2xl"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-white rounded-bl-2xl"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white rounded-br-2xl"></div>
          
          {scanning && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-ping absolute h-full w-full rounded-2xl bg-primary opacity-20"></div>
              <div className="relative bg-primary w-16 h-16 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mb-8">
          {scanning ? (
            <p className="text-lg text-primary font-semibold animate-pulse">
              {mode === 'lock' ? 'Travando...' : 'Destravando...'}
            </p>
          ) : (
            <p className="text-gray-400">Posicione o QR Code dentro da área</p>
          )}
        </div>

        <button 
          onClick={simulateScan}
          disabled={scanning}
          className="bg-primary text-white px-8 py-3 rounded-xl font-bold text-lg active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {scanning ? 'Escaneando...' : 'Simular Scan'}
        </button>

        <div className="mt-8 text-center text-sm text-gray-500 px-6">
          <p>💡 Dica: O QR Code está localizado na trava da vaga do bicicletário</p>
        </div>
      </div>
    </div>
  );
}