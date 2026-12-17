import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../store/selectors';
import { SearchIcon, CartIcon, ShopBagIcon } from './Icons';
import './Header.css';

function Header({ onOpenCatalog }) {
  const cartCount = useSelector(selectCartCount);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const linkClass = ({ isActive }) => (isActive ? 'active' : '');

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/catalog?q=${encodeURIComponent(query)}` : '/catalog');
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <button
            type="button"
            className="burger-catalog-btn"
            onClick={onOpenCatalog}
            aria-label="Открыть каталог категорий"
          >
            <span className="burger-lines">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span className="burger-text">Каталог</span>
          </button>

          <Link to="/" className="logo">
            <span className="logo-badge">
              <ShopBagIcon size={19} />
            </span>
            <span>Lightning</span>
          </Link>
        </div>

        <nav className="nav">
          <NavLink to="/" end className={linkClass}>Главная</NavLink>
          <NavLink to="/catalog" className={linkClass}>Все товары</NavLink>
          <NavLink to="/about" className={linkClass}>О нас</NavLink>
          <NavLink to="/contacts" className={linkClass}>Контакты</NavLink>
        </nav>

        <div className="header-right">
          <form className="header-search" onSubmit={handleSearch}>
            <button type="submit" className="search-icon-btn" aria-label="Найти">
              <SearchIcon size={17} />
            </button>
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>

          <NavLink to="/cart" className="cart-btn" aria-label="Корзина">
            <CartIcon size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default Header;
