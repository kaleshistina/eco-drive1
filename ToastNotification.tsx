// Environmental and financial calculation constants
export const CO2_PER_KM_GRAMS = 120; // Average gasoline vehicle CO2 emissions in grams per km
export const ESTIMATED_SOLO_COST_PER_KM = 0.28; // Estimated cost per km for solo driver (fuel + wear + parking)
export const CO2_PER_TREE_YEAR_KG = 21; // One mature tree absorbs ~21kg CO2 per year

/**
 * Calculate total estimated trip operating cost
 */
export function calculateTotalTripCost(distanceKm: number): number {
  return Math.round(distanceKm * ESTIMATED_SOLO_COST_PER_KM * 100) / 100;
}

/**
 * Calculate money saved by joining/sharing a ride vs driving alone
 */
export function calculateMoneySaved(distanceKm: number, pricePerPassenger: number): number {
  const soloCost = calculateTotalTripCost(distanceKm);
  const savings = soloCost - pricePerPassenger;
  return Math.max(0, Math.round(savings * 100) / 100);
}

/**
 * Calculate CO2 emissions for a solo trip in kg
 */
export function calculateSoloCO2Grams(distanceKm: number): number {
  return Math.round(distanceKm * CO2_PER_KM_GRAMS);
}

/**
 * Calculate CO2 saved by car-pooling
 * When N passengers share 1 car instead of driving N separate cars,
 * CO2 saved = (N) * (Solo Car CO2) - (1 Shared Car CO2)
 */
export function calculateCO2SavedKg(distanceKm: number, passengerCount: number = 1): number {
  if (passengerCount <= 0) return 0;
  // Grams saved when replacing (passengerCount) solo cars
  const gramsSaved = distanceKm * CO2_PER_KM_GRAMS * passengerCount;
  return Math.round((gramsSaved / 1000) * 10) / 10;
}

/**
 * Calculate tree equivalent for CO2 saved
 */
export function calculateTreeEquivalent(co2SavedKg: number): number {
  return Math.round((co2SavedKg / CO2_PER_TREE_YEAR_KG) * 10) / 10;
}

/**
 * Format currency nicely
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format distance in kilometers
 */
export function formatDistance(distanceKm: number): string {
  return `${distanceKm} km`;
}

/**
 * Format CO2 savings cleanly (g or kg)
 */
export function formatCO2(gramsOrKg: number, isKg = true): string {
  if (!isKg) {
    if (gramsOrKg >= 1000) {
      return `${(gramsOrKg / 1000).toFixed(1)} kg CO₂`;
    }
    return `${Math.round(gramsOrKg)} g CO₂`;
  }
  if (gramsOrKg < 1) {
    return `${Math.round(gramsOrKg * 1000)} g CO₂`;
  }
  return `${gramsOrKg.toFixed(1)} kg CO₂`;
}

/**
 * Format date nicely (e.g. "Mon, Oct 24, 2026")
 */
export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString + 'T00:00:00');
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Check if a date string is today or tomorrow
 */
export function getDateBadge(dateString: string): string | null {
  if (!dateString) return null;
  const today = new Date();
  const date = new Date(dateString + 'T00:00:00');
  
  const todayStr = today.toISOString().split('T')[0];
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  if (dateString === todayStr) return 'Today';
  if (dateString === tomorrowStr) return 'Tomorrow';
  return null;
}
