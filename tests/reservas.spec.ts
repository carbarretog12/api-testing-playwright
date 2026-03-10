import { test, expect } from '@playwright/test';
import { BookingClient } from '../api/BookingClient';
import reservasData from '../data/reservas.json';

test.describe('API de Reservas - Inyección Masiva (Data-Driven)', () => {

  // 2. indexar datos de prueba
  for (const datos of reservasData) {
    
    test(`E2E para la reserva de: ${datos.firstname} ${datos.lastname}`, async ({ request }) => {
      
      const api = new BookingClient(request);

      // Creación
      const respuestaCreacion = await api.crearReserva(datos);
      expect(respuestaCreacion.status()).toBe(200);

      const cuerpoRespuesta = await respuestaCreacion.json();
      const idGenerado = cuerpoRespuesta.bookingid;

      // Validación
      expect(cuerpoRespuesta.booking.firstname).toBe(datos.firstname);
      expect(cuerpoRespuesta.booking.totalprice).toBe(datos.totalprice);
      console.log(`✅ Reserva ${idGenerado} creada para ${datos.firstname}.`);

      // Limpieza
      const respuestaDestruccion = await api.eliminarReserva(idGenerado);
      expect(respuestaDestruccion.status()).toBe(201);
      console.log(`🧹 Reserva ${idGenerado} destruida. Base de datos limpia.`);
    });
    
  }

});