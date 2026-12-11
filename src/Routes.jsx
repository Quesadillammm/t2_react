import { HashRouter, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Init } from './features/layout/pages/Init';
import { Articles } from './features/layout/pages/Articles';
import { NotFound } from './features/layout/pages/NotFound';
import { Products } from './features/products/pages/Products';
import { PropsDemo } from './features/props/pages/PropsDemo';
import { Contact } from './features/forms/pages/Contact';
import { Login } from './features/auth/pages/Login';
import { Register } from './features/auth/pages/Register';
import { ForgotPassword } from './features/auth/pages/ForgotPassword';

export function AppRoutes() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="d-flex flex-column min-vh-100">
        <a className="visually-hidden-focusable skip-link p-2 bg-white rounded" href="#contenido">
          Saltar al contenido principal
        </a>
        <Header />
        <main id="contenido" className="flex-grow-1" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Init />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/products" element={<Products />} />
            <Route path="/props" element={<PropsDemo />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            <Route path="/recuperar" element={<ForgotPassword />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
