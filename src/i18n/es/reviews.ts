/** Textos literales de la portada de hotelreconquista.es. */
export type Review = {
  id: string;
  quote: string;
  name: string;
  room: string;
};

export const reviews: Review[] = [
  {
    id: "fernando",
    quote:
      "Bien La ubicación, hotel correcto y limpio. Personal amable. Tiene una cafetería y restaurante, con buenos precios.",
    name: "Fernando",
    room: "Habitación Doble - 2 camas",
  },
  {
    id: "francisco-suite",
    quote: "Fabuloso Habitación muy grande",
    name: "Francisco",
    room: "Suite Junior",
  },
  {
    id: "pedro",
    quote:
      "Excelente ubicación Excelente ubicación, al lado del centro y de la zona comercial de Alcoy. Todo limpio, tanto la habitación como las zonas comunes. Desayuno correcto (buffet). Fantástico el mural de forja de la fachada exterior!!",
    name: "Pedro",
    room: "Habitación Doble - 1 o 2 camas",
  },
  {
    id: "lorenzo",
    quote:
      "Breve pero cómoda y tranquila Nos complacieron al darnos una habitación con cama de matrimonio como le pedimos. Es de agradecer el detalle de las bebidas de la nevera, el wifi funciona muy bien y las vistas desde el balcón espectaculares con el Puente de San Jorge en primer plano.",
    name: "Lorenzo",
    room: "Habitación Doble - 1 o 2 camas",
  },
  {
    id: "juan",
    quote:
      "Agradable Gustó · Reservamos una habitación doble superior, y pedimos un cambio a una normal, y sin solicitarlo nos descontarán la diferencia. Un detallazo",
    name: "Juan",
    room: "Habitación Doble Superior - 2 camas",
  },
  {
    id: "montserrat",
    quote: "Buena La buena conservación de las habitaciones y las increíbles vistas,!!!!",
    name: "Montserrat",
    room: "Habitación Doble Pequeña - 2 camas",
  },
  {
    id: "l-yes",
    quote: "Excepcional La ubicación y la relación calidad/precio",
    name: "L-Yes",
    room: "Habitación Doble Superior",
  },
  {
    id: "francisco-doble",
    quote:
      "Un hotel equilibrado muy bien situado en Alcoy La ubicación y la atención del personal. El desayuno buffet aunque yo no lo utilizo tiene un precio bastante razonable.",
    name: "Francisco",
    room: "Habitación doble - 1 o 2 camas",
  },
  {
    id: "elena",
    quote:
      "Fue muy corta , pero muy agradable La limpieza, la ubicación y el personal muy agradable",
    name: "Elena",
    room: "Habitación doble - 1 o 2 camas",
  },
  {
    id: "miguel",
    quote:
      "Buena estancia y amplitud de horarios de cena. El personal y la amplitud de horario de cena. Llegue muy tarde y aun pude pedir un menú sencillo pero bastante completo, servido en mi habitación en muy poco tiempo.",
    name: "Miguel",
    room: "Habitación Doble Pequeña - 2 camas",
  },
];
