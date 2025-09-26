import { BikeRack, Reservation } from './types';

export const mockBikeRacks: BikeRack[] = [
  {
    id: '1',
    name: 'Estação Centro',
    location: 'Centro',
    address: 'Av. Paulista, 1000',
    totalSpots: 20,
    availableSpots: 5,
    distance: 0.5,
    latitude: -23.561684,
    longitude: -46.655981,
  },
  {
    id: '2',
    name: 'Estação Parque',
    location: 'Parque Ibirapuera',
    address: 'Av. Pedro Álvares Cabral, s/n',
    totalSpots: 30,
    availableSpots: 12,
    distance: 1.2,
    latitude: -23.587416,
    longitude: -46.657634,
  },
  {
    id: '3',
    name: 'Estação Shopping',
    location: 'Shopping Morumbi',
    address: 'Av. Roque Petroni Jr, 1089',
    totalSpots: 15,
    availableSpots: 0,
    distance: 2.8,
    latitude: -23.623520,
    longitude: -46.697866,
  },
  {
    id: '4',
    name: 'Estação Metrô',
    location: 'Metrô Vila Madalena',
    address: 'Rua Fradique Coutinho, 1500',
    totalSpots: 25,
    availableSpots: 18,
    distance: 0.8,
    latitude: -23.546520,
    longitude: -46.689810,
  },
];

export const mockReservation: Reservation = {
  id: 'res-001',
  rackId: '1',
  rackName: 'Estação Centro',
  spotNumber: 7,
  startTime: new Date(),
  status: 'active',
  cameraUrl: 'https://example.com/camera-feed',
};