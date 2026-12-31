import type { Coords } from '../hooks/useUserLocation';

interface CafePoint {
  lat: number;
  lng: number;
}

const EARTH_RADIUS_KM = 6371;
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

export function distanceKm(from: Coords, to: CafePoint): number {
  const dLat = toRadians(to.lat - from.latitude);
  const dLng = toRadians(to.lng - from.longitude);
  const haversine =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) * Math.cos(toRadians(to.lat)) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(Math.min(1, haversine)));
}
