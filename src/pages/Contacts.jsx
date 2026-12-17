import { useState } from 'react';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from '../components/Icons';
import { validatePhone, validateEmail } from '../utils/validation';
import './Contacts.css';

function Contacts() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleFeedback = (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Введите имя (минимум 2 символа)';
    }

    const emailError = validateEmail(email);
    if (emailError) {
      nextErrors.email = emailError;
    }

    const phoneError = validatePhone(phone);
    if (phoneError) {
      nextErrors.phone = phoneError;
    }

    if (!message.trim() || message.trim().length < 5) {
      nextErrors.message = 'Напишите сообщение (минимум 5 символов)';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="contacts-page">
      <div className="contacts-header">
        <span className="contacts-badge"> Всегда на связи</span>
        <h1>Свяжитесь с нами</h1>
        <p className="contacts-subtitle">
          Есть вопросы по характеристикам, наличию или доставке? Позвоните нам,
          напишите на почту или загляните в наш шоурум в Минске.
        </p>
      </div>

      <div className="contacts-grid">
        <div className="contact-card">
          <div className="contact-icon">
            <PhoneIcon size={23} />
          </div>
          <h2>Телефоны</h2>
          <p>+375 (29) 335-47-83</p>
          <p>+375 (44) 465-76-75</p>
          <span className="contact-note">Приём звонков в рабочее время</span>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <MailIcon size={23} />
          </div>
          <h2>Электронная почта</h2>
          <p>info@branmakshop.by</p>
          <p>support@branmakshop.by</p>
          <span className="contact-note">Отвечаем в течение 15 минут</span>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <MapPinIcon size={23} />
          </div>
          <h2>Наш магазин</h2>
          <p>г. Минск, ул. Бобруйская, 27</p>
          <p>ТЦ «Galileo», 3 этаж</p>
          <span className="contact-note">Бесплатная парковка для клиентов</span>
        </div>
      </div>

      <div className="contacts-bottom-grid">
        <div className="schedule-block">
          <h2 className="schedule-title">
            <ClockIcon size={21} />
            <span>График работы</span>
          </h2>
          <div className="schedule-row">
            <span>Понедельник - Пятница</span>
            <strong>09:00 - 20:00</strong>
          </div>
          <div className="schedule-row">
            <span>Суббота</span>
            <strong>10:00 - 18:00</strong>
          </div>
          <div className="schedule-row">
            <span>Воскресенье</span>
            <strong>10:00 - 16:00</strong>
          </div>
          <p className="schedule-footer">
            Онлайн-заказы через корзину принимаются круглосуточно!
          </p>
        </div>

        <div className="feedback-block">
          <h2>Задать вопрос</h2>
          {sent ? (
            <div className="feedback-success">
              ✓ Сообщение отправлено! Мы ответим вам в ближайшее время.
            </div>
          ) : (
            <form className="feedback-form" onSubmit={handleFeedback} noValidate>
              <div className="form-field">
                <input
                  type="text"
                  placeholder="Ваше имя"
                  className={errors.name ? 'input-error' : ''}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                />
                {errors.name && <span className="field-error-text">{errors.name}</span>}
              </div>

              <div className="form-field">
                <input
                  type="tel"
                  placeholder="Телефон (+375 29 335-47-83)"
                  className={errors.phone ? 'input-error' : ''}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: '' });
                  }}
                />
                {errors.phone && <span className="field-error-text">{errors.phone}</span>}
              </div>

              <div className="form-field">
                <input
                  type="email"
                  placeholder="Email (name@mail.by)"
                  className={errors.email ? 'input-error' : ''}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                />
                {errors.email && <span className="field-error-text">{errors.email}</span>}
              </div>

              <div className="form-field">
                <textarea
                  rows="3"
                  placeholder="Ваш вопрос..."
                  className={errors.message ? 'input-error' : ''}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                ></textarea>
                {errors.message && <span className="field-error-text">{errors.message}</span>}
              </div>

              <button type="submit">Отправить сообщение</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contacts;
