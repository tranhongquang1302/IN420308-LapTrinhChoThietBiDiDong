import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import BookingDateTimeInput from '../components/BookingDateTimeInput';
import Chip from '../components/Chip';
import ConfirmModal from '../components/ConfirmModal';
import { useBookings } from '../context/BookingsContext';
import { useToast } from '../context/ToastContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { validateBooking } from '../utils/validate';

type BookingProps = NativeStackScreenProps<RootStackParamList, 'Booking'>;

interface FieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

const GUESTS = [1, 2, 4, 6];
const HOUR_MS = 60 * 60 * 1000;

function Field({ label, error, children }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
    </View>
  );
}

export default function BookingScreen({ route, navigation }: BookingProps) {
  const { cafe } = route.params;
  const { add } = useBookings();
  const toast = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(2);
  const [when, setWhen] = useState(() => new Date(Date.now() + HOUR_MS));
  const [note, setNote] = useState('');
  const [remind, setRemind] = useState(true);
  const [submittedAt, setSubmittedAt] = useState<number | null>(null);
  const [confirming, setConfirming] = useState(false);
  const saved = useRef(false);

  const form = { name, phone, when };
  const errors = submittedAt === null ? {} : validateBooking(form, submittedAt);

  function onSubmit() {
    if (saved.current) return;

    const now = Date.now();
    setSubmittedAt(now);
    if (Object.keys(validateBooking(form, now)).length > 0) return;

    setConfirming(true);
  }

  function onConfirm() {
    if (saved.current) return;

    saved.current = true;
    setConfirming(false);
    add({
      id: route.key,
      cafe,
      name: name.trim(),
      phone,
      guests,
      when: when.toISOString(),
      note: note.trim(),
      remind,
    });
    toast.show(`Đã đặt bàn tại ${cafe.name}`);
    navigation.goBack();
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Đặt bàn tại {cafe.name}</Text>

        <Field label="Họ và tên" error={errors.name}>
          <TextInput
            accessibilityLabel="Họ và tên"
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Nguyễn Văn A"
            placeholderTextColor={colors.mute}
            autoCapitalize="words"
            autoComplete="name"
          />
        </Field>
        <Field label="Số điện thoại" error={errors.phone}>
          <TextInput
            accessibilityLabel="Số điện thoại"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="09xxxxxxxx"
            placeholderTextColor={colors.mute}
            keyboardType="phone-pad"
            autoComplete="tel"
            maxLength={10}
          />
        </Field>
        <Field label="Số người">
          <View style={styles.row}>
            {GUESTS.map((count) => (
              <Chip
                key={count}
                label={String(count)}
                active={guests === count}
                onPress={() => setGuests(count)}
              />
            ))}
          </View>
        </Field>
        <Field label="Ngày giờ" error={errors.when}>
          <BookingDateTimeInput value={when} onChange={setWhen} />
        </Field>
        <Field label="Ghi chú">
          <TextInput
            accessibilityLabel="Ghi chú"
            style={[styles.input, styles.note]}
            value={note}
            onChangeText={setNote}
            placeholder="Ví dụ: cần ổ cắm, chỗ yên tĩnh"
            placeholderTextColor={colors.mute}
            multiline
          />
        </Field>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Nhắc lịch trước 30 phút</Text>
          <Switch
            accessibilityLabel="Nhắc lịch trước 30 phút"
            value={remind}
            onValueChange={setRemind}
          />
        </View>
        <Pressable accessibilityRole="button" style={styles.button} onPress={onSubmit}>
          <Text style={styles.buttonText}>Đặt bàn</Text>
        </Pressable>
      </ScrollView>
      <ConfirmModal
        visible={confirming}
        title="Xác nhận đặt bàn"
        message={`Đặt bàn cho ${guests} người tại ${cafe.name} lúc ${when.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}?`}
        confirmLabel="Đặt bàn"
        onConfirm={onConfirm}
        onCancel={() => setConfirming(false)}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  form: { padding: space.lg, gap: space.md },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  field: { gap: 6 },
  label: { fontWeight: '600', color: colors.ink },
  input: { padding: 12, borderRadius: radius.card, backgroundColor: colors.card, fontSize: 16 },
  note: { minHeight: 90, textAlignVertical: 'top' },
  error: { color: colors.accent },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: space.sm,
  },
  switchLabel: { flexShrink: 1, fontWeight: '600', color: colors.ink },
  button: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
