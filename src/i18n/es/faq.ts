export type FaqItem = { id: string; question: string; answer: string };

export const faq: FaqItem[] = [
  {
    id: "precio",
    question: "¿Cuánto cuesta alojarse?",
    answer:
      "Apenas hay fechas de temporada alta, así que la mayoría de días la tarifa busca una relación equilibrada. Hay precios especiales para estancias largas y grupos, que se gestionan personalmente. «[Precio por confirmar]»",
  },
  {
    id: "cuantas",
    question: "¿Cuántas habitaciones tiene?",
    answer:
      "En total hay 96 habitaciones y 2 junior suites. La disponibilidad se consulta al elegir las fechas en la reserva.",
  },
  {
    id: "tipos",
    question: "¿Qué tipo de habitación puedo reservar?",
    answer:
      "Doble de uso individual (1 persona), doble twin con camas individuales (2), doble estándar con una cama doble (2), doble con una supletoria (3), doble con dos supletorias (4) y junior suite. Se pueden añadir cunas, con suplemento. Hasta los 10 años se considera niño. Varias habitaciones se reservan de una en una.",
  },
  {
    id: "horario",
    question: "¿Cuál es el horario de entrada y salida?",
    answer:
      "El check-in es a partir de las 16:00 y el check-out hasta las 12:00. Cambiar esas horas tiene un coste adicional y depende de la disponibilidad. También se puede entrar con desayuno, comida, cena o la cena del sábado. La consigna del equipaje es gratuita.",
  },
  {
    id: "parking",
    question: "¿Puedo aparcar en el hotel?",
    answer:
      "Sí, según disponibilidad. El parking del alojamiento no se reserva y las plazas tienen un coste adicional. Hay además un parking público a 50 metros. «[Precio por confirmar]»",
  },
  {
    id: "servicios",
    question: "¿Qué se puede hacer en el hotel?",
    answer:
      "Gimnasio, jacuzzi, sauna, restaurante, cafetería, zona de vending, discoteca, salas de reuniones y el paseo por Alcoy, incluido el senderismo de los alrededores. Algunos servicios pueden tener cargo.",
  },
  {
    id: "desayuno",
    question: "¿Qué desayuno se sirve?",
    answer:
      "Buffet en la cafetería, con prensa diaria y terraza. No está incluido de serie, aunque en algunas fechas sí puede estarlo. El horario del buffet se consulta en el hotel.",
  },
  {
    id: "restaurante",
    question: "¿Hay restaurante dentro del hotel?",
    answer:
      "Sí. El restaurante Sant Jordi, junto a la cafetería, tiene vistas al Pont de Sant Jordi. La cocina es mediterránea, con platos de Alcoy. Hay menú y menú exprés (horario por confirmar en el hotel) y cena fría bajo petición, con coste adicional.",
  },
  {
    id: "pago",
    question: "¿Cómo pago la reserva online?",
    answer:
      "Se reserva online y se paga a la llegada, en tarjeta o efectivo. Si se pide tarjeta durante la reserva, normalmente solo garantiza la estancia y no se hace el cargo en ese momento, salvo que la tarifa diga lo contrario.",
  },
  {
    id: "mascotas",
    question: "¿Se admiten mascotas?",
    answer: "No se admiten, aunque en el hotel les gustan los animales.",
  },
  {
    id: "acceso",
    question: "¿El hotel es accesible?",
    answer: "Está adaptado para personas con movilidad reducida. Hay silla de ducha bajo petición y silla y tabla ortopédica para ducha y baño.",
  },
];
