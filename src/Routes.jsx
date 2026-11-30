import { HashRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Init } from './features/layout/pages/Init';
import { Articles } from './features/layout/pages/Articles';
import { Products } from './features/products/pages/Products';

export function AppRoutes() {
  return (
    <HashRouter>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Init />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}