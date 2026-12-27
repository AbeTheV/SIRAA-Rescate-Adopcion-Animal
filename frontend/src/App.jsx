
import { useState } from 'react';
import './App.css';

import Dashboard from './components/Dashboard';
import FormularioRescate from './components/FormularioRescate';
import ListaRescates from './components/ListaRescates';

function App() {
  const [pagina, setPagina] = useState('dashboard');

  return (
    <>
      <header className="site-header">
        <div className="container">
          <h1>SIRAA</h1>
          <p>Sistema Integral de Rescate y Adopción Animal</p>
          <p>Plataforma de registro y seguimiento de rescates</p>
        </div>
      </header>

      <nav className="main-nav" aria-label="Navegación principal">
        <div className="container nav-links">
          <button onClick={() => setPagina('dashboard')}>
            Inicio
          </button>

          <button onClick={() => setPagina('formulario')}>
            Reportar rescate
          </button>

          <button onClick={() => setPagina('lista')}>
            Consultar rescates
          </button>
        </div>
      </nav>

      <main className="container">
        {pagina === 'dashboard' && <Dashboard />}
        {pagina === 'formulario' && <FormularioRescate />}
        {pagina === 'lista' && <ListaRescates />}
      </main>

      <footer className="site-footer">
        <p>SIRAA | Proyecto Full Stack - UTM 2026</p>
      </footer>
    </>
  );
}

export default App;
