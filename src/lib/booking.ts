/**
 * Motor de reservas del hotel: HBook 2.2.1 en /reservas/.
 * La búsqueda se hace por AJAX (admin-ajax.php) y el formulario
 * no lee fechas ni huéspedes en la query. Por eso el enlace no
 * añade parámetros: la página oficial los ignoraría.
 */
export const BOOKING_URL = "https://hotelreconquista.es/reservas/";

export function bookingHref(): string {
  return BOOKING_URL;
}
