import { CAPACITY_UNKNOWN, PRICE } from "./hotel";

export type Room = {
  slug: string;
  number: string;
  name: string;
  capacityLabel: string;
  guests: number | null;
  beds: string;
  image: string;
  gallery: string[];
  summary: string;
  description: string;
  balcony: boolean;
  extras: string[];
};

export const rooms: Room[] = [
  {
    slug: "doble-uso-individual",
    number: "01",
    name: "Doble uso individual",
    capacityLabel: "1 persona",
    guests: 1,
    beds: "1 cama individual",
    image: "room-dui",
    gallery: ["room-dui"],
    summary: "Habitación amplia y renovada, para una persona.",
    description:
      "Amplia y renovada, con una cama individual, aire acondicionado y calefacción, minibar gratuito, caja fuerte y baño privado con secador y artículos de aseo. Algunas pueden tener balcón.",
    balcony: true,
    extras: [],
  },
  {
    slug: "doble-twin",
    number: "02",
    name: "Doble twin",
    capacityLabel: "2 personas",
    guests: 2,
    beds: "Camas individuales",
    image: "room-twin",
    gallery: ["room-twin"],
    summary: "Habitación doble con camas individuales.",
    description:
      "El hotel la ofrece como doble twin: dos personas en camas individuales. Comparte los servicios del resto de habitaciones. La distribución exacta de camas se confirma al reservar.",
    balcony: false,
    extras: [],
  },
  {
    slug: "doble-standard",
    number: "03",
    name: "Doble estándar",
    capacityLabel: "2 personas",
    guests: 2,
    beds: "1 cama doble",
    image: "room-standard",
    gallery: ["room-standard"],
    summary: "Habitación amplia y moderna, con una cama doble.",
    description:
      "Amplia y moderna, de una cama doble (conviene consultar disponibilidad), con aire acondicionado y calefacción, minibar gratuito, caja fuerte y baño privado con secador y artículos de aseo. Algunas pueden tener balcón.",
    balcony: true,
    extras: [],
  },
  {
    slug: "doble-una-supletoria",
    number: "04",
    name: "Doble con una supletoria",
    capacityLabel: "3 personas",
    guests: 3,
    beds: "3 camas individuales",
    image: "room-extra1",
    gallery: ["room-extra1"],
    summary: "Habitación amplia para tres, con cama supletoria.",
    description:
      "Amplia y moderna, con tres camas individuales, aire acondicionado y calefacción, minibar gratuito, caja fuerte y baño privado con secador y artículos de aseo. Algunas pueden tener balcón.",
    balcony: true,
    extras: [],
  },
  {
    slug: "doble-dos-supletorias",
    number: "05",
    name: "Doble con dos supletorias",
    capacityLabel: "4 personas",
    guests: 4,
    beds: "4 camas individuales",
    image: "room-extra2",
    gallery: ["room-extra2"],
    summary: "Habitación amplia para cuatro.",
    description:
      "Amplia y moderna, con cuatro camas individuales, aire acondicionado y calefacción, minibar gratuito, caja fuerte y baño privado con secador y artículos de aseo. Algunas pueden tener balcón.",
    balcony: true,
    extras: [],
  },
  {
    slug: "suite-junior",
    number: "06",
    name: "Junior suite",
    capacityLabel: CAPACITY_UNKNOWN,
    guests: null,
    beds: "Salón independiente y dormitorio",
    image: "suite-salon",
    gallery: ["suite-salon", "room-suite"],
    summary: "Habitación amplia, con saloncito independiente.",
    description:
      "Amplia y elegante, con saloncito independiente de sofás, sillas y mesa de comedor. Tiene aire acondicionado, televisión de pantalla plana de 40 pulgadas, hervidor, minibar y té gratuitos. El baño incluye secador, albornoz y zapatillas.",
    balcony: false,
    extras: ["Televisión de 40 pulgadas", "Hervidor", "Té gratuito", "Albornoz y zapatillas"],
  },
];

export function getRoom(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug);
}

export const roomPriceLabel = PRICE;
