import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

export interface Coords {
  latitude: number;
  longitude: number;
}

type LocationState =
  | { coords: null; status: 'loading' | 'denied' }
  | { coords: Coords; status: 'granted' };

async function requestLocation(): Promise<LocationState> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      const { coords: { latitude, longitude } } = await Location.getCurrentPositionAsync({});
      return { coords: { latitude, longitude }, status: 'granted' };
    }
  } catch {
    // The app can still show cafes when the device cannot supply coordinates.
  }

  return { coords: null, status: 'denied' };
}

// Share the permission request and position across tabs for this app session.
let locationRequest: Promise<LocationState> | undefined;

export default function useUserLocation(): LocationState {
  const [location, setLocation] = useState<LocationState>({ coords: null, status: 'loading' });

  useEffect(() => {
    let alive = true;
    locationRequest ??= requestLocation();
    void locationRequest.then((result) => {
      if (alive) setLocation(result);
    });

    return () => {
      alive = false;
    };
  }, []);

  return location;
}
