import { Reservation } from '../types';

interface ReservationViewProps {
  reservation: Reservation;
  onScanToUnlock: () => void;
  onViewCamera: () => void;
}

export default function ReservationView({ reservation, onScanToUnlock, onViewCamera }: ReservationViewProps) {
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  const getElapsedTime = () => {
    const now = new Date();
    const start = new Date(reservation.startTime);
    const diff = Math.floor((now.getTime() - start.getTime()) / 1000 / 60);
    return diff;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-blue-600">
      <div className="px-4 pt-8 pb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Sua Reserva</h1>
        <p className="text-blue-50">Vaga reservada com sucesso</p>
      </div>

      <div className="bg-white rounded-t-3xl px-4 pt-6 min-h-[70vh]">
        <div className="bg-gradient-to-br from-primary to-emerald-500 rounded-2xl p-6 text-white mb-6 shadow-xl">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center mb-2">{reservation.rackName}</h2>
          <p className="text-center text-blue-50 text-lg">Vaga #{reservation.spotNumber}</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">Reservado às</p>
                <p className="font-semibold text-gray-900">{formatTime(reservation.startTime)}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Tempo</p>
              <p className="font-semibold text-gray-900">{getElapsedTime()} min</p>
            </div>
          </div>

          <div className="flex items-center justify-between bg-blue-50 p-4 rounded-xl border border-blue-200">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500 p-2 rounded-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-blue-900">Vaga Reservada</p>
                <p className="text-sm text-blue-600">Dirija-se ao local</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button 
            onClick={onViewCamera}
            className="w-full bg-secondary text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Ver Câmera ao Vivo
          </button>

          <button 
            onClick={onScanToUnlock}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
            Escanear QR para Travar
          </button>
        </div>

        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-amber-800">
              Quando chegar ao bicicletário, coloque sua bike na vaga e escaneie o QR Code para travar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}