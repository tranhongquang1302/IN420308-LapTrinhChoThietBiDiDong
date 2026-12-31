interface BookingForm {
  name: string;
  phone: string;
  when: Date;
}

interface BookingErrors {
  name?: string;
  phone?: string;
  when?: string;
}

const PAST_TOLERANCE_MS = 60_000;

export function validateBooking(
  { name, phone, when }: BookingForm,
  now = Date.now()
): BookingErrors {
  const errors: BookingErrors = {};

  if (name.trim().length < 2) {
    errors.name = 'Họ và tên phải có ít nhất 2 ký tự.';
  }
  if (!/^0\d{9}$/.test(phone)) {
    errors.phone = 'Số điện thoại phải có 10 chữ số và bắt đầu bằng 0.';
  }

  const timestamp = when.getTime();
  if (!Number.isFinite(timestamp)) {
    errors.when = 'Vui lòng chọn ngày giờ hợp lệ.';
  } else if (timestamp < now - PAST_TOLERANCE_MS) {
    errors.when = 'Ngày giờ đặt bàn không được ở trong quá khứ.';
  }

  return errors;
}
