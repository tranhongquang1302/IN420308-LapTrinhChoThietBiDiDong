import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Callout, Marker } from 'react-native-maps';
import { CAFES } from '../data/cafes';
import useUserLocation from '../hooks/useUserLocation';
import { colors, radius, space } from '../theme';
import type { TabParamList } from '../types';

type MapProps = BottomTabScreenProps<TabParamList, 'Map'>;

const FALLBACK = { latitude: 10.4602, longitude: 105.6331 };

export default function MapScreen({ navigation }: MapProps) {
  const { coords, status } = useUserLocation();
  const map = useRef<MapView>(null);
  const [mapReady, setMapReady] = useState(false);
  const region = useMemo(
    () => ({ ...(coords ?? FALLBACK), latitudeDelta: 0.04, longitudeDelta: 0.04 }),
    [coords]
  );

  useEffect(() => {
    if (mapReady && coords) {
      map.current?.animateToRegion(region);
    }
  }, [coords, mapReady, region]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.mapArea}>
        <MapView
          ref={map}
          style={StyleSheet.absoluteFill}
          initialRegion={region}
          onMapReady={() => setMapReady(true)}
          showsUserLocation={status === 'granted'}
        >
          {CAFES.map((cafe) => (
            <Marker key={cafe.id} coordinate={{ latitude: cafe.lat, longitude: cafe.lng }}>
              <Callout
                onPress={() => navigation.navigate('Explore', { screen: 'Detail', params: { cafe } })}
              >
                <View style={styles.callout}>
                  <Text style={styles.cafeName}>{cafe.name}</Text>
                  <Text>★ {cafe.rating} · Bấm để xem</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>

        {status === 'denied' && (
          <View style={styles.banner} accessibilityLiveRegion="polite">
            <Text style={styles.bannerText}>
              Chưa lấy được vị trí. Bản đồ đang hiển thị khu vực Cao Lãnh.
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  mapArea: { flex: 1 },
  callout: { maxWidth: 180 },
  cafeName: { fontWeight: '700' },
  banner: {
    position: 'absolute',
    top: space.md,
    left: space.md,
    right: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  bannerText: { color: colors.ink },
});
