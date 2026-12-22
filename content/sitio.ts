/*
  TODO EL CONTENIDO DE LA PÁGINA ESTÁ AQUÍ.
  - Textos: cambia lo que está entre comillas. Lo que va entre [corchetes] falta por completar.
  - Fotos: guarda el archivo en public/fotos/ y escribe  foto: "/fotos/nombre.jpg"
    Las fotos de ambiente son de dominio público (ver CREDITOS-FOTOS.md).
*/

export const sitio = {
  nombre: "Mucine",
  nombreLargo: "Asociación Colombiana de Compositores de Música para Cine",
  instagram: "https://www.instagram.com/mucine_co/",
  correo: "[correo de Mucine]",
};

export const menu = [
  { href: "/proyectos", texto: "Proyectos" },
  { href: "/compositores", texto: "Compositores" },
  { href: "/actividades", texto: "Actividades" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/membresias", texto: "Membresías" },
];

export type Foto = { foto?: string };

export const inicio = {
  titulo: "Componemos el cine colombiano",
  // Fotos del encabezado: van rotando.
  portada: ["/fotos/violines.jpg", "/fotos/teatro.jpg", "/fotos/consola.jpg"],
};

/* Sección interactiva: la misma imagen con tres músicas distintas. */
export const escena = {
  titulo: "Cambia la música, cambia la escena",
  texto: "La imagen es siempre la misma. Elige una música y mira qué película aparece.",
  foto: "/fotos/sala-antigua.jpg",
  climas: [
    { id: "tension", nombre: "Tensión", subtitulo: "Hay alguien más en la sala." },
    { id: "ternura", nombre: "Ternura", subtitulo: "Aquí se conocieron." },
    { id: "misterio", nombre: "Misterio", subtitulo: "La función empezó sin público." },
  ] as const,
};

/* Noticias del inicio. La primera es la destacada: al llegar a ella suena la pieza. */
export const macondo = {
  titulo: "Cien años de soledad",
  pieza: "Mariposas",
  autor: "Camilo Sanabria",
  // Fragmento oficial de 30 segundos de Apple Music.
  audio: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/18/54/18/1854183c-f3ac-b530-e412-bdd5ac0c52c5/mzaf_14546589427454907260.plus.aac.p.m4a",
  caratula: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/ea/58/20ea58d6-a593-5636-94a1-00b2675810f5/810123165551.png/300x300bb.jpg",
  enlace: "https://music.apple.com/co/album/mariposas/1784758095?i=1784758495",
};

export const noticias: { titulo: string; dato: string; texto: string; foto: string; credito?: { texto: string; url: string }; perfil: string; nombre: string }[] = [
  {
    titulo: "Palacio", dato: "Miniserie, Netflix, 6 de noviembre de 2026",
    texto: "Ocho episodios sobre la toma y retoma del Palacio de Justicia. La banda sonora original es de Manuel Gordillo y José [confirmar apellido].",
    foto: "/fotos/palacio-justicia.jpg",
    credito: { texto: "Foto: Bernard Gagnon, CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Palacio_de_Justicia_de_Colombia,_Bogot%C3%A1.jpg" },
    perfil: "manuel-gordillo", nombre: "Manuel Gordillo",
  },
  {
    titulo: "Susana y Elvira", dato: "Serie, 2012–2014. Película, 2026",
    texto: "María Linares compuso la música de la serie y también la de la película, Sin Plan B, dirigida por María Gamboa.",
    foto: "/fotos/manos-partitura.jpg", perfil: "maria-linares", nombre: "María Linares",
  },
  {
    titulo: "Dos más dos", dato: "Película, [año]",
    texto: "María Linares participó en la música de esta película. [Confirmar su rol y la dirección.]",
    foto: "/fotos/butacas.jpg", perfil: "maria-linares", nombre: "María Linares",
  },
];

export type Compositor = {
  slug: string;
  nombre: string;
  foto: string;
  // true cuando la foto no es de la persona, sino una imagen provisional
  provisional?: boolean;
  encuadre?: string; // qué parte de la foto se ve en los recortes
  junta?: string; // cargo en la junta directiva
  oficio: string;
  bio: string[];
  creditos: { titulo: string; detalle: string }[];
  enlaces?: { texto: string; url: string }[];
};

// Las biografías de la junta vienen del Instagram de Mucine (16 de diciembre de 2026).
export const compositores: Compositor[] = [
  {
    slug: "giuseppe-ramirez", nombre: "Giuseppe Ramírez Páez", foto: "/fotos/giuseppe-ramirez.jpg", encuadre: "50% 18%", junta: "Presidente",
    oficio: "Compositor, orquestador y productor musical",
    bio: ["Compone para cine y medios audiovisuales y une el oficio orquestal con recursos contemporáneos.", "Ha sido finalista en varios concursos internacionales."],
    creditos: [{ titulo: "[Título]", detalle: "[Año y tipo de proyecto]" }],
    enlaces: [{ texto: "Instagram", url: "https://www.instagram.com/giusepperamirezpaez/" }],
  },
  {
    slug: "manuela-aguirre", nombre: "Manuela E. Aguirre", foto: "/fotos/manuela-aguirre.jpg", encuadre: "50% 25%", junta: "Vicepresidenta",
    oficio: "Compositora, cantante y escritora",
    bio: ["Su trayectoria abarca la música para cine, la composición de concierto y la creación literaria. Sus obras han sido interpretadas por la Orquesta Filarmónica de Bogotá y el Coro de la Universidad de los Andes.", "Lidera el proyecto musical Mitilene, con el que lanzará el álbum La Bestia en 2027, y ha sido cantante titular de la Big Band Colsubsidio-EMMAT. También escribe cuentos de ciencia ficción, publicados en varias antologías."],
    creditos: [{ titulo: "Entre 2 aguas", detalle: "2026. Nominación al Premio Macondo a mejor canción original" }],
    enlaces: [{ texto: "Instagram", url: "https://www.instagram.com/manuelae.aguirre/" }],
  },
  {
    slug: "juan-jose-betancourt", nombre: "Juan José Betancourt", foto: "/fotos/juan-jose-betancourt.jpg", encuadre: "50% 20%", junta: "Secretario",
    oficio: "Compositor y diseñador sonoro",
    bio: ["Estudió Música con énfasis en producción de audio en la Universidad de los Andes y es profesor de la Universidad El Bosque.", "Trabaja de manera independiente, sobre todo en audio y música para videojuegos y en composición para medios audiovisuales."],
    creditos: [{ titulo: "[Título]", detalle: "[Año y tipo de proyecto]" }],
  },
  {
    slug: "camilo-franco", nombre: "Camilo José Franco", foto: "/fotos/camilo-franco.jpg", encuadre: "50% 20%", junta: "Tesorero",
    oficio: "Compositor, orquestador y productor musical",
    bio: ["Su estilo nace de combinar instrumentos acústicos y elementos electrónicos. Ha trabajado en cortometrajes y largometrajes producidos en Colombia, México y Estados Unidos.", "Fue finalista de la II Chigiana Film Scoring Competition en 2025 y es docente de la Escuela de Música Fernando Sor."],
    creditos: [{ titulo: "[Título]", detalle: "[Año y tipo de proyecto]" }],
  },
  {
    slug: "angela-duarte", nombre: "Ángela Sofía Duarte González", foto: "/fotos/angela-duarte.jpg", encuadre: "50% 22%", junta: "Concejera",
    oficio: "Compositora, orquestadora y pianista",
    bio: ["Es egresada de Música de la Pontificia Universidad Javeriana, con diplomado en música para cine y formación en composición para videojuegos.", "Su trabajo se mueve entre la narrativa y la poesía."],
    creditos: [{ titulo: "[Título]", detalle: "[Año y tipo de proyecto]" }],
    enlaces: [{ texto: "Linktree", url: "https://linktr.ee/angelagonarte" }],
  },
  {
    slug: "maria-linares", nombre: "María Linares", foto: "/fotos/maria-linares.jpg", encuadre: "50% 20%", junta: "Concejera",
    oficio: "Compositora, cantante y gestora cultural",
    bio: ["Ganó el Premio Macondo a mejor música original en 2025. Es fundadora de Fiona Records y miembro fundador y expresidenta de Mucine.", "Ha producido más de 20 cineconciertos en escenarios de Colombia. Es miembro de la Recording Academy, la Alliance for Women Film Composers y la Academia Latina de la Grabación."],
    creditos: [
      { titulo: "Higuita: The Way of the Scorpion", detalle: "Documental, Netflix. Dirección de Luis Ara" },
      { titulo: "Matrioshka", detalle: "Largometraje. Dirección de Jorge Forero" },
      { titulo: "Susana y Elvira", detalle: "Serie, 2012–2014" },
      { titulo: "Susana y Elvira: Sin Plan B", detalle: "2026. Largometraje. Dirección de María Gamboa" },
      { titulo: "The Book Signing", detalle: "Dirección de Bob Giraldi" },
      { titulo: "Dos más dos", detalle: "[Año, dirección y rol]" },
    ],
    enlaces: [{ texto: "Sitio web", url: "https://www.marialinaresmusic.com/" }],
  },
  {
    slug: "manuel-gordillo", nombre: "Manuel José Gordillo", foto: "/fotos/consola.jpg", provisional: true,
    oficio: "Compositor y diseñador de sonido",
    bio: ["Es cofundador de Mucine. En 2010 cofundó en Bogotá La Tina Sonido, un estudio de diseño sonoro, postproducción y música para cine.", "Hizo una maestría en música para cine, televisión y videojuegos en Berklee Valencia, que terminó dirigiendo una orquesta de 53 músicos en Abbey Road."],
    creditos: [{ titulo: "Palacio", detalle: "Miniserie. Banda sonora original" }, { titulo: "Los iniciados", detalle: "2023. Largometraje" }],
    enlaces: [{ texto: "Domestika", url: "https://www.domestika.org/en/manueljgordillo" }],
  },
  {
    slug: "jose-ricaurte", nombre: "José Ricaurte Ardila", foto: "/fotos/piano-abierto.jpg", provisional: true, encuadre: "40% 50%",
    oficio: "Compositor y productor",
    bio: ["Es miembro fundador de Mucine y gestor cultural.", "Ha trabajado en proyectos para Caracol TV, Dago García Producciones, VIX y Netflix."],
    creditos: [{ titulo: "[Título]", detalle: "[Año y tipo de proyecto]" }],
  },
  {
    slug: "wolfgang-ordonez", nombre: "Wolfgang David Ordoñez Peña", foto: "/fotos/violin-partitura.jpg", provisional: true, encuadre: "50% 85%",
    oficio: "Orquestador y [compositor]",
    bio: ["Asociado de Mucine. En 2026 fue orquestador principal del musical de Navidad de Misi Producciones.", "[Formación y trayectoria.]"],
    creditos: [{ titulo: "Temporada de Navidad", detalle: "2026. Musical de Misi Producciones. Orquestación" }],
  },
];

export type Proyecto = { titulo: string; tipo: string; musica: string; foto: string; compositor?: string };
export const proyectos: Proyecto[] = [
  { titulo: "Entre 2 aguas", tipo: "2026", musica: "Manuela E. Aguirre", foto: "/fotos/contrabajo.jpg", compositor: "manuela-aguirre" },
  { titulo: "Palacio", tipo: "Miniserie", musica: "Manuel Gordillo y José [confirmar apellido]", foto: "/fotos/archivo.jpg", compositor: "manuel-gordillo" },
  { titulo: "Higuita", tipo: "Documental, Netflix", musica: "María Linares", foto: "/fotos/butacas.jpg", compositor: "maria-linares" },
  { titulo: "Slave Bird", tipo: "Cineconcierto, BIFF 2026", musica: "Compositores de Mucine", foto: "/fotos/cuerdas-noche.jpg" },
  { titulo: "Matrioshka", tipo: "Largometraje", musica: "María Linares", foto: "/fotos/timbales.jpg", compositor: "maria-linares" },
  { titulo: "Los iniciados", tipo: "Largometraje, 2023", musica: "Manuel Gordillo", foto: "/fotos/proyectores.jpg", compositor: "manuel-gordillo" },
  { titulo: "Ocho cortos silentes", tipo: "Cineconcierto, BIFF 2024", musica: "Compositores de Mucine", foto: "/fotos/director.jpg" },
  { titulo: "The Book Signing", tipo: "Dirección de Bob Giraldi", musica: "María Linares", foto: "/fotos/piano-manos.jpg", compositor: "maria-linares" },
];

/* Cineconciertos: cada uno es un fotograma de la cinta. */
export const cineconciertos = [
  { cuando: "BIFF 8", titulo: "Sumurun", texto: "Siete integrantes de Mucine escribieron música orquestal y electrónica experimental.", foto: "/fotos/orquesta-escenario.jpg" },
  { cuando: "[Año]", titulo: "Las manos de Orlac", texto: "Película de 1924, con música de compositoras de Mucine y la Orquesta Filarmónica de Mujeres.", foto: "/fotos/piano-manos.jpg" },
  { cuando: "2024", titulo: "Ocho cortos silentes", texto: "De Méliès y Alice Guy a Alma provinciana, con la Orquesta Filarmónica Juvenil en El Ensueño.", foto: "/fotos/director.jpg" },
  { cuando: "2026", titulo: "Slave Bird", texto: "Película húngara de 1929 con once obras originales de integrantes de Mucine.", foto: "/fotos/cuerdas-noche.jpg" },
];

export const actividades = [
  {
    titulo: "Cineconciertos", foto: "/fotos/orquesta.jpg",
    texto: "Películas silentes con música nueva, escrita por compositores de Mucine e interpretada en vivo por una orquesta. Desde 2018 hacen parte del Bogotá International Film Festival, BIFF.",
  },
  {
    titulo: "Talleres", foto: "/fotos/manos-partitura.jpg",
    texto: "Encuentros para aprender cómo se escribe, se graba y se entrega la música de una película. [Próximas fechas y temas.]",
  },
  {
    titulo: "Briefs", foto: "/fotos/archivo.jpg",
    texto: "Convocatorias en las que los compositores escriben música a partir de un encargo concreto. Haber participado en un brief te permite entrar como Senior. [Confirmar descripción.]",
  },
];

export const nosotros = {
  intro: "Mucine reúne a los compositores colombianos de música para cine.",
  texto: [
    "La asociación nació en 2017 para que la música original tenga el lugar que merece en las producciones audiovisuales del país.",
    "Representamos a los compositores, apoyamos su formación profesional y los acercamos a directores y productores desde el comienzo de cada proyecto.",
  ],
};

export type CategoriaId = "senior" | "adherente" | "estudiante";
export type Categoria = {
  id: CategoriaId;
  nombre: string;
  precio: number;
  para: string;
  requisito: string;
};
export const categorias: Categoria[] = [
  {
    id: "senior",
    nombre: "Senior",
    precio: 240000,
    para: "Para compositores que ya tienen experiencia en cine.",
    requisito: "Haber participado en un brief o tener al menos un crédito en una película.",
  },
  {
    id: "adherente",
    nombre: "Adherente",
    precio: 150000,
    para: "Para quienes quieren hacer parte de Mucine y todavía no tienen créditos.",
    requisito: "No necesitas créditos ni briefs previos.",
  },
  {
    id: "estudiante",
    nombre: "Estudiante",
    precio: 80000,
    para: "Para quienes están estudiando.",
    requisito: "Indicar dónde estudias.",
  },
];

export const pago = {
  banco: "[Banco]",
  tipoCuenta: "[Ahorros o corriente]",
  numero: "[Número de cuenta]",
  titular: "[Titular y NIT]",
};

export const pesos = (n: number) => "$" + n.toLocaleString("es-CO");
