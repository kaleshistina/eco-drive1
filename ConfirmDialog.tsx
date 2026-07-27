export interface Passenger {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedAt: string;
}

export interface Ride {
  id: string;
  driverId: string;
  driverName: string;
  driverAvatar: string;
  driverEmail: string;
  driverPhone: string;
  driverRating: number;
  origin: string;
  destination: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  availableSeats: number;
  totalSeats: number;
  pricePerPassenger: number;
  distanceKm: number;
  passengers: Passenger[];
  status: 'active' | 'cancelled' | 'completed';
  carModel: string;
  notes?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  phone: string;
}

export interface FilterOptions {
  origin: string;
  destination: string;
  date: string;
  minSeats: number;
  maxPrice: number;
  sortBy: 'price-asc' | 'price-desc' | 'time-asc' | 'seats-desc' | 'distance-asc';
}

export interface UserStats {
  ridesOffered: number;
  ridesJoined: number;
  totalSpent: number;
  totalEarned: number;
  totalMoneySaved: number;
  totalCO2SavedKg: number;
  totalKmShared: number;
  treesEquivalent: number;
}
