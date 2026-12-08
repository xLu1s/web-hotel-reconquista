import { describe, expect, it } from "vitest";
import { bookingHref, BOOKING_URL } from "../src/lib/booking";
import { withBase } from "../src/lib/paths";
import { hotelJsonLd } from "../src/lib/schema";
import { rooms, getRoom, roomPriceLabel } from "../src/i18n/es/rooms";
import { reviews } from "../src/i18n/es/reviews";
import { faq } from "../src/i18n/es/faq";
import { hotel } from "../src/i18n/es/hotel";
import { dictionaries, getDictionary } from "../src/i18n";

const QUOTES = [
  "Bien La ubicación, hotel correcto y limpio. Personal amable. Tiene una cafetería y restaurante, con buenos precios.",
  "Fabuloso Habitación muy grande",
  "Excelente ubicación Excelente ubicación, al lado del centro y de la zona comercial de Alcoy. Todo limpio, tanto la habitación como las zonas comunes. Desayuno correcto (buffet). Fantástico el mural de forja de la fachada exterior!!",
  "Breve pero cómoda y tranquila Nos complacieron al darnos una habitación con cama de matrimonio como le pedimos. Es de agradecer el detalle de las bebidas de la nevera, el wifi funciona muy bien y las vistas desde el balcón espectaculares con el Puente de San Jorge en primer plano.",
  "Agradable Gustó · Reservamos una habitación doble superior, y pedimos un cambio a una normal, y sin solicitarlo nos descontarán la diferencia. Un detallazo",
  "Buena La buena conservación de las habitaciones y las increíbles vistas,!!!!",
  "Excepcional La ubicación y la relación calidad/precio",
  "Un hotel equilibrado muy bien situado en Alcoy La ubicación y la atención del personal. El desayuno buffet aunque yo no lo utilizo tiene un precio bastante razonable.",
  "Fue muy corta , pero muy agradable La limpieza, la ubicación y el personal muy agradable",
  "Buena estancia y amplitud de horarios de cena. El personal y la amplitud de horario de cena. Llegue muy tarde y aun pude pedir un menú sencillo pero bastante completo, servido en mi habitación en muy poco tiempo.",
];

describe("reservas", () => {
  it("apunta al motor del hotel sin simular fechas que HBook no lee", () => {
    expect(bookingHref()).toBe(BOOKING_URL);
    expect(bookingHref()).toBe("https://hotelreconquista.es/reservas/");
    expect(bookingHref().includes("check")).toBe(false);
  });
});

describe("rutas", () => {
  it("respeta el base path de GitHub Pages", () => {
    const base = "/web-hotel-reconquista/";
    expect(withBase("/", base)).toBe("/web-hotel-reconquista/");
    expect(withBase("/habitaciones/", base)).toBe("/web-hotel-reconquista/habitaciones/");
    expect(withBase("/#faq", base)).toBe("/web-hotel-reconquista/#faq");
    expect(withBase("/logo.png", base)).toBe("/web-hotel-reconquista/logo.png");
    expect(withBase("/og.jpg", base)).toBe("/web-hotel-reconquista/og.jpg");
  });
});

describe("habitaciones", () => {
  it("publica los seis tipos reales y un precio sin inventar", () => {
    expect(rooms.map((room) => room.number)).toEqual(["01", "02", "03", "04", "05", "06"]);
    expect(rooms.map((room) => room.guests)).toEqual([1, 2, 2, 3, 4, null]);
    expect(getRoom("suite-junior")?.capacityLabel).toContain("Capacidad por confirmar");
    expect(roomPriceLabel).toBe("«[Precio por confirmar]»");
    expect(new Set(rooms.map((room) => room.slug)).size).toBe(6);
  });
});

describe("reseñas", () => {
  it("conserva el texto publicado en la web del hotel", () => {
    expect(reviews.map((review) => review.quote)).toEqual(QUOTES);
    expect(reviews.map((review) => review.name)).toEqual([
      "Fernando",
      "Francisco",
      "Pedro",
      "Lorenzo",
      "Juan",
      "Montserrat",
      "L-Yes",
      "Francisco",
      "Elena",
      "Miguel",
    ]);
  });
});

describe("faq", () => {
  it("responde con los datos publicados", () => {
    expect(faq.length).toBeGreaterThanOrEqual(9);
    expect(faq.find((item) => item.id === "cuantas")?.answer).toContain("96 habitaciones");
    expect(faq.find((item) => item.id === "horario")?.answer).toContain("16:00");
    expect(faq.find((item) => item.id === "horario")?.answer).toContain("12:00");
    expect(faq.find((item) => item.id === "mascotas")?.answer.toLowerCase()).toContain("no se admiten");
  });
});

describe("día", () => {
  it("solo pone hora donde el hotel la ha publicado", () => {
    const timed = hotel.day.moments.filter((moment) => moment.time);
    expect(timed.map((moment) => moment.time)).toEqual(["16:00", "12:00"]);
  });
});

describe("schema", () => {
  it("describe el hotel con datos reales y sin tarifa ni estrellas", () => {
    const data = hotelJsonLd();
    expect(data["@type"]).toBe("Hotel");
    expect(data.name).toBe("Hotel Reconquista");
    expect(data.telephone).toBe("+34965330900");
    expect(data.address.streetAddress).toBe("Avenida del Pont de Sant Jordi, 1");
    expect(data.numberOfRooms).toBe(96);
    expect(data.petsAllowed).toBe(false);
    expect(data.checkinTime).toBe("16:00");
    expect("priceRange" in data).toBe(false);
    expect("starRating" in data).toBe(false);
    expect("aggregateRating" in data).toBe(false);
  });
});

describe("secciones", () => {
  it("da a cada parte del hotel su propia página, sin teléfono en la portada", () => {
    expect(hotel.chapters.map((chapter) => chapter.href)).toEqual([
      "/el-hotel/",
      "/habitaciones/",
      "/restaurante/",
      "/el-mural/",
      "/bienestar/",
      "/eventos/",
      "/alcoy/",
      "/contacto/",
    ]);
    expect(hotel.nav.map((item) => item.href)).toEqual(hotel.chapters.map((chapter) => chapter.href));
    for (const chapter of hotel.chapters) {
      expect(chapter.text.includes("+34")).toBe(false);
      expect(chapter.text.includes("@")).toBe(false);
    }
  });
});

describe("i18n", () => {
  it("deja el español como única lengua y el diccionario listo para otra", () => {
    expect(getDictionary("es").locale).toBe("es");
    expect(Object.keys(dictionaries)).toEqual(["es"]);
    expect(getDictionary("es").hotel.meta.title).toContain("1968");
  });
});
