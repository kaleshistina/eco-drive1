import { Ride, User, UserStats } from '../types/ride';
import { calculateCO2SavedKg, calculateMoneySaved } from './calculations';

export const DEMO_USER: User = {
  id: 'user-arta-001',
  name: 'Arta K.',
  email: 'arta@example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'Computer Science Student @ University of Pristina',
  phone: '+383 44 123 456',
};

const STORAGE_KEYS = {
  RIDES: 'ecoride_rides_v2',
  USER: 'ecoride_demo_user',
  INITIALIZED: 'ecoride_initialized_v2',
};

// Helper to get today's date + offset days YYYY-MM-DD
function getFutureDateStr(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toISOString().split('T')[0];
}

export const INITIAL_DEMO_RIDES: Ride[] = [
  {
    id: 'ride-101',
    driverId: 'driver-1',
    driverName: 'Dren Rugova',
    driverAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    driverEmail: 'dren@student.edu',
    driverPhone: '+383 49 111 222',
    driverRating: 4.9,
    origin: 'Pristina',
    destination: 'Prizren',
    date: getFutureDateStr(0), // Today
    time: '14:30',
    availableSeats: 3,
    totalSeats: 4,
    pricePerPassenger: 5,
    distanceKm: 85,
    passengers: [
      {
        id: 'user-p1',
        name: 'Blend Hoxha',
        email: 'blend@student.edu',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        joinedAt: new Date().toISOString(),
      },
    ],
    status: 'active',
    carModel: 'VW Golf 8 (2022)',
    notes: 'Leaving from Campus Canteen. Non-smoking ride, room for medium luggage.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'ride-102',
    driverId: 'driver-2',
    driverName: 'Liridona Krasniqi',
    driverAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    driverEmail: 'liridona@company.com',
    driverPhone: '+383 49 333 444',
    driverRating: 4.8,
    origin: 'Pristina',
    destination: 'Ferizaj',
    date: getFutureDateStr(0),
    time: '17:00',
    availableSeats: 2,
    totalSeats: 3,
    pricePerPassenger: 3,
    distanceKm: 38,
    passengers: [],
    status: 'active',
    carModel: 'Toyota Prius Hybrid',
    notes: 'Daily office commute. Flexible pickup near Flag Circle.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'ride-103',
    driverId: DEMO_USER.id, // Offered by Arta K.
    driverName: DEMO_USER.name,
    driverAvatar: DEMO_USER.avatar,
    driverEmail: DEMO_USER.email,
    driverPhone: DEMO_USER.phone,
    driverRating: 5.0,
    origin: 'Prizren',
    destination: 'Pristina',
    date: getFutureDateStr(1), // Tomorrow
    time: '08:00',
    availableSeats: 2,
    totalSeats: 4,
    pricePerPassenger: 5,
    distanceKm: 85,
    passengers: [
      {
        id: 'user-p2',
        name: 'Erion Shala',
        email: 'erion@student.edu',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        joinedAt: new Date().toISOString(),
      },
      {
        id: 'user-p3',
        name: 'Zana Berisha',
        email: 'zana@student.edu',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
        joinedAt: new Date().toISOString(),
      },
    ],
    status: 'active',
    carModel: 'Renault Clio (2021)',
    notes: 'Morning student trip to Faculty of Natural Sciences. Punctual departure!',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'ride-104',
    driverId: 'driver-3',
    driverName: 'Agon Gashi',
    driverAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    driverEmail: 'agon@gashi.com',
    driverPhone: '+383 44 555 666',
    driverRating: 4.95,
    origin: 'Gjilan',
    destination: 'Pristina',
    date: getFutureDateStr(1),
    time: '07:30',
    availableSeats: 1,
    totalSeats: 3,
    pricePerPassenger: 4,
    distanceKm: 46,
    passengers: [
      {
        id: DEMO_USER.id, // Arta joined this ride
        name: DEMO_USER.name,
        email: DEMO_USER.email,
        avatar: DEMO_USER.avatar,
        joinedAt: new Date().toISOString(),
      },
      {
        id: 'user-p4',
        name: 'Krenar Maliqi',
        email: 'krenar@mail.com',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
        joinedAt: new Date().toISOString(),
      },
    ],
    status: 'active',
    carModel: 'Audi A3 S-line',
    notes: 'Direct drive via highway. AC available.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'ride-105',
    driverId: 'driver-4',
    driverName: 'Vlora Bajrami',
    driverAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    driverEmail: 'vlora@tech.io',
    driverPhone: '+383 45 777 888',
    driverRating: 4.88,
    origin: 'Ferizaj',
    destination: 'Pristina',
    date: getFutureDateStr(2),
    time: '08:30',
    availableSeats: 3,
    totalSeats: 3,
    pricePerPassenger: 3,
    distanceKm: 38,
    passengers: [],
    status: 'active',
    carModel: 'Skoda Octavia TSI',
    notes: 'Tech meetup commute. Great playlist & comfortable seating!',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'ride-106',
    driverId: 'driver-5',
    driverName: 'Valon Zeka',
    driverAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    driverEmail: 'valon@peja.org',
    driverPhone: '+383 49 999 000',
    driverRating: 4.75,
    origin: 'Peja',
    destination: 'Pristina',
    date: getFutureDateStr(2),
    time: '12:00',
    availableSeats: 2,
    totalSeats: 4,
    pricePerPassenger: 6,
    distanceKm: 95,
    passengers: [],
    status: 'active',
    carModel: 'Hyundai Ioniq Electric',
    notes: 'Zero emission electric vehicle! Departure near Peja Center Square.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'ride-107',
    driverId: 'driver-6',
    driverName: 'Edona Morina',
    driverAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    driverEmail: 'edona@mitrovica.edu',
    driverPhone: '+383 44 222 333',
    driverRating: 4.9,
    origin: 'Mitrovica',
    destination: 'Pristina',
    date: getFutureDateStr(3),
    time: '09:00',
    availableSeats: 3,
    totalSeats: 4,
    pricePerPassenger: 4,
    distanceKm: 40,
    passengers: [],
    status: 'active',
    carModel: 'Ford Focus EcoBoost',
    notes: 'Regular university commute. Quiet and friendly atmosphere.',
    createdAt: new Date().toISOString(),
  },
];

// Helper to check if browser environment
function isClient(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

/**
 * Initialize storage with default data if empty
 */
export function initStorage(): void {
  if (!isClient()) return;

  try {
    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    if (!initialized) {
      localStorage.setItem(STORAGE_KEYS.RIDES, JSON.stringify(INITIAL_DEMO_RIDES));
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(DEMO_USER));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    }
  } catch (e) {
    console.error('Failed to initialize localStorage', e);
  }
}

/**
 * Reset all data back to demo default
 */
export function resetStorage(): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(STORAGE_KEYS.RIDES, JSON.stringify(INITIAL_DEMO_RIDES));
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(DEMO_USER));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  } catch (e) {
    console.error('Failed to reset storage', e);
  }
}

/**
 * Get current demo user
 */
export function getCurrentUser(): User {
  if (!isClient()) return DEMO_USER;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : DEMO_USER;
  } catch (e) {
    return DEMO_USER;
  }
}

/**
 * Get all rides
 */
export function getRides(): Ride[] {
  if (!isClient()) return INITIAL_DEMO_RIDES;
  try {
    initStorage();
    const data = localStorage.getItem(STORAGE_KEYS.RIDES);
    return data ? JSON.parse(data) : INITIAL_DEMO_RIDES;
  } catch (e) {
    return INITIAL_DEMO_RIDES;
  }
}

/**
 * Save rides to localStorage
 */
function saveRides(rides: Ride[]): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(STORAGE_KEYS.RIDES, JSON.stringify(rides));
  } catch (e) {
    console.error('Failed to save rides', e);
  }
}

/**
 * Get ride by ID
 */
export function getRideById(id: string): Ride | undefined {
  const rides = getRides();
  return rides.find((r) => r.id === id);
}

/**
 * Add a new ride
 */
export function addRide(
  rideData: Omit<Ride, 'id' | 'createdAt' | 'passengers' | 'status' | 'driverId' | 'driverName' | 'driverAvatar' | 'driverEmail' | 'driverPhone' | 'driverRating'> & {
    driverId?: string;
    driverName?: string;
    driverAvatar?: string;
    driverEmail?: string;
    driverPhone?: string;
    driverRating?: number;
  }
): Ride {
  const rides = getRides();
  const currentUser = getCurrentUser();

  const newRide: Ride = {
    ...rideData,
    id: `ride-${Date.now()}`,
    driverId: rideData.driverId || currentUser.id,
    driverName: rideData.driverName || currentUser.name,
    driverAvatar: rideData.driverAvatar || currentUser.avatar,
    driverEmail: rideData.driverEmail || currentUser.email,
    driverPhone: rideData.driverPhone || currentUser.phone,
    driverRating: rideData.driverRating || 5.0,
    passengers: [],
    status: 'active',
    createdAt: new Date().toISOString(),
  };

  rides.unshift(newRide);
  saveRides(rides);
  return newRide;
}

/**
 * Join a ride as current user
 */
export function joinRide(rideId: string): { success: boolean; message: string; ride?: Ride } {
  const rides = getRides();
  const currentUser = getCurrentUser();
  const index = rides.findIndex((r) => r.id === rideId);

  if (index === -1) {
    return { success: false, message: 'Ride not found' };
  }

  const ride = rides[index];

  if (ride.driverId === currentUser.id) {
    return { success: false, message: 'You are the driver of this ride!' };
  }

  if (ride.availableSeats <= 0) {
    return { success: false, message: 'No available seats left on this ride.' };
  }

  const alreadyJoined = ride.passengers.some((p) => p.id === currentUser.id);
  if (alreadyJoined) {
    return { success: false, message: 'You have already joined this ride.' };
  }

  const updatedRide: Ride = {
    ...ride,
    availableSeats: ride.availableSeats - 1,
    passengers: [
      ...ride.passengers,
      {
        id: currentUser.id,
        name: currentUser.name,
        email: currentUser.email,
        avatar: currentUser.avatar,
        joinedAt: new Date().toISOString(),
      },
    ],
  };

  rides[index] = updatedRide;
  saveRides(rides);

  return { success: true, message: 'You successfully joined the ride!', ride: updatedRide };
}

/**
 * Leave a ride as current user
 */
export function leaveRide(rideId: string): { success: boolean; message: string; ride?: Ride } {
  const rides = getRides();
  const currentUser = getCurrentUser();
  const index = rides.findIndex((r) => r.id === rideId);

  if (index === -1) {
    return { success: false, message: 'Ride not found' };
  }

  const ride = rides[index];
  const passengerIndex = ride.passengers.findIndex((p) => p.id === currentUser.id);

  if (passengerIndex === -1) {
    return { success: false, message: 'You are not a passenger in this ride.' };
  }

  const updatedPassengers = ride.passengers.filter((p) => p.id !== currentUser.id);
  const updatedRide: Ride = {
    ...ride,
    availableSeats: ride.availableSeats + 1,
    passengers: updatedPassengers,
  };

  rides[index] = updatedRide;
  saveRides(rides);

  return { success: true, message: 'You left the ride.', ride: updatedRide };
}

/**
 * Cancel/Delete a ride offered by driver
 */
export function cancelRide(rideId: string): { success: boolean; message: string } {
  const rides = getRides();
  const currentUser = getCurrentUser();
  const index = rides.findIndex((r) => r.id === rideId);

  if (index === -1) {
    return { success: false, message: 'Ride not found' };
  }

  const ride = rides[index];
  if (ride.driverId !== currentUser.id) {
    return { success: false, message: 'Only the driver can cancel this ride.' };
  }

  // Set status to cancelled or remove from list
  const updatedRide: Ride = {
    ...ride,
    status: 'cancelled',
  };

  rides[index] = updatedRide;
  saveRides(rides);

  return { success: true, message: 'Ride cancelled successfully.' };
}

/**
 * Edit a ride offered by current driver
 */
export function updateRide(
  rideId: string,
  updates: Partial<Omit<Ride, 'id' | 'driverId' | 'passengers'>>
): { success: boolean; message: string; ride?: Ride } {
  const rides = getRides();
  const currentUser = getCurrentUser();
  const index = rides.findIndex((r) => r.id === rideId);

  if (index === -1) {
    return { success: false, message: 'Ride not found' };
  }

  const ride = rides[index];
  if (ride.driverId !== currentUser.id) {
    return { success: false, message: 'Only the driver can edit this ride.' };
  }

  const updatedRide: Ride = {
    ...ride,
    ...updates,
  };

  rides[index] = updatedRide;
  saveRides(rides);

  return { success: true, message: 'Ride updated successfully.', ride: updatedRide };
}

/**
 * Compute global & user statistics dynamically
 */
export function getUserStats(): UserStats {
  const rides = getRides();
  const currentUser = getCurrentUser();

  // Rides offered by Arta K.
  const offeredRides = rides.filter((r) => r.driverId === currentUser.id && r.status === 'active');
  
  // Rides joined by Arta K.
  const joinedRides = rides.filter(
    (r) => r.driverId !== currentUser.id && r.passengers.some((p) => p.id === currentUser.id)
  );

  let totalSpent = 0;
  let totalMoneySaved = 0;
  let totalCO2SavedKg = 0;
  let totalKmShared = 0;

  // Joined rides financial and eco calculations
  joinedRides.forEach((ride) => {
    totalSpent += ride.pricePerPassenger;
    const savings = calculateMoneySaved(ride.distanceKm, ride.pricePerPassenger);
    totalMoneySaved += savings;
    totalCO2SavedKg += calculateCO2SavedKg(ride.distanceKm, 1);
    totalKmShared += ride.distanceKm;
  });

  // Offered rides calculations (earning and CO2 savings from sharing with others)
  let totalEarned = 0;
  offeredRides.forEach((ride) => {
    const passengerCount = ride.passengers.length;
    totalEarned += ride.pricePerPassenger * passengerCount;
    if (passengerCount > 0) {
      totalCO2SavedKg += calculateCO2SavedKg(ride.distanceKm, passengerCount);
      totalKmShared += ride.distanceKm * passengerCount;
      // Driver also saves by splitting total trip costs with passengers
      const tripCost = ride.distanceKm * 0.28;
      const netDriverCost = tripCost - (ride.pricePerPassenger * passengerCount);
      const driverSavings = Math.max(0, tripCost - netDriverCost);
      totalMoneySaved += driverSavings;
    }
  });

  const treesEquivalent = Math.round((totalCO2SavedKg / 21) * 10) / 10;

  return {
    ridesOffered: offeredRides.length,
    ridesJoined: joinedRides.length,
    totalSpent: Math.round(totalSpent * 100) / 100,
    totalEarned: Math.round(totalEarned * 100) / 100,
    totalMoneySaved: Math.round(totalMoneySaved * 100) / 100,
    totalCO2SavedKg: Math.round(totalCO2SavedKg * 10) / 10,
    totalKmShared: Math.round(totalKmShared),
    treesEquivalent,
  };
}

/**
 * Compute platform-wide summary statistics for home page hero
 */
export function getPlatformStats() {
  const rides = getRides();

  let totalRidesCount = rides.length;
  let totalPassengersCount = 0;
  let totalKm = 0;
  let totalMoneySaved = 0;
  let totalCO2Saved = 0;

  rides.forEach((ride) => {
    const passengerCount = ride.passengers.length;
    totalPassengersCount += passengerCount;
    totalKm += ride.distanceKm;

    if (passengerCount > 0) {
      totalCO2Saved += calculateCO2SavedKg(ride.distanceKm, passengerCount);
      passengerCount > 0 && (totalMoneySaved += calculateMoneySaved(ride.distanceKm, ride.pricePerPassenger) * passengerCount);
    }
  });

  return {
    totalRides: totalRidesCount + 128, // Base community + current
    activeUsers: 840 + totalPassengersCount,
    moneySavedUsd: Math.round(4120 + totalMoneySaved),
    co2SavedKg: Math.round(1850 + totalCO2Saved),
    kmShared: Math.round(14200 + totalKm),
  };
}
