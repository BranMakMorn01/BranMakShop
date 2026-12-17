import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAllProducts } from '../store/selectors';
import { categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Catalog.css';

function Catalog() {
  const products = useSelector(selectAllProducts);
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('default');

  const activeCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('q') || '';

  const handleCategoryChange = (catId) => {
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') {
      next.delete('category');
    } else {
      next.set('category', catId);
    }
    setSearchParams(next);
  };

  const handleResetFilters = () => {
    setSearchParams({});
    setSortBy('default');
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  const currentCategoryObj = categories.find((c) => c.id === activeCategory);

  return (
    <div className="catalog-page">
      <div className="catalog-top">
        <div>
          <h1>{currentCategoryObj ? currentCategoryObj.name : 'Каталог товаров'}</h1>
          <p className="catalog-count">Найдено товаров: {filteredProducts.length}</p>
        </div>

        <div className="catalog-controls">
          <select
            className="catalog-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
          </select>
        </div>
      </div>

      {/* Быстрые чипсы категорий */}
      <div className="category-pills">
        <button
          type="button"
          className={`pill-btn ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('all')}
        >
          Все товары
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => handleCategoryChange(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {searchQuery && (
        <div className="search-info-bar">
          <span>Поиск по запросу: «{searchQuery}»</span>
          <button type="button" onClick={handleResetFilters}>
            Сбросить фильтры ✕
          </button>
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="catalog-empty">
          <h3>По вашему запросу ничего не найдено</h3>
          <button type="button" className="pill-btn active" onClick={handleResetFilters}>
            Показать все товары
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Catalog;
