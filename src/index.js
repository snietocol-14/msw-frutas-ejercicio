import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

async function enableMocking() {
  // Solo en desarrollo
  if (process.env.NODE_ENV !== 'development') {
    return;
  }
  const { worker } = await import('./mocks/browser');

  // Mensaje para estudiantes
  console.log('�� EJERCICIO MSW - API DE FRUTAS');
  console.log('�� Mock Service Worker activado');
  console.log('�� Endpoints disponibles:');
  console.log('   GET    /api/frutas     - Obtener todas las frutas');
  console.log('   POST   /api/frutas     - Agregar nueva fruta');
  console.log('   DELETE /api/frutas/:id - Eliminar fruta');
  console.log('   GET    /api/saludo     - Probar la API');
  console.log('');
  console.log('�� Todas las peticiones son simuladas localmente');

  return worker.start();
}
enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});