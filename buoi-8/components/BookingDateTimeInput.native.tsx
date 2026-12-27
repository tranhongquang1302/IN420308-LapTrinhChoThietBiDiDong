import { useState } from 'react';
import { Keyboard, Platform, StyleSheet, View } from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import Chip from './Chip';
import type { BookingDateTimeInputProps } from './BookingDateTimeInput';
import { space } from '../theme';

type PickerMode = 'date' | 'time';

export default function BookingDateTimeInput({ value, onChange }: BookingDateTimeInputProps) {
  const [pickerMode, setPickerMode] = useState<PickerMode | null>(null);

  function openPicker(mode: PickerMode) {
    Keyboard.dismiss();
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value,
        mode,
        is24Hour: true,
        onValueChange: (_, picked) => onChange(picked),
      });
      return;
    }
    setPickerMode(mode);
  }

  const date = value.toLocaleDateString('vi-VN');
  const time = value.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      <View style={styles.row}>
        <Chip
          label={date}
          accessibilityLabel={`Chọn ngày đặt bàn, ${date}`}
          active={pickerMode === 'date'}
          onPress={() => openPicker('date')}
        />
        <Chip
          label={time}
          accessibilityLabel={`Chọn giờ đặt bàn, ${time}`}
          active={pickerMode === 'time'}
          onPress={() => openPicker('time')}
        />
      </View>
      {pickerMode !== null && (
        <>
          <DateTimePicker
            value={value}
            mode={pickerMode}
            display="spinner"
            onValueChange={(_, picked) => onChange(picked)}
          />
          <View style={styles.row}>
            <Chip label="Xong" onPress={() => setPickerMode(null)} />
          </View>
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
});
