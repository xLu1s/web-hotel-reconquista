/** Hechos publicados en hotelreconquista.es. Sin precios, horarios ni premios inventados. */
export const PRICE = "«[Precio por confirmar]»";
export const CAPACITY_UNKNOWN = "«[Capacidad por confirmar]»";

export const hotel = {
  meta: {
    title: "Hotel Reconquista · Alcoy · Desde 1968",
    description:
      "Hotel de ciudad en Alcoy, junto al Pont de Sant Jordi. 96 habitaciones y 2 junior suites desde 1968. Reserva online y pago a la llegada.",
  },
  hero: {
    kicker: "Hotel Reconquista · Alcoy · Desde 1968",
    title: ["Emblemático", "y céntrico"],
    lede: "Hospitalidad en el centro de Alcoy, entre el hierro de la fachada y el arco del puente.",
  },
  since: {
    kicker: "Desde 1968",
    title: "Un clásico de ciudad, abierto en 1968",
    body: "Desde su construcción en 1968, el Hotel Reconquista es referente como alojamiento de quienes vienen por negocios, por eventos deportivos o como invitados de una celebración. La amabilidad y el buen trato son nuestra carta de presentación. Siempre estamos pendientes de lo que necesite.",
    facts: [
      { value: "96", label: "Habitaciones" },
      { value: "2", label: "Junior suites" },
      { value: "16:00", label: "Check-in desde" },
      { value: "12:00", label: "Check-out hasta" },
    ],
    luggage:
      "Hay consigna para el equipaje, sin coste. El cambio de horario de entrada o salida se consulta según disponibilidad y puede llevar un suplemento.",
  },
  day: {
    kicker: "Un día en el Reconquista",
    title: "La estancia, sin reloj inventado",
    note: "Solo figuran las horas que el hotel publica. El resto de momentos no tienen horario anunciado.",
    moments: [
      {
        time: "16:00",
        title: "La llegada",
        text: "Check-in a partir de las 16:00. La consigna custodia el equipaje sin coste. También puede entrar con desayuno, comida, cena o la cena del sábado.",
      },
      {
        time: null,
        title: "La habitación",
        text: "Minibar gratuito de bienvenida, wifi en todo el hotel, caja fuerte y, si lo pide, una segunda llave.",
      },
      {
        time: null,
        title: "La cafetería",
        text: "Desayuno buffet, prensa diaria y terraza con sofás. El horario del buffet se consulta en el hotel.",
      },
      {
        time: null,
        title: "Alcoy a pie",
        text: "Centro histórico, ruta modernista e industrial, museos, teatros y la zona comercial del ensanche. El paseo breve es La volta als ponts.",
      },
      {
        time: null,
        title: "El descanso",
        text: "Gimnasio con aparatos y duchas, jacuzzi de hidromasaje y sauna.",
      },
      {
        time: null,
        title: "La mesa",
        text: "Restaurante Sant Jordi, menú del día y menú exprés en la habitación. La cena fría, bajo petición, lleva un suplemento.",
      },
      {
        time: null,
        title: "La noche",
        text: "La discoteca interna del hotel, para celebraciones.",
      },
      {
        time: "12:00",
        title: "La salida",
        text: "Check-out hasta las 12:00. La salida tardía depende de la disponibilidad y tiene un coste adicional.",
      },
    ],
  },
  roomsIntro: {
    kicker: "Habitaciones",
    title: "96 habitaciones y dos junior suites",
    body: "Doble de uso individual, twin, doble estándar, doble con una o dos supletorias, y junior suite. Si necesita varias habitaciones, cada reserva se hace por separado. Hasta los 10 años se considera niño. Las cunas, bajo petición, llevan un suplemento.",
    tariff:
      "También hay una tarifa de uso máximo de seis horas. Solo incluye la habitación, está sujeta a un número determinado de habitaciones y el horario de uso se indica en las observaciones.",
    book: "Reservar esta habitación",
    sharedTitle: "En todas las habitaciones",
    shared: [
      "Wifi gratuito",
      "Aire acondicionado y calefacción",
      "Minibar gratuito",
      "Caja fuerte (llave en recepción)",
      "Baño privado con secador y espejo de aumento",
      "Escritorio con luz directa",
      "Despertador bajo demanda",
      "Manta y almohada adicional",
      "Selección de habitación fumador o no fumador",
      "Artículos de costura y gorro de ducha",
      "Kit de limpieza de zapatos",
      "Consigna de equipajes y custodia de objetos de valor",
    ],
    onRequest: [
      "Adaptador de enchufe",
      "Tabla y plancha",
      "Segunda llave",
      "Set de afeitado",
      "Silla de ducha",
      "Silla y tabla ortopédica para ducha y baño",
    ],
    extrasTitle: "Con coste adicional",
    extras: [
      "Cuna, bajo petición",
      "Salida tardía, según disponibilidad",
      "Lavandería y planchado",
      "Parking, sin opción de reserva",
      "Check-in con desayuno, comida, cena o cena del sábado",
    ],
  },
  restaurant: {
    kicker: "Restaurante",
    title: "Vistas al Pont de Sant Jordi",
    name: "Restaurante Sant Jordi",
    body: "El restaurante está en la planta noble y abre tanto a clientes del hotel como a quien viene de la calle. La cocina es mediterránea, con acento en los platos de Alcoy: la bajoca farsida y los arroces de la casa tienen mesa junto a la cristalera que mira al puente, a la Font Roja y al centro histórico.",
    menu: "El menú del día ofrece seis primeros —pastas, ensaladas, cuchara y arroces—, seis segundos de carne, pescado y verdura, y postres: fruta, flanes caseros, helados y tartas. Se puede personalizar. Hay servicio de menú y menú exprés; el horario se consulta en el hotel.",
    cafeTitle: "La cafetería, en la planta baja",
    cafe: "Desde la cafetería se ve el lateral del puente. Ahí se sirve el desayuno buffet, con prensa diaria, terraza de sofás y rincón dietético (bebidas vegetales, sin lactosa y productos sin gluten). Al mediodía y por la noche hay platos combinados, tapas, sándwiches y los platos de la casa. El buffet no está incluido de serie, aunque en algunas fechas sí puede estarlo.",
    breakfast:
      "El buffet incluye café, leche semidesnatada con o sin lactosa, zumos, cereales, bollería del día, pan de molde blanco e integral, montaditos, jamón york, pavo, queso, fruta y yogur. En caliente, bacon y huevos revueltos.",
    bookTable:
      "La mesa se reserva en recepción, por el teléfono del hotel, por email o desde el formulario de la web del hotel.",
  },
  mural: {
    kicker: "El mural",
    title: "La batalla de 1276, forjada en hierro",
    lede: "Sobre la entrada se extiende El Mural de la Reconquista, un bajorrelieve de unos 32 metros por 6: cerca de 200 m². Lo firmó en 1967 José Gonzalvo. Se terminó un año antes de que el hotel abriera, en 1968.",
    made: "Gonzalvo no lo pintó: lo cortó, lo forjó y lo soldó. En el extremo derecho dejó la firma «Gonzalvo · Rubielos 1967». Fue su primera obra en Alcoy.",
    story:
      "Cuenta el 23 de abril de 1276. Tras la conquista de Jaime I, la villa era frontera y las tropas de Al-Azraq intentaron asaltarla. Según la tradición, Al-Azraq murió en el combate y la aparición de Sant Jordi decidió la batalla. De ahí nacen el patronazgo del santo y las Fiestas de Moros y Cristianos.",
    logo: "Las dos figuras del logotipo —el guerrero del turbante con su escudo y el caballero con la lanza— salen de este relieve. También están grabadas en los cristales del hotel.",
    visit:
      "Se ve gratis desde la calle, a cualquier hora, en la avenida del Pont de Sant Jordi, 1. Conviene alejarse hasta la acera de enfrente para abarcar los 32 metros y, después, buscar la firma en el extremo derecho.",
    stops: [
      {
        id: "al-azraq",
        kicker: "01",
        title: "Lado de Al-Azraq",
        body: "A la izquierda, en formación de defensa: turbantes rematados con media luna y grandes escudos redondos.",
      },
      {
        id: "choque",
        kicker: "02",
        title: "El choque",
        body: "En el centro, jinetes a caballo, espadas y cimitarras sobre el cielo de Alcoy.",
      },
      {
        id: "jaime",
        kicker: "03",
        title: "Lado cristiano",
        body: "A la derecha, las tropas de Jaime I llegadas del Reino de Valencia: cascos, lanzas y escudos con la cruz.",
      },
      {
        id: "firma",
        kicker: "04",
        title: "Gonzalvo · 1967",
        body: "La firma grabada en el muro dice «Gonzalvo · Rubielos 1967».",
      },
    ],
  },
  wellness: {
    kicker: "Bienestar y discoteca",
    title: "Gimnasio, agua caliente y la noche del hotel",
    gym: "La zona fitness tiene aparatos —cuatro máquinas de ejercicios—, duchas, sauna y bañera de hidromasaje.",
    disco:
      "La discoteca es interna. El hotel la ofrece para celebraciones privadas, sin salir de Alcoy: cumpleaños, despedidas, aniversarios, comidas o cenas de empresa y fiestas de grupo.",
    note: "El horario de estas zonas no está publicado.",
  },
  events: {
    kicker: "Eventos y business",
    title: "Salas con medios audiovisuales",
    body: "Espacios para stands, presentaciones, congresos, exposiciones y conferencias, y salas de reunión para actos culturales o de empresa. Hay menús para celebraciones —bodas, comuniones, bautizos y otras ocasiones— y se presupuesta cualquier encuentro. El coffee break es opcional.",
    priceNote: `Cada sala se presupuesta aparte. ${PRICE}`,
    rooms: [
      {
        name: "Sala Despacho",
        summary: "Entrevistas de trabajo, con acceso fácil desde el hall.",
        capacity: "5 personas",
        surface: "10 m²",
        equipment: "Mobiliario de despacho, teléfono y wifi.",
      },
      {
        name: "Sala Els musics",
        summary: "Reuniones de comunidades, charlas de equipos deportivos y cursos.",
        capacity: "Teatro 25 · Escuela 15 · Mesa 10",
        surface: "26 m²",
        equipment: "Pantalla, proyector y wifi. Coffee break y vino de honor, opcionales.",
      },
      {
        name: "Sala El Fester",
        summary: "Presentaciones y conferencias, con vistas al centro histórico y al puente de San Jorge.",
        capacity: "Teatro 120 · Escuela 50 · Banquete 100",
        surface: "225 m²",
        equipment: "Aseos propios.",
      },
      {
        name: "Sala Jaume I",
        summary: "Luz exterior y zona con opción de altillo para conferencias.",
        capacity: "Teatro 200 · Escuela 80 · Banquete 200 · Cóctel 200",
        surface: "400 m² · 15×7 y 25×7",
        equipment: "Wifi, proyector, zona de cóctel y aseos propios.",
      },
    ],
  },
  alcoy: {
    kicker: "Alcoy",
    title: "La ciudad de los puentes",
    body: "El hotel está en un lugar privilegiado de Alcoy. A pie se recorre el centro histórico por la ruta modernista e industrial, y se llega a los museos, a los teatros y a la zona comercial del ensanche. La ciudad debe su nombre de ciudad de los puentes a estar enclavada entre barrancos, rodeada de dos parques naturales. Para verla deprisa, el recorrido es La volta als ponts.",
    bridgeTitle: "El Pont de Sant Jordi",
    bridge:
      "Empezó a construirse en 1925 y se inauguró en 1931. Se eleva 42 metros sobre el río Riquer y mide 156 metros. Sus arcos esbeltos son de cemento armado encofrado, de aire art déco, y unieron el centro histórico con el ensanche de l’Horta Major. Desde las ventanas del hotel el puente queda en primer plano.",
    parks:
      "Entre los paseos que el hotel recomienda están el senderismo y la Font Roja, visible desde el comedor.",
  },
  reviews: {
    kicker: "Reseñas",
    title: "Quienes ya se han alojado",
    note: "Textos publicados en la web del hotel, con el nombre y el tipo de habitación tal como aparecen.",
  },
  faq: {
    kicker: "Preguntas",
    title: "Antes de reservar",
  },
  contact: {
    kicker: "Contacto",
    title: "Avenida del Pont de Sant Jordi, 1",
    place: "Alcoy (Alcoi), Alicante",
    phone: "+34 96 533 09 00",
    email: "reconquista@hotelreconquista.es",
    pay: "Puede reservar online y pagar a la llegada, en tarjeta o efectivo. Salvo que una tarifa indique lo contrario, la tarjeta —cuando se solicita— garantiza la reserva y no se carga en ese momento.",
    parking:
      "El parking del hotel tiene acceso directo, es de pago y no se puede reservar. Hay un parking público a 50 metros. Ambas plazas dependen de la disponibilidad.",
    access: "El hotel está adaptado para personas con movilidad reducida.",
    pets: "No se admiten mascotas, aunque en la casa les gustan los animales.",
    mapTitle: "Mapa del Hotel Reconquista en Alcoy",
  },
  booking: {
    checkIn: "Entrada",
    checkOut: "Salida",
    guests: "Huéspedes",
    reserve: "Reservar",
    note: "La disponibilidad se confirma en la reserva del hotel. El pago se realiza a la llegada.",
    guestOption: (n: number) => (n === 1 ? "1 huésped" : `${n} huéspedes`),
  },
  chapters: [
    {
      href: "/el-hotel/",
      kicker: "Desde 1968",
      title: "El hotel",
      text: "Un clásico de ciudad, con 96 habitaciones y dos junior suites.",
      image: "lobby",
    },
    {
      href: "/habitaciones/",
      kicker: "Dormir",
      title: "Habitaciones",
      text: "De la doble de uso individual a la junior suite.",
      image: "room-twin",
    },
    {
      href: "/restaurante/",
      kicker: "La mesa",
      title: "Restaurante",
      text: "Cocina mediterránea y de Alcoy, con vistas al puente.",
      image: "terraza",
    },
    {
      href: "/el-mural/",
      kicker: "1967",
      title: "El mural",
      text: "El relieve de Gonzalvo, unos 32 metros por 6.",
      image: "fachada",
    },
    {
      href: "/bienestar/",
      kicker: "La casa",
      title: "Bienestar y discoteca",
      text: "Gimnasio, sauna, jacuzzi y la discoteca del hotel.",
      image: "gimnasio",
    },
    {
      href: "/eventos/",
      kicker: "Reuniones",
      title: "Eventos y business",
      text: "Cuatro salas, de la entrevista al banquete.",
      image: "business",
    },
    {
      href: "/alcoy/",
      kicker: "La ciudad",
      title: "Alcoy",
      text: "La ciudad de los puentes, entre dos parques naturales.",
      image: "ciudad",
    },
    {
      href: "/contacto/",
      kicker: "Llegar",
      title: "Contacto",
      text: "Junto al Pont de Sant Jordi.",
      image: "hero",
    },
  ],
  nav: [
    { href: "/el-hotel/", label: "El hotel" },
    { href: "/habitaciones/", label: "Habitaciones" },
    { href: "/restaurante/", label: "Restaurante" },
    { href: "/el-mural/", label: "El mural" },
    { href: "/bienestar/", label: "Bienestar" },
    { href: "/eventos/", label: "Eventos" },
    { href: "/alcoy/", label: "Alcoy" },
    { href: "/contacto/", label: "Contacto" },
  ],
  footer: {
    rights: "Hotel Reconquista",
    privacy: "Política de privacidad",
    privacyHref: "https://hotelreconquista.es/politica-privacidad/",
    terms: "Condiciones de reserva",
    termsHref: "https://hotelreconquista.es/condiciones-de-reserva/",
  },
  a11y: {
    skip: "Saltar al contenido",
    menu: "Menú",
    logo: "Hotel Reconquista, inicio",
  },
} as const;
