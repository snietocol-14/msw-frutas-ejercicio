import React, { useState, useEffect } from 'react';
import './App.css';
function App() {
    const [frutas, setFrutas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [nuevaFruta, setNuevaFruta] = useState({
        nombre: '', color: '',
        precio: ''
    });
    const [mensaje, setMensaje] = useState('');
    // Cargar frutas al iniciar
    useEffect(() => {
        cargarFrutas();
    }, []);
    const cargarFrutas = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/frutas');

            if (!response.ok) {
                throw new Error('Error al cargar frutas');
            }

            const data = await response.json();
            setFrutas(data);
            setMensaje(`✅ Cargadas ${data.length} frutas`);

        } catch (error) {
            setMensaje('❌ Error: ' + error.message);
        } finally {
            setLoading(false);
        }
    };
    const agregarFruta = async (e) => {
        e.preventDefault();


        if (!nuevaFruta.nombre || !nuevaFruta.color) {
            setMensaje('⚠️ Por favor, completa nombre y color');
            return;
        }
        try {
            const response = await fetch('/api/frutas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nombre: nuevaFruta.nombre,
                    color: nuevaFruta.color,
                    precio: parseFloat(nuevaFruta.precio) || 1.00
                })
            });
            if (response.ok) {
                const fruta = await response.json();
                setMensaje(`✅ ¡${fruta.nombre} agregada!`);
                setNuevaFruta({ nombre: '', color: '', precio: '' });
                cargarFrutas(); // Recargar la lista
            } else {
                const errorData = await response.json();
                setMensaje('❌ ' + errorData.error);
            }
        } catch (error) {
            setMensaje('❌ Error de conexión');
        }
    };
    const eliminarFruta = async (id) => {
        try {
            const response = await fetch(`/api/frutas/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                const result = await response.json();
                setMensaje(`��️ ${result.fruta.nombre} eliminada`);
                cargarFrutas(); // Recargar la lista
            } else {
                const errorData = await response.json();
                setMensaje('❌ ' + errorData.error);
            }
        } catch (error) {
            setMensaje('❌ Error al eliminar');
        }
    };

    const probarApi = async () => {
        try {
            const response = await fetch('/api/saludo');
            const data = await response.json();
            setMensaje(`�� ${data.mensaje} (${data.fecha})`);
        } catch (error) {
            setMensaje('❌ No se pudo conectar a la API');
        }
    };
    return (
        <div className="app">
            <header className="header">
                <h1>�� API de Frutas con MSW</h1>
                <p>Ejercicio sencillo de Mock Service Worker</p>
            </header>
            <main className="main">
                {/* Panel de control */}
                <div className="control-panel">
                    <button onClick={probarApi} className="btn-test">
                        �� Probar API
                    </button>
                    <button onClick={cargarFrutas} className="btn-reload">
                        �� Recargar
                    </button>
                </div>
                {/* Mensajes */}
                {mensaje && (
                    <div className={`mensaje ${mensaje.includes('✅') ? 'exito' :
                        mensaje.includes('❌') ? 'error' : 'info'}`}>
                        {mensaje}
                    </div>
                )}
                {/* Formulario para agregar frutas */}
                <form onSubmit={agregarFruta} className="form">
                    <h3>➕ Agregar Nueva Fruta</h3>
                    <div className="form-group">
                        <input
                            type="text"
                            placeholder="Nombre de la fruta"
                            value={nuevaFruta.nombre}
                            onChange={(e) => setNuevaFruta({
                                ...nuevaFruta, nombre:
                                    e.target.value
                            })}
                            className="input"
                        />
                        <input
                            type="text"
                            placeholder="Color"
                            value={nuevaFruta.color}

                            onChange={(e) => setNuevaFruta({
                                ...nuevaFruta, color:
                                    e.target.value
                            })}
                            className="input"
                        />
                        <input
                            type="number"
                            placeholder="Precio"
                            step="0.10"
                            value={nuevaFruta.precio}
                            onChange={(e) => setNuevaFruta({
                                ...nuevaFruta, precio:
                                    e.target.value
                            })}
                            className="input"
                        />
                        <button type="submit" className="btn-add">
                            ➕ Agregar
                        </button>
                    </div>
                </form>
                {/* Lista de frutas */}
                <div className="frutas-container">
                    <h2>�� Frutas Disponibles ({frutas.length})</h2>

                    {loading ? (
                        <div className="loading">
                            <p>⏳ Cargando frutas...</p>
                        </div>
                    ) : frutas.length === 0 ? (
                        <div className="empty">
                            <p>�� No hay frutas disponibles</p>
                            <p>¡Agrega la primera fruta!</p>
                        </div>
                    ) : (
                        <div className="frutas-grid">
                            {frutas.map((fruta) => (
                                <div key={fruta.id} className="fruta-card">
                                    <div className="fruta-info">
                                        <h3>{fruta.nombre}</h3>
                                        <p>Color: {fruta.color}</p>
                                        <p>Precio: ${fruta.precio.toFixed(2)}</p>
                                    </div>
                                    <button
                                        onClick={() => eliminarFruta(fruta.id)}
                                        className="btn-delete"
                                        title="Eliminar fruta"
                                    >
                                        ��️
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                </div>
            </main>
            <footer className="footer">
                <p>�� <strong>Ejercicio de aprendizaje MSW</strong> - API
                    completamente simulada</p>
                <p>�� Abre la consola del navegador para ver las peticiones</p>
            </footer>
        </div>
    );
}
export default App;
