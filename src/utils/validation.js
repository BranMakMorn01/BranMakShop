export function validatePhone(phone) {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  const belarusPhoneRegex = /^(\+375|80)(25|29|33|44)\d{7}$/;

  if (!cleaned) {
    return 'Введите номер телефона';
  }
  if (!belarusPhoneRegex.test(cleaned)) {
    return 'Введите корректный номер, например: +375 (29) 123-45-67';
  }
  return '';
}

export function validateEmail(email) {
  const trimmed = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!trimmed) {
    return 'Введите адрес электронной почты';
  }
  if (!emailRegex.test(trimmed)) {
    return 'Введите корректный Email, например: name@mail.by';
  }
  return '';
}
