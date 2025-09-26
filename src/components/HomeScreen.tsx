import { useState } from 'react';
import { Screen, Reservation, BikeRack } from '../types';
import { mockBikeRacks } from '../mockData';
import MapView from './MapView';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  onReserve: (rack: BikeRack) => void;
  activeReservation: Reservation | null;
}

export default function HomeScreen({ onNavigate, onReserve, activeReservation }: HomeScreenProps) {
  const [showMap, setShowMap] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const handleSelectRack = (rack: BikeRack) => {
    setShowMap(false);
    onReserve(rack);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600">
        <div className="px-6 pt-10 pb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h1 className="text-4xl font-black text-white tracking-tight">Bike Smart</h1>
              </div>
              <p className="text-emerald-50 text-sm ml-1">Estacione com segurança e inteligência</p>
            </div>
            
            <button className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
          </div>

          {activeReservation && activeReservation.status === 'active' && (
            <div 
              onClick={() => onNavigate('reservation')}
              className="bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-2xl cursor-pointer active:scale-98 transition-all border-2 border-blue-400 mb-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide mb-1">Reserva Ativa</p>
                    <p className="font-bold text-gray-900 text-lg">{activeReservation.rackName}</p>
                    <p className="text-sm text-gray-600">Vaga #{activeReservation.spotNumber}</p>
                  </div>
                </div>
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-t-[2rem] px-6 pt-6 min-h-[65vh] shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Estações Próximas</h2>
            
            <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
              <button 
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  viewMode === 'list' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-500'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <button 
                onClick={() => {
                  setViewMode('map');
                  setShowMap(true);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  viewMode === 'map' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-500'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="space-y-4 pb-4">
            {mockBikeRacks.map((rack) => (
              <div 
                key={rack.id}
                className="group bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-2xl p-5 shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`p-3 rounded-xl ${
                      rack.availableSpots > 0 ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <svg className={`w-6 h-6 ${
                        rack.availableSpots > 0 ? 'text-green-600' : 'text-red-600'
                      }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-xl mb-1 group-hover:text-primary transition-colors">{rack.name}</h3>
                      <p className="text-gray-500 text-sm flex items-center gap-1 mb-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        {rack.address}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full font-medium">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                        {rack.distance} km
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Vagas Disponíveis</p>
                    <div className="flex items-baseline gap-2">
                      <p className={`text-3xl font-black ${rack.availableSpots > 0 ? 'text-green-600' : 'text-red-500'}`}>
                        {rack.availableSpots}
                      </p>
                      <p className="text-gray-400 text-lg font-semibold">/ {rack.totalSpots}</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => onReserve(rack)}
                    disabled={rack.availableSpots === 0}
                    className={`px-6 py-4 rounded-xl font-bold text-sm transition-all shadow-lg ${
                      rack.availableSpots > 0 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 active:scale-95 shadow-green-500/30' 
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                    }`}
                  >
                    {rack.availableSpots > 0 ? (
                      <div className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                        </svg>
                        Reservar
                      </div>
                    ) : (
                      'Lotado'
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showMap && (
        <MapView 
          racks={mockBikeRacks}
          onSelectRack={handleSelectRack}
          onClose={() => setShowMap(false)}
        />
      )}
    </>
  );
}