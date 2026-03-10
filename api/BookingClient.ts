import { APIRequestContext } from '@playwright/test';

export class BookingClient {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // Leer
  async obtenerReservas() {
    return await this.request.get('/booking');
  }

    // Crear
    async crearReserva(payload: object) {
    return await this.request.post('/booking', {
      data: payload
    });
  }

  // Limpiar
    async eliminarReserva(id: number) {
    return await this.request.delete(`/booking/${id}`, {
      headers: {
        'Authorization': process.env.ADMIN_TOKEN as string
      }
    });
  }
}