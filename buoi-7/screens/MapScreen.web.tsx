import { StyleSheet, Text, View } from 'react-native';
import { colors, space } from '../theme';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>Mở ứng dụng bằng Expo Go trên điện thoại để xem bản đồ.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.lg,
    backgroundColor: colors.bg,
  },
  message: { color: colors.ink, fontSize: 16, textAlign: 'center' },
});
