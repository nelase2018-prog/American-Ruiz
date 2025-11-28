import { ComicPanelData, CharacterProfile } from './types';

export const COMIC_PANELS: ComicPanelData[] = [
  {
    id: 1,
    sceneDescription: "Interior de una oficina. Una joven latina (28 años, Ana) con camisa azul de trabajo observa una pantalla que muestra gráficos con la oferta en descenso y la demanda en aumento. Se ve la lluvia por la ventana y otra persona (punto de vista del narrador) trabajando también en su ordenador.",
    dialogue: "¡Los pronósticos estaban equivocados! Esta tormenta nos está golpeando con fuerza.",
    caption: "Las variables del mercado cambian: el tiempo lluvioso reduce la oferta, pero la demanda de entrega se dispara."
  },
  {
    id: 2,
    sceneDescription: "Primer plano en la pantalla de un smartphone. Una app de reparto (URBANA GO) muestra una promoción de '40% de descuento' en el envío y un recargo del '20%' en los servicios de paquetería. El fondo está desenfocado y muestra una calle transitada con scooters de reparto.",
    dialogue: "¡A trabajar! ¿Otro descuento para usar?",
    caption: "Se activa la Variable Precio: 40% de descuento en envío, +20% en paquetes por alta demanda."
  },
  {
    id: 3,
    sceneDescription: "Múltiples pantallas de GPS muestran una red congestionada de rutas de reparto. Un hombre afroamericano de mediana edad (50 años, Marcus) con expresión perpleja, vestido con una camisa gris, mira fijamente el monitor.",
    dialogue: "Esto no puede ser. ¿Adónde se han ido todas estas ofertas?",
    caption: "¡La demanda se dispara un 350%! La flota de suministros de Florencia se está desmoronando."
  },
  {
    id: 4,
    sceneDescription: "Un motociclista repartidor latino (de unos veinte años, Carlos), empapado y con un impermeable amarillo, pedalea con dificultad cuesta arriba bajo una lluvia intensa. Al fondo, una camioneta de carga completamente cargada avanza a duras penas por un camino lodoso en la zona montañosa.",
    dialogue: "¡Esto es una locura! Apenas puedo seguirles el ritmo.",
    caption: "Clima + Demanda = caos. Las bicicletas están desbordadas, las furgonetas están al límite en las rutas rurales."
  },
  {
    id: 5,
    sceneDescription: "Sala de conferencias. Tres personas sentadas alrededor de una mesa: una joven asiática (30 años), un hombre blanco mayor (60 años) y una mujer afroamericana de mediana edad (50 años); todos con ropa informal de negocios, camisas y blazers, observan un panel compartido que proyecta la convergencia de las curvas de oferta y demanda.",
    dialogue: "¡Precios dinámicos y más vehículos son la única salida!",
    caption: "Solución: Precios dinámicos + ampliación de la flota para equilibrar la oferta y la demanda."
  },
  {
    id: 6,
    sceneDescription: "Vista desde el interior de un almacén, que muestra una flota de patinetes eléctricos nuevos y relucientes en proceso de ensamblaje. Una anciana latina (70 años) señala a los trabajadores reunidos, todos con el uniforme de URBANA GO.",
    dialogue: "¡Otros dos nuevos scooters terminados!",
    caption: "Comienza la expansión de la flota. La urgencia es evidente para todos."
  },
  {
    id: 7,
    sceneDescription: "La aplicación para smartphones ahora muestra precios dinámicos, con zonas resaltadas según la demanda. Verde para baja, naranja para media y rojo para alta.",
    dialogue: "En este momento estoy recibiendo una compensación justa.",
    caption: "La tarificación dinámica entra en vigor. Las zonas de alta demanda generan mayores ingresos para los conductores."
  },
  {
    id: 8,
    sceneDescription: "Un mapa de Florencia, Caquetá, que destaca las rutas de entrega en la ciudad. Numerosas líneas verdes indican entregas exitosas.",
    dialogue: "¡Parece que nuestro sistema funciona ahora!",
    caption: "Las entregas vuelven a fluir con fluidez, conectando la ciudad."
  },
  {
    id: 9,
    sceneDescription: "De vuelta en la oficina. La joven latina del Panel 1 (Ana) sonríe mientras revisa los historiales y métricas actualizadas en su pantalla. La brillante luz del atardecer inunda la oficina.",
    dialogue: "Los datos ahora son manejables y se encuentran dentro de niveles razonables.",
    caption: "Los datos del mercado se estabilizan. Lo peor de la tormenta ya pasó."
  },
  {
    id: 10,
    sceneDescription: "Una camioneta de carga recorre la ruta rural. La ruta está en muy buenas condiciones y pasa entre una hilera de palmeras bajo un sol radiante.",
    dialogue: "¡Esa es la ruta que quería hacer!",
    caption: "Se reanudan las entregas de paquetes rurales a medida que se despejan las carreteras."
  },
  {
    id: 11,
    sceneDescription: "La joven latina del Panel 1 (Ana) está haciendo una presentación en la conferencia, sonriendo. Lleva un blazer elegante y su equipo (del Panel 5) también sonríe celebrando.",
    dialogue: "En conclusión, nuestra estrategia proactiva resultó eficaz.",
    caption: "El equipo celebra el éxito. Las medidas proactivas salvaron la situación."
  },
  {
    id: 12,
    sceneDescription: "Plano general de la vibrante ciudad de Florencia. La gente camina, compra y recibe pedidos de URBANA GO con caras sonrientes. El cielo azul y el sol brillan por todas partes.",
    dialogue: "¡Ahora todos están felices!",
    caption: "Florencia vuelve a prosperar. URBANA GO mantiene la ciudad en movimiento."
  }
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'ana',
    name: "Ana",
    role: "Gerente de Operaciones",
    age: 28,
    description: "Primer plano estilo cómic de Ana, mujer latina de 28 años, profesional, con camisa azul de trabajo, gafas modernas, expresión analítica y preocupada. Fondo de oficina moderna con pantallas de datos logísticos y lluvia golpeando la ventana.",
    bio: "Estratega enfocada en la Visión 2028 de Urbana Go. Aspira a consolidar el liderazgo tecnológico en la Amazonía, garantizando trazabilidad y eficiencia. Sueña con conectar Florencia a la perfección, sin importar el clima.",
    stormImpact: "La tormenta pone a prueba sus modelos predictivos. Siente la presión personal de mantener la promesa de 'Tu tiempo, nuestro compromiso' frente a clientes corporativos cuando las vías se vuelven intransitables."
  },
  {
    id: 'marcus',
    name: "Marcus",
    role: "Coordinador de Flota",
    age: 50,
    description: "Retrato estilo cómic de Marcus, hombre afroamericano de 50 años, robusto, vistiendo camisa gris operativa, expresión seria y paternal. Fondo de centro de control con mapas de rutas rurales del Caquetá y monitores de GPS.",
    bio: "El experto en Gestión del Riesgo. Conoce cada bache de la infraestructura vial del Caquetá. Su prioridad absoluta es la seguridad del talento humano y el mantenimiento preventivo de la flota 4x4.",
    stormImpact: "Para él, la lluvia no es solo una variable logística, es un peligro vital. Vive la crisis con la angustia de proteger a su equipo de conductores en las peligrosas rutas rurales mientras cumple con la demanda."
  },
  {
    id: 'carlos',
    name: "Carlos",
    role: "Socio Repartidor Express",
    age: 24,
    description: "Retrato dinámico estilo cómic de Carlos, joven latino de 24 años, con impermeable amarillo empapado y casco bajo el brazo, sonrisa resiliente pero cansada. Fondo de calle urbana de Florencia bajo lluvia intensa con tráfico y motos.",
    bio: "Estudiante y motor de la última milla. Aprovecha la plataforma para financiar sus estudios gracias a la flexibilidad horaria. Es la cara visible del servicio ágil en horas pico y zonas de difícil acceso.",
    stormImpact: "La tormenta es una oportunidad y un riesgo. Las tarifas dinámicas por alta demanda son cruciales para su economía, pero cada entrega bajo el aguacero es una batalla física contra el agotamiento y el barro."
  }
];