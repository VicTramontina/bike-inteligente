import { useState } from 'react';
import { Screen, Reservation, BikeRack } from './types';
import { mockReservation } from './mockData';
import HomeScreen from './components/HomeScreen';
import QRScanner from './components/QRScanner';
import ReservationView from './components/ReservationView';
import CameraView from './components/CameraView';
import ProfileScreen from './components/ProfileScreen';
import BottomNav from './components/BottomNav';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [activeReservation, setActiveReservation] = useState<Reservation | null>(null);
  const [selectedRack, setSelectedRack] = useState<BikeRack | null>(null);

  const handleReserve = (rack: BikeRack) => {
    const newReservation: Reservation = {
      id: `res-${Date.now()}`,
      rackId: rack.id,
      rackName: rack.name,
      spotNumber: Math.floor(Math.random() * rack.totalSpots) + 1,
      startTime: new Date(),
      status: 'active',
      cameraUrl: 'https://example.com/camera-feed',
    };
    setActiveReservation(newReservation);
    setSelectedRack(rack);
    setCurrentScreen('reservation');
  };

  const handleScanForLock = () => {
    setCurrentScreen('scanner');
  };

  const handleUnlock = () => {
    if (activeReservation) {
      setActiveReservation({ ...activeReservation, status: 'completed' });
      setTimeout(() => {
        setActiveReservation(null);
        setCurrentScreen('home');
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {currentScreen === 'home' && (
        <HomeScreen 
          onNavigate={setCurrentScreen}
          onReserve={handleReserve}
          activeReservation={activeReservation}
        />
      )}
      {currentScreen === 'scanner' && (
        <QRScanner 
          onScanComplete={handleUnlock}
          onBack={() => setCurrentScreen('reservation')}
          mode={activeReservation ? 'unlock' : 'lock'}
        />
      )}
      {currentScreen === 'reservation' && activeReservation && (
        <ReservationView 
          reservation={activeReservation}
          onScanToUnlock={handleScanForLock}
          onViewCamera={() => setCurrentScreen('camera')}
        />
      )}
      {currentScreen === 'camera' && activeReservation && (
        <CameraView 
          reservation={activeReservation}
          onBack={() => setCurrentScreen('reservation')}
        />
      )}
      {currentScreen === 'profile' && (
        <ProfileScreen 
          activeReservation={activeReservation}
          onNavigate={setCurrentScreen}
        />
      )}
      
      <BottomNav 
        currentScreen={currentScreen} 
        onNavigate={setCurrentScreen}
        hasActiveReservation={!!activeReservation}
      />
    </div>
  );
}

export default App;