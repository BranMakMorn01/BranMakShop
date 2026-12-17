import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from '../store/cartSlice';
import { selectCartItems, selectCartTotal } from '../store/selectors';
import { validatePhone, validateEmail } from '../utils/validation';
import './Cart.css';

function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const handleCheckout = (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.name = 'Введите имя (минимум 2 символа)';
    }

    const phoneError = validatePhone(customerPhone);
    if (phoneError) {
      nextErrors.phone = phoneError;
    }

    const emailError = validateEmail(customerEmail);
    if (emailError) {
      nextErrors.email = emailError;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    dispatch(clearCart());
    setOrderSubmitted(true);
  };

  if (orderSubmitted) {
    return (
      <div className="cart-empty">
        <div className="order-success-icon">✓</div>
        <h1>Заказ успешно оформлен!</h1>
        <p>
          Спасибо, {customerName}! Чек отправлен на {customerEmail}, а менеджер
          свяжется с вами по номеру {customerPhone}.
        </p>
        <Link to="/catalog" className="cart-cta-btn">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h1>Корзина пуста</h1>
        <p>Добавьте понравившиеся товары из каталога</p>
        <Link to="/catalog" className="cart-cta-btn">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header-row">
        <h1>Корзина</h1>
        <button
          type="button"
          className="cart-clear-btn"
          onClick={() => dispatch(clearCart())}
        >
          Очистить корзину
        </button>
      </div>

      <div className="cart-layout">
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <span className="cart-item-unit">{item.price} BYN / шт.</span>
              </div>

              <div className="cart-qty-controls">
                <button
                  type="button"
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => dispatch(addToCart(item))}>
                  +
                </button>
              </div>

              <div className="cart-item-sum">{item.price * item.quantity} BYN</div>

              <button
                type="button"
                className="cart-remove-btn"
                onClick={() => dispatch(removeFromCart(item.id))}
                aria-label="Удалить товар"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <form className="checkout-card" onSubmit={handleCheckout} noValidate>
          <h2>Оформление заказа</h2>
          <div className="checkout-summary">
            <span>Итого к оплате:</span>
            <strong>{total} BYN</strong>
          </div>

          <label className="checkout-label">
            Ваше имя
            <input
              type="text"
              placeholder="Александр"
              className={errors.name ? 'input-error' : ''}
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
            />
            {errors.name && <span className="field-error-text">{errors.name}</span>}
          </label>

          <label className="checkout-label">
            Телефон
            <input
              type="tel"
              placeholder="+375 (29) 335-47-83"
              className={errors.phone ? 'input-error' : ''}
              value={customerPhone}
              onChange={(e) => {
                setCustomerPhone(e.target.value);
                if (errors.phone) setErrors({ ...errors, phone: '' });
              }}
            />
            {errors.phone && <span className="field-error-text">{errors.phone}</span>}
          </label>

          <label className="checkout-label">
            Электронная почта
            <input
              type="email"
              placeholder="alex@mail.by"
              className={errors.email ? 'input-error' : ''}
              value={customerEmail}
              onChange={(e) => {
                setCustomerEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
            />
            {errors.email && <span className="field-error-text">{errors.email}</span>}
          </label>

          <button type="submit" className="checkout-submit-btn">
            Подтвердить заказ
          </button>
        </form>
      </div>
    </div>
  );
}

export default Cart;
