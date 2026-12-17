import { Routes, Route } from 'react-router-dom';
import { useCatalogDrawer } from './hooks/useCatalogDrawer';
import Header from './components/Header';
import CategoryDrawer from './components/CategoryDrawer';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
import About from './pages/About';
import Contacts from './pages/Contacts';
import './App.css';

function App() {
  const { isOpen, openDrawer, closeDrawer, drawerRef } = useCatalogDrawer();

  return (
    <div className="app-container">
      <Header onOpenCatalog={openDrawer} />
      <CategoryDrawer
        isOpen={isOpen}
        onClose={closeDrawer}
        drawerRef={drawerRef}
      />
      <main>
        <Routes>
          <Route path="/" element={<Home onOpenCatalog={openDrawer} />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
