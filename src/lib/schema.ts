import { hotel } from "../i18n/es/hotel";

const pageUrl = "https://xlu1s.github.io/web-hotel-reconquista/";

export function hotelJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": "https://hotelreconquista.es/#hotel",
    name: "Hotel Reconquista",
    description: hotel.meta.description,
    url: "https://hotelreconquista.es/",
    image: `${pageUrl}og.jpg`,
    telephone: "+34965330900",
    email: "reconquista@hotelreconquista.es",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenida del Pont de Sant Jordi, 1",
      addressLocality: "Alcoy",
      addressRegion: "Alicante",
      addressCountry: "ES",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 38.7012839,
      longitude: -0.4787417,
    },
    checkinTime: "16:00",
    checkoutTime: "12:00",
    numberOfRooms: 96,
    petsAllowed: false,
    paymentAccepted: "Efectivo, tarjeta",
    amenityFeature: [
      "Wifi",
      "Consigna de equipaje",
      "Gimnasio",
      "Jacuzzi",
      "Sauna",
      "Restaurante",
      "Cafetería",
      "Discoteca",
      "Salas de reuniones",
      "Acceso adaptado",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    mainEntityOfPage: pageUrl,
  };
}
