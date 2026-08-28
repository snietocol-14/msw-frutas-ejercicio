import { http, HttpResponse } from 'msw';
// Datos de frutas iniciales
const frutas = [
    { id: 1, nombre: 'Manzana �', color: 'Rojo', precio: 1.50 },
    { id: 2, nombre: 'Plátano ��', color: 'Amarillo', precio: 0.75 },
    { id: 3, nombre: 'Naranja ��', color: 'Naranja', precio: 1.20 },
    { id: 4, nombre: 'Uva ��', color: 'Morado', precio: 2.00 },
    { id: 5, nombre: 'Fresa ��', color: 'Rojo', precio: 1.80 }
];

let nextId = 6;

export const handlers = [
    // GET /api/frutas - Obtener todas las frutas
    http.get('/api/frutas', () => {
        console.log('�� GET /api/frutas - Enviando', frutas.length, 'frutas');
        return HttpResponse.json(frutas);
    }),
    // POST /api/frutas - Agregar nueva fruta
    http.post('/api/frutas', async ({ request }) => {
        try {
            const nuevaFruta = await request.json();

            // Validación simple
            if (!nuevaFruta.nombre || !nuevaFruta.color) {
                return HttpResponse.json(
                    { error: 'Nombre y color son requeridos' },

                    { status: 400 }
                );
            }
            const fruta = {
                id: nextId++,
                nombre: nuevaFruta.nombre,
                color: nuevaFruta.color,
                precio: nuevaFruta.precio || 1.00
            };
            frutas.push(fruta);

            console.log('✅ POST /api/frutas - Fruta agregada:', fruta);
            return HttpResponse.json(fruta, { status: 201 });

        } catch (error) {
            return HttpResponse.json(
                { error: 'Error al procesar la fruta' },
                { status: 500 }
            );
        }
    }),
    // DELETE /api/frutas/:id - Eliminar fruta
    http.delete('/api/frutas/:id', ({ params }) => {
        const id = Number(params.id);
        const index = frutas.findIndex(fruta => fruta.id === id);

        if (index === -1) {
            return HttpResponse.json(
                { error: 'Fruta no encontrada' },
                { status: 404 }
            );
        }
        const frutaEliminada = frutas.splice(index, 1)[0];
        console.log('��️ DELETE /api/frutas/' + id + ' - Fruta eliminada');
        return HttpResponse.json({
            message: 'Fruta eliminada', fruta:
                frutaEliminada
        });
    }),
    // GET /api/saludo - Endpoint simple de prueba
    http.get('/api/saludo', () => {
        return HttpResponse.json({
            mensaje: '¡Hola! Esta es una API simulada con MSW ��',
            fecha: new Date().toLocaleTimeString()
        });
    })
];