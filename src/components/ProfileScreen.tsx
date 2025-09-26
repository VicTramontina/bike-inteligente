import { Screen, Reservation } from '../types';

interface ProfileScreenProps {
  activeReservation: Reservation | null;
  onNavigate: (screen: Screen) => void;
}

export default function ProfileScreen({ activeReservation, onNavigate }: ProfileScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-b from-primary to-emerald-600 px-4 pt-8 pb-8">
        <h1 className="text-2xl font-bold text-white mb-6">Meu Perfil</h1>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-white font-bold text-lg">Victor Silva</h2>
            <p className="text-emerald-50 text-sm">victor@email.com</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-2xl font-bold text-primary">247</p>
            <p className="text-xs text-gray-600 mt-1">Usos</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-2xl font-bold text-primary">42h</p>
            <p className="text-xs text-gray-600 mt-1">Tempo Total</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-2xl font-bold text-primary">8</p>
            <p className="text-xs text-gray-600 mt-1">Favoritos</p>
          </div>
        </div>

        {activeReservation && activeReservation.status === 'active' && (
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-3">Reserva Atual</h3>
            <div 
              onClick={() => onNavigate('reservation')}
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-xl shadow-lg cursor-pointer active:scale-95 transition-transform"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg">{activeReservation.rackName}</p>
                  <p className="text-sm text-blue-100">Vaga #{activeReservation.spotNumber}</p>
                  <p className="text-xs text-blue-100 mt-1">
                    Iniciado às {new Date(activeReservation.startTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        )}

        <div>
          <h3 className="font-bold text-gray-900 mb-3">Histórico Recente</h3>
          <div className="space-y-3">
            {[
              { date: '25/09/2025', rack: 'Estação Centro', duration: '2h 15min', spot: 7 },
              { date: '24/09/2025', rack: 'Estação Parque', duration: '1h 30min', spot: 12 },
              { date: '23/09/2025', rack: 'Estação Centro', duration: '3h 45min', spot: 5 },
              { date: '22/09/2025', rack: 'Estação Metrô', duration: '45min', spot: 3 },
            ].map((item, index) => (
              <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{item.rack}</p>
                    <p className="text-sm text-gray-500">Vaga #{item.spot}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{item.date}</p>
                    <p className="text-xs text-gray-500">{item.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <button className="w-full bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            Configurações
          </button>
        </div>
      </div>
    </div>
  );
}