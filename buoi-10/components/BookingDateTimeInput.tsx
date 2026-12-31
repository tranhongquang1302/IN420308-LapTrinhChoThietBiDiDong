import { StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

export interface BookingDateTimeInputProps {
  value: Date;
  onChange: (value: Date) => void;
}

export default function BookingDateTimeInput({ value }: BookingDateTimeInputProps) {
  return (
    <>
      <Text style={styles.value}>
        {value.toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}
      </Text>
      <Text style={styles.hint}>Mở ứng dụng bằng Expo Go trên điện thoại để đổi ngày giờ.</Text>
    </>
  );
}

const styles = StyleSheet.create({
  value: { fontSize: 16, color: colors.ink },
  hint: { color: colors.mute },
});
