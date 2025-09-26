import { useState, useEffect } from 'react';
import { Reservation } from '../types';

interface CameraViewProps {
  reservation: Reservation;
  onBack: () => void;
}

export default function CameraView({ reservation, onBack }: CameraViewProps) {
  const [isLive, setIsLive] = useState(true);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsLive(prev => prev);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="relative">
        <button 
          onClick={onBack}
          className="absolute top-6 left-4 z-10 bg-black/50 text-white p-2 rounded-full backdrop-blur-sm"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="absolute top-6 right-4 z-10 flex gap-2">
          {isLive && (
            <div className="bg-red-500 text-white px-3 py-1.5 rounded-full flex items-center gap-2 text-sm font-semibold">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              AO VIVO
            </div>
          )}
        </div>

        <div className="relative bg-gray-800 h-[50vh]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="bg-gray-700/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-300 font-semibold">Feed da Câmera</p>
                <p className="text-gray-500 text-sm mt-1">Vaga #{reservation.spotNumber}</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-black/60 backdrop-blur-sm text-white px-4 py-3 rounded-xl">
              <p className="font-semibold">{reservation.rackName}</p>
              <p className="text-sm text-gray-300">Vaga #{reservation.spotNumber}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pt-6">
        <div className="bg-gray-800 rounded-2xl p-6 mb-4">
          <h3 className="text-white font-bold text-lg mb-4">Controles</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setRecording(!recording)}
              className={`p-4 rounded-xl font-semibold flex flex-col items-center gap-2 transition-all ${
                recording 
                  ? 'bg-red-500 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <svg className="w-6 h-6" fill={recording ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth={2} />
              </svg>
              <span className="text-sm">{recording ? 'Gravando' : 'Gravar'}</span>
            </button>

            <button className="bg-gray-700 text-gray-300 p-4 rounded-xl font-semibold flex flex-col items-center gap-2 hover:bg-gray-600 transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">Capturar</span>
            </button>

            <button className="bg-gray-700 text-gray-300 p-4 rounded-xl font-semibold flex flex-col items-center gap-2 hover:bg-gray-600 transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
              <span className="text-sm">Zoom</span>
            </button>

            <button className="bg-gray-700 text-gray-300 p-4 rounded-xl font-semibold flex flex-col items-center gap-2 hover:bg-gray-600 transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="text-sm">Alertas</span>
            </button>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-blue-800">
              Você receberá uma notificação caso detectemos algum movimento suspeito perto da sua bicicleta
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}