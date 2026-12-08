import type { ImageMetadata } from "astro";
import hero from "../assets/photos/hero.jpg";
import fachada from "../assets/photos/fachada.jpg";
import puente from "../assets/photos/puente.jpg";
import ciudad from "../assets/photos/ciudad.jpg";
import lobby from "../assets/photos/lobby.jpg";
import sabores from "../assets/photos/sabores.jpg";
import terraza from "../assets/photos/terraza.jpg";
import buffet from "../assets/photos/buffet.jpg";
import vending from "../assets/photos/vending.jpg";
import roomDui from "../assets/photos/room-dui.jpg";
import roomTwin from "../assets/photos/room-twin.jpg";
import roomStandard from "../assets/photos/room-standard.jpg";
import roomExtra1 from "../assets/photos/room-extra1.jpg";
import roomExtra2 from "../assets/photos/room-extra2.jpg";
import roomSuite from "../assets/photos/room-suite.jpg";
import suiteSalon from "../assets/photos/suite-salon.jpg";
import disco from "../assets/photos/disco.jpg";
import gimnasio from "../assets/photos/gimnasio.jpg";
import business from "../assets/photos/business.jpg";
import despacho from "../assets/photos/despacho.jpg";
import puenteObra from "../assets/photos/puente-obra.jpg";
import cafe from "../assets/photos/cafe.jpg";

export const photos = {
  hero,
  fachada,
  puente,
  ciudad,
  lobby,
  sabores,
  terraza,
  buffet,
  vending,
  "room-dui": roomDui,
  "room-twin": roomTwin,
  "room-standard": roomStandard,
  "room-extra1": roomExtra1,
  "room-extra2": roomExtra2,
  "room-suite": roomSuite,
  "suite-salon": suiteSalon,
  disco,
  gimnasio,
  business,
  despacho,
  "puente-obra": puenteObra,
  cafe,
} as const satisfies Record<string, ImageMetadata>;

export const alts: Record<keyof typeof photos, string> = {
  hero: "Fachada del Hotel Reconquista en Alcoy, con el mural de hierro sobre la entrada",
  fachada: "Relieve de hierro del mural de la Reconquista en la fachada del hotel",
  puente: "Pont de Sant Jordi y el Hotel Reconquista, con la sierra al fondo",
  ciudad: "Alcoy y el Hotel Reconquista entre la ciudad y la montaña",
  lobby: "Vestíbulo del hotel, con butacas rojas y suelo de terrazo",
  sabores: "Bajocas rellenas, plato de la cocina del hotel",
  terraza: "Mesa de la terraza del hotel con el Pont de Sant Jordi al fondo",
  buffet: "Desayuno buffet con fruta, pan y leche",
  vending: "Zona de vending y prensa del hotel",
  "room-dui": "Habitación de uso individual con cama y balcón hacia el puente",
  "room-twin": "Habitación con dos camas individuales, escritorio y butaca",
  "room-standard": "Cama doble con cabecero de madera en una habitación del hotel",
  "room-extra1": "Habitación con tres camas individuales",
  "room-extra2": "Habitación con cuatro camas individuales",
  "room-suite": "Dormitorio de la junior suite, con cama doble, escritorio y hervidor",
  "suite-salon": "Salón independiente de la junior suite, con comedor y el dormitorio al fondo",
  disco: "Discoteca del hotel, con barra y pista",
  gimnasio: "Zona fitness del hotel, con bicicletas y cinta",
  business: "Sala de reuniones con proyector y rotafolios",
  despacho: "Despacho del hotel, con mesa de reuniones y teléfono",
  "puente-obra": "El Pont de Sant Jordi durante su construcción, con los arcos ya levantados",
  cafe: "Café en la cafetería del hotel",
};
