export interface BikeRack {
  id: string;
  name: string;
  location: string;
  address: string;
  totalSpots: number;
  availableSpots: number;
  distance: number;
  latitude: number;
  longitude: number;
}

export interface Reservation {
  id: string;
  rackId: string;
  rackName: string;
  spotNumber: number;
  startTime: Date;
  status: 'active' | 'completed';
  cameraUrl?: string;
}

export type Screen = 'home' | 'scanner' | 'reservation' | 'camera' | 'profile';