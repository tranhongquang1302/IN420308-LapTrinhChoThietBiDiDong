import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useBookings } from '../context/BookingsContext';
import { colors, radius, space } from '../theme';

export default function ProfileScreen() {
  const { bookings } = useBookings();

  return (
    <ScrollView style={styles.background} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Lịch đặt bàn</Text>
      {bookings.length === 0 && <Text style={styles.meta}>Chưa có lịch đặt nào.</Text>}
      {bookings.map((booking) => (
        <View key={booking.id} style={styles.card}>
          <Text style={styles.name}>{booking.cafe.name}</Text>
          <Text style={styles.meta}>
            {new Date(booking.when).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}
            {' · '}{booking.guests} người
          </Text>
          <Text style={styles.meta}>{booking.name} · {booking.phone}</Text>
          {booking.note !== '' && <Text style={styles.meta}>{booking.note}</Text>}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  background: { backgroundColor: colors.bg },
  container: { padding: space.lg, gap: space.md },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  card: { padding: space.md, borderRadius: radius.card, backgroundColor: colors.card, gap: 4 },
  name: { fontSize: 18, fontWeight: '600', color: colors.ink },
  meta: { color: colors.mute },
});
