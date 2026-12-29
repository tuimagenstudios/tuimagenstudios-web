"use strict";
const $=id=>document.getElementById(id);
const catalog={"peluqueria": {"label": "Peluquería", "category": 0, "group": "Belleza y bienestar", "parts": ["Savia", "Un corte a tu ritmo", "Corte, brillo y peinado", "Peinados de novia", "Corte y lavado", "Baño de brillo", "Prueba de recogido", "¿Buscás un cambio sutil o un nuevo estilo? Contame cómo llevás el pelo y qué te gustaría cambiar."], "pitch": "Traé una foto o contame qué te gustaría cambiar. Buscamos un corte que te resulte fácil de llevar todos los días.", "invitation": "Antes de la boda probamos el recogido con tus accesorios. Contame la fecha y cómo imaginás tu peinado.", "action": "Pedir un turno"},
 "podologia": {"label": "Podología", "category": 0, "group": "Belleza y bienestar", "parts": ["Andar", "Tu primera consulta", "Atención de pies", "Consulta en casa", "Consulta inicial", "Control programado", "Atención a domicilio", "Elegí la modalidad y consultá los horarios disponibles. Para coordinar solo necesitamos día y zona."], "pitch": "¿Es tu primera visita? Consultá por los horarios y qué llevar al consultorio.", "invitation": "Coordinamos la visita según tu barrio. Decinos qué día y franja horaria te quedan cómodos.", "action": "Agendar mi visita"},
 "manicura": {"label": "Manicura y uñas", "category": 0, "group": "Belleza y bienestar", "parts": ["Laca", "Tu próximo esmaltado", "Elegí tu acabado", "Uñas para tu fiesta", "Manicura clásica", "Semipermanente", "Diseño a mano", "Del brillo natural al diseño a mano. Contame si necesitás retirar un esmalte anterior."], "pitch": "¿Un clásico, un color nuevo o un diseño propio? Contame qué te gustaría llevar en las manos.", "invitation": "Elegí un tono que acompañe tu look. Mandame la fecha de la fiesta y una referencia de color.", "action": "Elegir mi esmalte"},
 "pestanas": {"label": "Pestañas y cejas", "category": 0, "group": "Belleza y bienestar", "parts": ["Mirada", "Cejas con personalidad", "Diseñá tu mirada", "Un perfilado en pareja", "Perfilado", "Lifting de pestañas", "Diseño de cejas", "Decime qué servicio te interesa para que podamos reservar el tiempo necesario."], "pitch": "Definimos la forma de tus cejas respetando su línea natural. Contame qué resultado buscás.", "invitation": "Un plan para dos. Escribinos qué día les queda cómodo y buscamos dos turnos consecutivos.", "action": "Consultar por perfilado"},
 "maquillaje": {"label": "Maquillaje", "category": 0, "group": "Belleza y bienestar", "parts": ["Aura", "Maquillaje social", "Del día a la noche", "Aprendé a maquillarte", "Maquillaje de día", "Look de fiesta", "Clase individual", "¿Tenés una fiesta o querés aprender una técnica? Contame la ocasión y a qué hora querés estar lista."], "pitch": "El vestido, la hora y la luz del lugar nos dan la primera pista para elegir tu maquillaje.", "invitation": "Traé tu neceser a la clase. Elegimos un look y lo practicamos con los productos que ya usás.", "action": "Consultar mi fecha"},
 "barberia": {"label": "Barbería", "category": 0, "group": "Belleza y bienestar", "parts": ["Distrito", "Tu corte de siempre", "Corte, barba y más", "El ritual del novio", "Corte clásico", "Perfilado de barba", "Corte y barba", "Elegí corte, barba o ambos y preguntá por el próximo lugar libre."], "pitch": "Tijera, máquina o un poco de cada una. Decime cómo te gusta llevar los costados.", "invitation": "Coordinemos el corte y la barba antes de la boda. ¿Venís solo o con amigos?", "action": "Buscar un turno"},
 "masajes": {"label": "Masajes", "category": 0, "group": "Belleza y bienestar", "parts": ["Pausa", "Un rato para vos", "Elegí tu pausa", "Regalá una sesión", "Sesión de relajación", "Masaje de espalda", "Tarjeta de regalo", "Un espacio para bajar el ritmo. Consultá la duración de cada sesión o pedí una tarjeta para regalar."], "pitch": "Elegí un momento tranquilo de la semana y consultá la duración de cada sesión.", "invitation": "Una pausa también se puede regalar. Contanos para quién es y qué querés celebrar.", "action": "Consultar horarios"},
 "estetica-facial": {"label": "Estética facial", "category": 0, "group": "Belleza y bienestar", "parts": ["Bruma", "Tu momento facial", "Rituales de cuidado", "Una tarde entre amigas", "Higiene facial", "Rutina de cuidado", "Sesión compartida", "Conocé las propuestas del estudio. Escribinos para comparar la duración y el valor de cada encuentro."], "pitch": "Una primera charla para elegir la propuesta del estudio y reservar tu horario.", "invitation": "Una tarde compartida en el estudio. Decinos cuántas vienen y para qué día lo están pensando.", "action": "Conocer las sesiones"},
 "depilacion": {"label": "Depilación", "category": 0, "group": "Belleza y bienestar", "parts": ["Seda", "Elegí tu turno", "Servicios por zona", "Armá tu combinación", "Media pierna", "Axilas", "Pierna completa", "Consultá las opciones por zona y armá una combinación para tu próximo turno."], "pitch": "Elegí la zona y consultá cuánto tiempo reservar para tu visita.", "invitation": "¿Querés combinar varias zonas en la misma visita? Contanos cuáles y qué horario preferís.", "action": "Ver disponibilidad"},
 "reposteria": {"label": "Repostería", "category": 1, "group": "Gastronomía", "parts": ["Miga", "Tu torta de chocolate", "Dulces de vitrina", "Mesa dulce a medida", "Torta de chocolate", "Mini tartas", "Alfajores artesanales", "De una merienda a una mesa dulce. Contame para cuántas personas y para qué día."], "pitch": "Contame cuántas velitas vamos a encender y para cuántas personas cortamos la torta.", "invitation": "Armemos una mesa con bocados para compartir. ¿Cuántos vienen y qué día festejás?", "action": "Encargar una torta"},
 "comidas-caseras": {"label": "Comidas caseras", "category": 1, "group": "Gastronomía", "parts": ["La Olla", "El plato de hoy", "Cocina de barrio", "Un domingo en familia", "Pastel de papas", "Empanadas al horno", "Lasaña para compartir", "Decinos qué plato elegiste, cuántas porciones necesitás y a qué hora querés retirar."], "pitch": "Hoy cocina La Olla. Preguntá qué sale del horno y reservá las porciones que necesitás.", "invitation": "Nosotros ponemos la fuente y vos reunís a la familia. ¿Para cuántos preparamos la lasaña?", "action": "Preguntar por el plato"},
 "panaderia": {"label": "Panadería", "category": 1, "group": "Gastronomía", "parts": ["Espiga", "Reservá tu hogaza", "Recién horneados", "Desayunos de oficina", "Pan de campo", "Medialunas", "Caja de desayuno", "Elegí lo que querés llevar y preguntá por la próxima hornada."], "pitch": "Corteza dorada y miga tierna. Escribinos para guardar tu pan de campo en la próxima hornada.", "invitation": "Del horno a la primera reunión del día. Decinos cuántas cajas preparamos y en qué zona las reciben.", "action": "Guardar mi pan"},
 "catering": {"label": "Catering", "category": 1, "group": "Gastronomía", "parts": ["Mantel", "Tu próxima recepción", "Menús para compartir", "Una boda al aire libre", "Bocados fríos", "Estación de pastas", "Servicio de mesa", "Armemos el menú según el espacio, el horario y la cantidad de invitados."], "pitch": "Pensamos los primeros bocados según la hora de llegada y el número de invitados.", "invitation": "De la recepción al último brindis. Contanos dónde es la boda y cuántos invitados esperan.", "action": "Armar mi recepción"},
 "pizzeria": {"label": "Pizzería", "category": 1, "group": "Gastronomía", "parts": ["Forno", "Pizza para esta noche", "Las de la casa", "Pizza libre en tu fiesta", "Muzzarella", "Napolitana", "Fugazzeta rellena", "Pedí tu favorita o consultá si podemos preparar dos sabores en la misma pizza."], "pitch": "Elegí los sabores y preguntá a qué hora pasa tu pizza del horno a la caja.", "invitation": "Una ronda de pizzas para cada gusto. Contanos dónde es la fiesta y cuántas personas van a comer.", "action": "Pedir una pizza"},
 "cafeteria": {"label": "Cafetería", "category": 1, "group": "Gastronomía", "parts": ["Surco", "Tu café para llevar", "La barra de café", "Cata de café de origen", "Café con leche", "Filtrado del día", "Degustación guiada", "¿Un café con leche o algo distinto? Consultá por el grano que usamos hoy."], "pitch": "¿Pasás por la barra? Decinos cómo tomás el café y a qué hora venís.", "invitation": "Probá distintos orígenes en la misma mesa. Preguntá por la próxima fecha y reservá tus lugares.", "action": "Encargar mi café"},
 "viandas": {"label": "Viandas saludables", "category": 1, "group": "Gastronomía", "parts": ["Brote", "Resolvé tu almuerzo", "Menú de la semana", "Un plan para tu equipo", "Bowl de estación", "Tarta con ensalada", "Caja de cinco almuerzos", "Pedinos la carta semanal y elegí cuántos almuerzos querés resolver."], "pitch": "Armá tu semana con los platos que más te gustan. Pedinos las opciones de hoy.", "invitation": "Organizá los almuerzos de la oficina en un pedido. ¿Cuántos comen y qué días reciben las viandas?", "action": "Pedir el menú"},
 "limpieza": {"label": "Limpieza a domicilio", "category": 2, "group": "Servicios y comercios", "parts": ["Nítida", "Tu casa en orden", "Limpieza por ambiente", "Antes de mudarte", "Limpieza de cocina", "Baño y sanitarios", "Limpieza de entrega", "Contanos qué ambientes querés priorizar y si buscás una visita única o periódica."], "pitch": "Contanos qué espacios querés priorizar y coordinamos una primera visita.", "invitation": "Dejá la casa lista para entregar las llaves. Decinos cuántos ambientes son y cuándo te mudás.", "action": "Coordinar la limpieza"},
 "cerrajeria": {"label": "Cerrajería", "category": 2, "group": "Servicios y comercios", "parts": ["Giro", "Cambio de cerradura", "Servicios de cerrajería", "Llaves para tu local", "Cambio de cilindro", "Duplicado de llaves", "Revisión de accesos", "Consultá por el tipo de cerradura y la zona de atención antes de coordinar una visita."], "pitch": "¿Querés cambiar una cerradura? Consultá por el tipo de puerta y la zona de atención.", "invitation": "Planifiquemos los accesos del local. Contanos qué tipo de comercio es y cuántas entradas tiene.", "action": "Consultar por un cambio"},
 "electricidad": {"label": "Electricidad", "category": 2, "group": "Servicios y comercios", "parts": ["Fase", "Coordiná una visita", "Electricidad del hogar", "Iluminá tu comercio", "Visita técnica", "Colocación de luminarias", "Revisión de instalación", "Desde una lámpara hasta un espacio completo. Consultá por una visita para evaluar el trabajo."], "pitch": "¿Una luz nueva o una revisión? Contame el trabajo y el barrio para coordinar una visita.", "invitation": "Pensemos la luz de tu vidriera y tu salón. Contanos las medidas del espacio y qué querés destacar.", "action": "Coordinar una visita"},
 "plomeria": {"label": "Plomería", "category": 2, "group": "Servicios y comercios", "parts": ["Cauce", "Una visita a tiempo", "Agua y grifería", "Renová tu cocina", "Revisión de pérdidas", "Cambio de grifería", "Conexión de bacha", "¿Es un arreglo o una instalación nueva? Contanos qué falta resolver para coordinar la visita."], "pitch": "Si hay una pérdida o una canilla para cambiar, escribime en qué ambiente está y en qué zona vivís.", "invitation": "Antes de instalar la bacha y la grifería, contanos qué elegiste y en qué etapa está la obra.", "action": "Consultar por un arreglo"},
 "jardineria": {"label": "Jardinería", "category": 2, "group": "Servicios y comercios", "parts": ["Raíz", "Cuidado de tu jardín", "Trabajos de temporada", "Un balcón verde", "Corte de césped", "Poda de arbustos", "Armado de macetas", "Elegí el trabajo que necesitás y contanos cuánto mide el espacio y qué plantas tenés."], "pitch": "Del césped al último cantero. Contanos cuánto mide el jardín y qué parte querés recuperar.", "invitation": "Hasta un balcón chico puede tener su rincón verde. ¿Cuántas horas de sol recibe y cuánto espacio tenés?", "action": "Planear mi jardín"},
 "lavadero": {"label": "Lavadero de autos", "category": 2, "group": "Servicios y comercios", "parts": ["Reflejo", "Tu próximo lavado", "Opciones de lavado", "Flotas de trabajo", "Lavado exterior", "Aspirado interior", "Limpieza de tapizados", "Contanos qué vehículo traés y si querés trabajar el interior, el exterior o ambos."], "pitch": "Decinos qué vehículo traés y si necesitás lavar el exterior, el interior o ambos.", "invitation": "Organicemos los lavados sin frenar tu actividad. Contanos cuántos vehículos son y con qué frecuencia vienen.", "action": "Reservar un lavado"},
 "celulares": {"label": "Reparación de celulares", "category": 2, "group": "Servicios y comercios", "parts": ["Pixel", "Revisamos tu celular", "Taller móvil", "Equipos de tu empresa", "Diagnóstico", "Cambio de pantalla", "Cambio de batería", "Indicá marca, modelo y qué falla notaste. Nunca nos envíes claves ni códigos de acceso."], "pitch": "Para empezar alcanza con la marca, el modelo y la falla que notaste. Nunca compartas tus claves.", "invitation": "Ordenamos la revisión por modelo y cantidad de equipos. Contanos cómo se distribuye tu flota de teléfonos.", "action": "Consultar al taller"},
 "artesanias": {"label": "Artesanías", "category": 3, "group": "Creatividad", "parts": ["Tierra", "Piezas hechas a mano", "Objetos del taller", "Recuerdos de tu fiesta", "Cuenco de cerámica", "Plato pintado", "Mini maceta", "Piezas para usar todos los días. Consultá colores, medidas y disponibilidad de la colección."], "pitch": "La mesa de todos los días también merece una pieza especial. Preguntá por los esmaltes disponibles.", "invitation": "Pequeñas piezas para que cada invitado se lleve un recuerdo. ¿Qué festejás y cuántas necesitás?", "action": "Conocer las piezas"},
 "crochet": {"label": "Tejidos y crochet", "category": 3, "group": "Creatividad", "parts": ["Hebra", "Un tejido para vos", "Tejidos del taller", "Tu primer amigurumi", "Bufanda tejida", "Bolso de algodón", "Muñeco a crochet", "Elegí un tejido y preguntá por las combinaciones de hilos y los plazos del taller."], "pitch": "Elegí el color y el largo de tu próxima bufanda. Te cuento qué hilos tengo en el taller.", "invitation": "Del dibujo al muñeco, punto por punto. Contame qué personaje querés y de qué colores lo imaginás.", "action": "Elegir mis hilos"},
 "velas": {"label": "Velas aromáticas", "category": 3, "group": "Creatividad", "parts": ["Lumbre", "Tu aroma favorito", "Colección de aromas", "Velas para tu boda", "Vela de vainilla", "Vela de cítricos", "Mini vela floral", "De los cítricos a las flores. Pedí la lista de aromas y tamaños disponibles para regalar."], "pitch": "¿Vainilla, flores o cítricos? Contanos dónde vas a encender la vela y elegí tu aroma.", "invitation": "Una luz para cada mesa o un recuerdo para cada invitado. ¿Cuántas velas preparamos y para qué fecha?", "action": "Elegir una vela"},
 "sublimacion": {"label": "Sublimación", "category": 3, "group": "Creatividad", "parts": ["Tinta", "Una taza con tu idea", "Objetos estampados", "Un kit para tu marca", "Taza personalizada", "Remera estampada", "Bolsa de tela", "Cada objeto tiene su formato. Consultá por cantidades, colores y tamaño de impresión."], "pitch": "Una frase, un dibujo o ese chiste que solo ustedes entienden. Contanos qué querés llevar a la taza.", "invitation": "Armemos un conjunto con tu identidad. ¿Qué objetos elegiste y cuántas unidades necesitás por diseño?", "action": "Personalizar mi taza"},
 "decoracion": {"label": "Decoración de eventos", "category": 3, "group": "Creatividad", "parts": ["Escena", "Tu rincón de fotos", "Ambientes de fiesta", "Un cumple temático", "Arco de globos", "Fondo para fotos", "Mesa principal", "Contanos dónde festejás y qué rincón te gustaría transformar. Te ayudamos a combinar los elementos."], "pitch": "Transformamos un rincón del salón en el lugar donde todos van a querer sacarse una foto.", "invitation": "Contanos cuál es el tema del cumple y cómo es el salón. A partir de ahí elegimos colores y fondos.", "action": "Imaginar mi rincón"},
 "costura": {"label": "Costura y arreglos", "category": 3, "group": "Creatividad", "parts": ["Dedal", "Ese jean que te gusta", "Arreglos de taller", "Vestidos a medida", "Dobladillo", "Cambio de cierre", "Ajuste de vestido", "¿Querés recuperar una prenda? Elegí el arreglo y coordiná una prueba en el taller."], "pitch": "Traé el jean con los zapatos que más usás. Marcamos juntos el largo del dobladillo.", "invitation": "Un vestido empieza con una buena charla. Contame el estilo que buscás y la fecha para organizar las pruebas.", "action": "Coordinar una prueba"},
 "indumentaria": {"label": "Ropa y accesorios", "category": 4, "group": "Ventas", "parts": ["Norte", "Tu look de temporada", "Prendas y accesorios", "Armá tu conjunto", "Camisa de lino", "Pantalón amplio", "Pañuelo estampado", "Combiná básicos con un toque de color. Pedí la tabla de medidas y los tonos disponibles."], "pitch": "Una camisa de lino, un pantalón amplio y un toque de color. Pedí las medidas de cada prenda.", "invitation": "Armemos un conjunto para esa ocasión. Contanos tu talle y qué prenda te gustaría usar como punto de partida.", "action": "Consultar mi talle"},
 "perfumeria": {"label": "Perfumería", "category": 4, "group": "Ventas", "parts": ["Estela", "Encontrá tu fragancia", "Familias de aromas", "Perfume para regalar", "Notas cítricas", "Aromas florales", "Fondo amaderado", "Contanos qué aromas solés usar y te mostramos opciones de la familia que más te guste."], "pitch": "Partí de un aroma que ya te guste y descubrí otras notas de la misma familia.", "invitation": "¿Flores, madera o cítricos? Contanos qué suele usar esa persona y cuánto querés gastar.", "action": "Explorar aromas"},
 "cosmetica": {"label": "Cosmética", "category": 4, "group": "Ventas", "parts": ["Nube", "Tu básico de todos los días", "Neceseres de color", "Armá tu kit de viaje", "Bálsamo labial", "Rubor en crema", "Máscara de pestañas", "Elegí tus favoritos y consultá los tonos disponibles antes de armar el neceser."], "pitch": "Un toque de color para llevar en la cartera. Preguntá por los tonos de bálsamo disponibles.", "invitation": "Pocas piezas para viajar liviana. Contanos qué productos usás siempre y cuáles son tus tonos favoritos.", "action": "Ver los tonos"},
 "regalos": {"label": "Regalos personalizados", "category": 4, "group": "Ventas", "parts": ["Detalle", "Una caja con nombre", "Regalos por ocasión", "Bienvenida a tu equipo", "Caja de cumpleaños", "Set de aniversario", "Kit de bienvenida", "Contanos qué celebrás y con qué presupuesto. Elegimos juntos el contenido de cada caja."], "pitch": "Elegí una caja, sumale su nombre y escribí la dedicatoria que va a encontrar al abrirla.", "invitation": "Una bienvenida para el primer día de trabajo. ¿Cuántas personas se suman y cuándo necesitás los kits?", "action": "Armar mi regalo"},
 "floristeria": {"label": "Floristería", "category": 4, "group": "Ventas", "parts": ["Amapola", "Flores para hoy", "Ramos de estación", "Flores para tu boda", "Ramo silvestre", "Centro de mesa", "Ramo de novia", "Las flores cambian con la temporada. Preguntá por los colores y variedades de esta semana."], "pitch": "Cada mañana cambia la mesa del taller. Preguntá qué flores llegaron hoy y elegí una gama de colores.", "invitation": "Del ramo a los centros de mesa, partimos de las flores de estación. ¿Qué colores imaginás para la boda?", "action": "Encargar un ramo"},
 "tienda-mascotas": {"label": "Tienda de mascotas", "category": 4, "group": "Ventas", "parts": ["Huella", "El pedido de tu mascota", "Paseo, juego y descanso", "Llega un cachorro", "Correa regulable", "Juguete de cuerda", "Cama acolchada", "Para jugar, descansar o salir a pasear. Consultá las medidas antes de elegir el accesorio."], "pitch": "Prepará el próximo paseo. Contanos cuánto mide tu mascota y vemos las correas disponibles.", "invitation": "¿Un nuevo integrante en casa? Contanos su tamaño y qué cosas ya tenés para preparar su llegada.", "action": "Consultar medidas"},
 "calzado": {"label": "Venta de calzado", "category": 4, "group": "Ventas", "parts": ["Paso", "Encontrá tu talle", "Pares de temporada", "Calzado para tu evento", "Zapatilla urbana", "Bota corta", "Sandalia de fiesta", "Preguntá por el largo de la plantilla y los colores disponibles en tu número."], "pitch": "Pasame el largo de tu pie en centímetros y consultamos la tabla de ese modelo.", "invitation": "Busquemos el par que complete tu conjunto. Decinos el color que te gusta y el talle que usás.", "action": "Preguntar por mi número"},
 "fotografia": {"label": "Fotografía", "category": 5, "group": "Profesionales", "parts": ["Luz Sur", "Tu retrato profesional", "Sesiones de autor", "La historia de tu boda", "Retrato en estudio", "Fotos de producto", "Cobertura de bodas", "Elegí el tipo de sesión y consultá cuántas fotos incluye y en qué formato las entregamos."], "pitch": "¿Tu perfil profesional necesita una foto nueva? Contame dónde vas a usarla y elegimos el encuadre.", "invitation": "Desde los preparativos hasta la pista. Contanos dónde es la ceremonia y qué momentos querés guardar.", "action": "Reservar mi retrato"},
 "inmobiliarias": {"label": "Inmobiliarias", "category": 5, "group": "Profesionales", "parts": ["Umbral", "Conocé tu próxima casa", "Propiedades por tipo", "Publicá tu propiedad", "Departamento en alquiler", "Casa en venta", "Local comercial", "Decinos si buscás alquilar o comprar, en qué zona y con cuántos ambientes."], "pitch": "Contanos qué barrio te interesa, cuántos ambientes buscás y si preferís comprar o alquilar.", "invitation": "Cada propiedad tiene un punto fuerte. Contanos qué querés publicar y en qué zona está.", "action": "Consultar visitas"},
 "clases": {"label": "Profesores particulares", "category": 5, "group": "Profesionales", "parts": ["Margen", "Una clase de apoyo", "Materias y niveles", "Prepará tu próximo final", "Matemática secundaria", "Apoyo en física", "Preparación de exámenes", "Traé el tema que te cuesta y la fecha de tu próxima evaluación. Organizamos la clase a partir de eso."], "pitch": "Traé ese ejercicio que no termina de salir. Lo trabajamos paso a paso y después probás uno parecido.", "invitation": "Ordenemos el programa de la materia y repartamos los temas hasta la fecha de tu final.", "action": "Pedir una clase"},
 "entrenadores": {"label": "Entrenadores personales", "category": 5, "group": "Profesionales", "parts": ["Pulso", "Tu primera entrevista", "Formas de entrenar", "Entrená con tu grupo", "Sesión individual", "Clase de grupo", "Seguimiento a distancia", "Compará las modalidades y consultá cómo organizamos las sesiones durante la semana."], "pitch": "Empecemos por tu objetivo, tus horarios y la forma en que te gusta entrenar.", "invitation": "Organicen un horario en común. Contame cuántos son y dónde les gustaría entrenar.", "action": "Coordinar una charla"},
 "paseadores": {"label": "Paseadores de perros", "category": 5, "group": "Profesionales", "parts": ["Ronda", "Un primer paseo", "Paseos por el barrio", "Una rutina semanal", "Paseo individual", "Paseo compartido", "Abono semanal", "Contanos por qué barrio pasean y a qué hora suelen salir. Consultá los recorridos y cupos."], "pitch": "Antes de salir damos una vuelta juntos para conocer el ritmo y las costumbres de tu perro.", "invitation": "El mismo barrio, una rutina pensada para ustedes. ¿Qué días y horarios necesitan cubrir?", "action": "Pedir un primer paseo"},
 "eventos": {"label": "Organización de eventos", "category": 5, "group": "Profesionales", "parts": ["Trama", "Tu primera reunión", "Cada detalle cuenta", "Una fiesta de fin de año", "Planificación integral", "Gestión de proveedores", "Coordinación del día", "Desde el primer presupuesto hasta el día de la fiesta. Elegí en qué etapa querés que te acompañemos."], "pitch": "Contanos qué festejás y qué parte de la organización querés dejar en nuestras manos.", "invitation": "Una noche para celebrar el año en equipo. ¿Cuántas personas esperan y en qué mes quieren reunirse?", "action": "Agendar una reunión"}};
const designs=['Estudio','Catálogo','Invitación'];
const description=['Presentá una propuesta y llevá la consulta directamente a WhatsApp.','Mostrá tres opciones para que tus clientes puedan elegir antes de escribirte.','Destacá un pedido especial y explicá qué datos necesitás para prepararlo.'];
const collections=[
 ['Coral y marfil','#fff1d9','#46192d','#9d183c','#ff8462'],
 ['Azul Klein y manteca','#182687','#fff6da','#ffdc56','#fa8467'],
 ['Malva y bordó','#4b1633','#ffe8d9','#ffd89e','#c970a2'],
 ['Tomate y albahaca','#fff2c8','#143d2f','#ad271f','#ffa03d'],
 ['Cedro y lima','#11392f','#fff8cf','#e3fa73','#66ad87'],
 ['Índigo y lavanda','#241844','#fff0e9','#d6bdff','#8776ed'],
 ['Romero y rosa','#fee0df','#163529','#0c5139','#75ab83'],
 ['Tinta y naranja','#16161e','#fdf8e3','#ff995e','#ee562a'],
 ['Pistacho y uva','#e0f598','#2a153c','#511371','#b69de7'],
 ['Cielo y cobalto','#d4eefe','#162450','#163497','#58b5f7'],
 ['Canela y durazno','#4b200c','#ffe7ca','#ffbd75','#e97841'],
 ['Cereza y vainilla','#911b30','#ffefcc','#ffdf81','#ec7e84'],
 ['Lila y café','#e7d5ff','#411421','#781747','#ef8bbb'],
 ['Petróleo y aqua','#083543','#e1ffed','#aafbc6','#23b2b1'],
 ['Nieve y rojo','#fff8f1','#27171d','#b52038','#eb505c'],
 ['Duna y nogal','#ffdda4','#42240e','#713020','#e69759'],
 ['Eucalipto y crema','#d0f4e3','#133b32','#245533','#63a77b'],
 ['Azafrán y tinta','#ffd749','#151a23','#18245d','#f0893d']
];
const palettes=collections.map(row=>row.slice(1));
$('color').replaceChildren(...collections.map(([label])=>new Option(label)));
const themes={
 salon:['Portada','Pasarela','Ceremonia'],bistro:['De la casa','Carta','Banquete'],
 utility:['En foco','Directorio','Proyecto'],atelier:['Colección','Vitrina','Dedicatoria']
};
function theme(id){
 const n=catalog[id].category;
 if(['podologia','entrenadores','clases','inmobiliarias'].includes(id))return 'utility';
 if(['fotografia','eventos','masajes','estetica-facial','floristeria'].includes(id))return 'atelier';
 if(['indumentaria','calzado','perfumeria'].includes(id))return 'salon';
 return ['salon','bistro','utility','atelier','atelier','salon'][n];
}
const initialColors=[
 [0,1,6],[9,13,16],[12,7,2],[6,2,0],[14,11,5],[7,17,10],[16,4,15],[6,12,4],[9,5,16],
 [12,11,0],[3,4,10],[3,11,9],[4,15,2],[11,3,17],[15,10,6],[16,4,17],
 [9,13,8],[17,7,1],[1,17,7],[9,1,13],[4,8,16],[13,7,9],[5,8,1],
 [15,10,16],[12,2,8],[10,6,0],[17,1,5],[0,12,11],[9,2,6],
 [14,7,8],[5,15,2],[6,11,12],[0,8,1],[6,4,12],[17,13,3],[8,7,14],
 [7,14,10],[16,13,15],[1,17,9],[8,7,13],[3,9,4],[2,11,0]
];
const defaultStyle=Object.fromEntries(Object.keys(catalog).map((id,i)=>[id,initialColors[i]]));
const labels={name:'Nombre del negocio',sector:'Rubro o especialidad',title:'Título principal',intro:'Texto de presentación',one:'Primera opción',two:'Segunda opción',three:'Tercera opción',where:'Zona, horario o modalidad',cta:'Texto del botón',phone:'WhatsApp con código de país',ig:'Instagram sin @ (opcional)'};
const limit={name:48,sector:55,title:78,intro:240,one:76,two:76,three:76,where:90,cta:40,phone:24,ig:30};
let state,dirty=false,timer,reading=false;
function example(id,k){
 const {label,parts:p,pitch,invitation,action}=catalog[id];
 const color=defaultStyle[id][k];
 return {id,k,color,photo:'',name:p[0],sector:label,title:p[k+1],
 intro:[pitch,p[7],invitation][k],
 one:p[4],two:p[5],three:p[6],where:'Atención por WhatsApp',cta:[action,'Consultar opciones','Pedir una propuesta'][k],phone:'',ig:''};
}
const pageCSS=`
*{box-sizing:border-box}body{margin:0}
.sheet{container-type:inline-size;overflow-wrap:anywhere;isolation:isolate;background:var(--bg);color:var(--ink);font:2cqw/1.3 Arial,sans-serif;text-align:left}
.sheet *{margin:0;box-sizing:border-box;min-width:0}
.sheet .top,.sheet .foot{width:100%;border:0;color:inherit;display:flex;align-items:center;justify-content:space-between;gap:3cqw;padding:2.2cqw 4cqw;font-size:1.55cqw}
.sheet .top{border-bottom:.14cqw solid}
.sheet .name{display:flex;align-items:center;gap:1cqw;font:bold 3.9cqw/.98 Georgia,serif;letter-spacing:-.19cqw}
.sheet .name:before{content:'✳';font:3.3cqw Arial;color:var(--accent)}
.sheet .sector{text-transform:uppercase;letter-spacing:.28cqw;text-align:right;font:bold 1.42cqw/1.3 'Courier New',monospace;max-width:49%}
.sheet .hero{position:relative;display:grid;grid-template-columns:52% 48%;align-items:stretch}
.sheet .copy{padding:5cqw 4cqw;align-self:center}
.sheet .headline{font:normal 7.25cqw/.96 Georgia,serif;letter-spacing:-.37cqw;text-wrap:balance}
.sheet .intro{color:inherit;font:2.04cqw/1.4 Arial,sans-serif;margin:2.6cqw 0;white-space:pre-line}
.sheet .contact{display:inline-block;background:var(--accent);color:var(--bg);padding:1.7cqw 2.45cqw;font:bold 1.84cqw Arial;letter-spacing:normal;border-radius:20cqw;text-decoration:none}
.sheet a:hover{text-decoration:underline}
.sheet .art{position:relative;overflow:hidden;background:var(--pop);display:grid;place-items:center;isolation:isolate;min-height:44cqw}
.sheet .art svg{width:100%;display:block}
.sheet .art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sheet .options{list-style:none;padding:2.3cqw 4cqw;display:flex;gap:2cqw;border-block:.14cqw solid;font-size:1.97cqw}
.sheet li{flex:1}
.sheet li small{color:var(--accent);font:bold 1.4cqw monospace;margin-right:1cqw}
.sheet .foot a{color:inherit;text-decoration:underline;font-weight:bold}
.sheet .foot>*{max-width:65%}
.sheet .foot{font:1.5cqw monospace}
.sheet .art:before{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(90deg,transparent 0 3cqw,var(--bg) 3cqw 3.25cqw);opacity:.4}
.sheet.d0 .options{background:var(--ink);color:var(--bg);border:none}
.sheet.d0 li small{color:inherit}
.sheet.d0 .headline:first-line{font-style:italic}
.sheet.d1 .name,.sheet.d1 .headline{font-family:Arial,sans-serif;font-weight:1000;text-transform:uppercase}
.sheet.d1 .headline{font-size:5.7cqw;line-height:.96;letter-spacing:-.33cqw}
.sheet.d1 .name:before{content:"◆";font-size:2cqw}
.sheet.d1 .hero{grid-template-columns:43% 57%;grid-template-rows:auto 1fr}
.sheet.d1 .art{grid-area:1/1/3;min-height:51cqw}
.sheet.d1 .art:before{background:radial-gradient(var(--ink) 12%,transparent 14%) 0 0/1.9cqw 1.9cqw;opacity:.46}
.sheet.d1 .copy{padding:3.4cqw 4cqw 2.4cqw}
.sheet.d1 .intro{margin:1.75cqw 0}
.sheet.d1 .contact{border-radius:0}
.sheet.d1 .options{display:block;padding:0 4cqw 2cqw;border:0}
.sheet.d1 li{font-size:2.18cqw;font-weight:bold;padding:1.45cqw 0;border-top:.14cqw solid}
.sheet.d1 li:after{content:"✳";float:right;color:var(--accent)}
.sheet.d1 .foot{background:var(--accent);color:var(--bg)}
.sheet.d2 .top{justify-content:center;flex-direction:column;gap:1.1cqw;padding:3.2cqw 2cqw;border:none}
.sheet.d2 .name:before,.sheet.d2 small{display:none}
.sheet.d2 .sector{text-align:center}
.sheet.d2 .hero{text-align:center;display:flex;flex-direction:column;position:relative;isolation:isolate;padding:4cqw 18cqw;overflow:hidden}
.sheet.d2 .copy{padding:4cqw;background:var(--bg);border:.22cqw solid var(--accent);outline:.13cqw solid var(--accent);outline-offset:-1.1cqw;border-radius:13cqw 1cqw}
.sheet.d2 .art{position:absolute;inset:0;z-index:-1;min-height:0;display:flex;justify-content:space-between}
.sheet.d2 .art:before{background:repeating-linear-gradient(-40deg,transparent 0 2cqw,var(--bg) 2cqw 2.3cqw);opacity:.52}
.sheet.d2 .art svg{width:35%;flex-shrink:0;margin-inline:-9%}
.sheet.d2 .art svg+svg{transform:rotate(15deg)}
.sheet.d2 .headline{font-style:italic;font-size:7.6cqw;letter-spacing:-.35cqw}
.sheet.d2 .intro{max-width:49cqw;margin:2.4cqw auto}
.sheet.d2 .contact{border-radius:.5cqw}
.sheet.d2 .options{text-align:center;font:italic 2.28cqw Georgia,serif;border-top:0}
.sheet.d2 li+li{border-left:.12cqw solid;padding-left:1cqw}
.sheet.d2.photo .hero{padding:5cqw 44cqw 5cqw 4cqw}
.sheet.d2.photo .art img{width:56%;left:auto}
.sheet.d2.photo .headline{font-size:6.5cqw}
.sheet.bistro .top{border:0;border-bottom:1.8cqw solid transparent;border-image:repeating-linear-gradient(90deg,var(--accent) 0 3cqw,var(--bg) 3cqw 6cqw) 10}
.sheet.bistro .name{font-style:italic;font-size:4.7cqw}
.sheet.bistro.d0 .hero{grid-template-columns:45% 55%;padding:3cqw;align-items:center}
.sheet.bistro.d0 .art{order:-1;border-radius:50% 50% 2cqw 2cqw}
.sheet.bistro.d0 .copy{padding:2cqw 2cqw 2cqw 4cqw}
.sheet.bistro.d0 .headline{font-weight:bold;font-size:7cqw;transform:rotate(-4deg);margin-bottom:4cqw}
.sheet.bistro.d1 .hero{grid-template-columns:57% 43%}
.sheet.bistro.d1 .art{grid-area:1/2/3}
.sheet.bistro.d1 .headline{font-family:Georgia,serif;text-transform:none;font-style:italic;font-size:7.2cqw}
.sheet.bistro.d1 li{border-top:.25cqw dashed}
.sheet.bistro.d1 .contact{border-radius:9cqw}
.sheet.bistro.d2 .copy{border-radius:0;border-style:dashed}
.sheet.bistro.d2 .name:after{content:"✹";color:var(--accent)}
.sheet.bistro.d2 .headline{font-style:normal;font-weight:bold}
.sheet.utility .name,.sheet.utility .headline{font-family:Arial,sans-serif;font-weight:900}
.sheet.utility .top{background:var(--ink);color:var(--bg);border:0}
.sheet.utility .name:before{color:inherit;content:"✚"}
.sheet.utility.d0 .hero{grid-template-columns:58% 42%}
.sheet.utility.d0 .art{margin:3cqw 3cqw 3cqw 0;min-height:0;border-radius:2cqw}
.sheet.utility.d0 .headline:first-line{font-style:normal;color:var(--accent)}
.sheet.utility.d0 .contact{border-radius:1cqw}
.sheet.utility.d1 .hero{grid-template-columns:60% 40%}
.sheet.utility.d1 .art{grid-area:1/2;min-height:33cqw}
.sheet.utility.d1 .options{grid-column:1/3;display:flex;padding:2cqw 4cqw}
.sheet.utility.d1 li{font-size:2.15cqw;border:0;border-left:.38cqw solid var(--accent);padding:0 1.6cqw}
.sheet.utility.d1 li:after{display:none}
.sheet.utility.d2 .hero{padding:4cqw;display:grid;grid-template-columns:58% 42%;text-align:left;background:var(--pop)}
.sheet.utility.d2 .copy{border-radius:0;outline:none;border:none}
.sheet.utility.d2 .art{position:relative;min-height:38cqw}
.sheet.utility.d2 .art svg{width:100%;margin:0}
.sheet.utility.d2 .art svg+svg{display:none}
.sheet.utility.d2 .headline{font-size:6.2cqw;font-style:normal}
.sheet.utility.d2 .art img{width:100%}
.sheet.atelier .name{letter-spacing:.38cqw;text-transform:uppercase;font:2.8cqw Georgia,serif}
.sheet.atelier .top{border:0}
.sheet.atelier.d0 .hero{padding:1cqw 4cqw 4cqw;grid-template-columns:44% 56%;text-align:center}
.sheet.atelier.d0 .art{order:-1;border-radius:45% 45% 0 0}
.sheet.atelier.d0 .options{background:var(--accent);font-family:Georgia,serif;text-align:center}
.sheet.atelier.d1 .art{margin:2cqw;min-height:36cqw;border-radius:22cqw}
.sheet.atelier.d1 .headline{font-family:Georgia,serif;font-weight:400;text-transform:none;font-size:6.6cqw}
.sheet.atelier.d2 .copy{border-radius:50% 50% 0 0;padding-top:8cqw}
.sheet.atelier.d2 .hero{padding-bottom:0}
.sheet.atelier.d2 .headline{font-size:6.6cqw}
.sheet.atelier.d2 .options{background:var(--ink);color:var(--bg)}
.sheet.atelier.d2 li+li{border:0}
.sheet.atelier.d2 .contact{border-radius:12cqw}
@container(max-width:650px){
.sheet.mobile .top,.sheet.mobile .foot{font-size:3.65cqw;flex-wrap:wrap;padding:5cqw}
.sheet.mobile .name{font-size:6.4cqw}
.sheet.mobile .sector{font-size:3.2cqw}
.sheet.mobile .hero{display:flex;flex-direction:column;padding:0;align-items:stretch}
.sheet.mobile .copy{padding:8cqw 5cqw}
.sheet.mobile .headline{font-size:11cqw}
.sheet.mobile .intro{font-size:4.7cqw;max-width:none;margin:5cqw 0}
.sheet.mobile .contact{padding:3.8cqw 5cqw;font-size:4.4cqw}
.sheet.mobile .art{height:67cqw;min-height:0;margin:0;border-radius:0;position:relative;order:0}
.sheet.mobile .art svg{height:65cqw;width:100%;margin:0}
.sheet.mobile .art svg+svg{display:none}
.sheet.mobile .art img{width:100%}
.sheet.mobile.d2 .hero{padding:3cqw;background:var(--pop)}
.sheet.mobile.d2 .copy{border-radius:3cqw;width:100%}
.sheet.mobile.d2 .art{height:53cqw}
.sheet.mobile.d2 .art svg{height:51cqw}
.sheet.mobile .options{display:grid;grid-template-columns:1fr;font-size:4.6cqw;padding:5cqw}
.sheet.mobile li{font-size:4.6cqw;border:0;padding:2cqw}
.sheet.mobile li small{font-size:3.4cqw}
.sheet.mobile li+li{border-left:0}
}
.sheet .hero{width:100%;margin:0}
.sheet.salon.d2 .hero{display:grid;grid-template-columns:42% 58%;padding:0;text-align:left;background:var(--pop)}
.sheet.salon.d2 .art{position:relative;min-height:43cqw}
.sheet.salon.d2 .art svg{width:100%;margin:0}
.sheet.salon.d2 .art img{width:100%}
.sheet.salon.d2 .art svg+svg{display:none}
.sheet.salon.d2 .copy{order:1;border:0;outline:none;border-radius:20cqw 0 0 0;padding:8cqw 4cqw 6cqw 8cqw;min-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:start}
.sheet.salon.d2 .intro{margin:2cqw 0}
.sheet.salon.d2 .art:before{display:none}
.sheet.salon.d2 .top{flex-direction:row;justify-content:space-between;padding:2cqw 4cqw}
.sheet.salon.d2 .name{font-style:italic}
.sheet.atelier.d2 .hero{padding:3cqw 7cqw;display:grid;grid-template-columns:60% 40%;align-items:center;background:var(--pop);text-align:left}
.sheet.atelier.d2 .copy{border:0;border-radius:0;outline:0;padding:5cqw;transform:rotate(-2deg);box-shadow:.8cqw .8cqw 0 var(--ink)}
.sheet.atelier.d2 .art{position:relative;min-height:42cqw}
.sheet.atelier.d2 .art:before,.sheet.atelier.d2 .art svg+svg{display:none}
.sheet.atelier.d2 .art svg{width:100%;margin:0}
.sheet.atelier.d2 .art img{width:95%;border:.7cqw solid var(--bg)}
.sheet.atelier.d2 .top{background:var(--pop);color:#1b1129;flex-direction:row;justify-content:space-between;padding:2cqw 4cqw}
.sheet.bistro.d2:not(.photo) .hero{padding:4cqw 22cqw}
.sheet.bistro.d2 .art svg{width:22%;margin:0}
.sheet.bistro.d2 .art:before{background:conic-gradient(var(--bg) 25%,transparent 0 50%,var(--bg) 0 75%,transparent 0) 0 0/5cqw 5cqw;opacity:.24}
.sheet.bistro.d2 .headline{font-size:6.35cqw}
.sheet.bistro.d0 .art:before,.sheet.atelier.d0 .art:before,.sheet.utility.d0 .art:before{display:none}
.sheet.utility.d0 .art{transform:rotate(3deg)}
.sheet.utility.d1 .art:before{background:repeating-linear-gradient(130deg,var(--ink) 0 1cqw,transparent 1cqw 3cqw);opacity:.2}
.sheet.utility.d1 .art svg{width:88%}
.sheet.atelier.d1 .art:before{background:none}
.sheet.atelier.d1 .hero{grid-template-columns:50% 50%}
.sheet.atelier.d1 .options{font-family:Georgia,serif}
.sheet.atelier.d1 li:after{content:"✧"}
.sheet.atelier.d0 .art{border-radius:0;outline:1px solid var(--bg);outline-offset:-1.6cqw}
.sheet.atelier.d0 .art svg{width:94%}
.sheet.atelier.d0 .contact{border-radius:0}
.sheet.bistro.d1 .art:before{background:repeating-linear-gradient(45deg,transparent 0 2cqw,var(--bg) 2cqw 2.4cqw)}
.sheet.bistro.d1 .art svg{transform:rotate(12deg)}
.sheet.utility.d2 .name,.sheet.utility.d2 .headline{letter-spacing:-.25cqw}
.sheet.utility.d2 .top{flex-direction:row;justify-content:space-between;padding-inline:4cqw}
.sheet .art svg{max-height:63cqw}
.sheet .art svg path,.sheet .art svg rect,.sheet .art svg ellipse{vector-effect:none}
@container(max-width:650px){
.sheet.mobile.d2 .hero,.sheet.mobile.bistro.d2:not(.photo) .hero{padding:3cqw;display:flex}
.sheet.mobile.d2 .art svg{width:100%}
.sheet.mobile.d2 .copy{transform:none;min-height:auto;box-shadow:none;padding:7cqw 5cqw;order:0}
.sheet.mobile .art{transform:none}
.sheet.mobile .top .name{font-size:6cqw}
.sheet.mobile .hero .art img{width:100%}
.sheet.mobile .hero .copy .headline{font-size:10cqw}
.sheet.mobile .art svg{max-height:62cqw}
.sheet.mobile .hero .copy .intro{margin:4cqw 0}
}
`;
const style=document.createElement('style');
style.textContent=pageCSS.replace('*{box-sizing:border-box}body{margin:0}','');
document.head.append(style);
function illustration(id,k) {
 const A='var(--accent)',B='var(--bg)',I='var(--ink)',P='var(--pop)',D='#231527',W='#fff7e2',H='#ff9765',R='#e64239',L='#fcd143',G='#135746',T='#f9b9cf',U='#304ecc';
 const path=(d,c=D)=>`<path fill="${c}" d="${d}"/>`;
 const stroke=(d,c=D,w=4)=>`<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
 const oval=(x,y,r,c=D,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`;
 const rect=(x,y,w,h,c=D,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const tr=(obj,x=0,y=0,s=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${obj}</g>`;
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const sun=(x,y,s,c)=>tr(path('M0 -48 Q4 -3 39 0 Q4 3 0 48 Q-4 3 -39 0 Q-4 -3 0 -48',c),x,y,s);
 const bloom=(x,y,s,c,m=L)=>tr(repeat(8,i=>tr(oval(0,-29,16,c,28),0,0,1,i*45))+oval(0,0,16,m),x,y,s);
 const leaf=path('M0 0Q-42 -52 5 -96Q42 -52 0 0',G)+stroke('M0 0L4 -65',W,2);
 const eye=path('M-42 0 Q-4 -40 42 0Q0 38 -42 0',W)+oval(0,0,17)+oval(5,-6,5,W)+stroke('M-42 0Q-10 -40 42 0L53 -11',D,6);
 const lips=path('M-36 0 Q-8 -14 0 -7 Q8 -15 36 0 Q0 37 -36 0',R)+stroke('M-28 0 Q0 7 28 0',D,2);
 const hair=path('M-152 143C-182 60 -109 32 -135 -38 C-163 -156 22 -216 81 -129C166 -159 134 -27 148 12Q204 125 86 137Z');
 const face=hair+path('M-52 -86 Q-38 -18 -99 1 Q-78 77 -30 80 L-34 110 L-109 143 Q-52 206 112 146 L47 105 L42 51 Q86 33 88 -18 Q-16 -23 -52 -86',H)+oval(85,1,16,H,22)+tr(eye,-48,0,.68)+tr(eye,24,-7,.67)+stroke('M-12 0l-7 32 12 -3',D,3)+tr(lips,-3,44,.68,-8)+oval(90,22,10,L)+oval(90,49,12,W,22)+path('M-129 160L-55 119Q10 179 56 113L129 154Q-20 203 -129 160',R)+repeat(4,n=>stroke(`M${-93+n*10} -83 Q-120 -20 -99 20T${-148+n*8} 102`,R,3));
 const scissors=repeat(2,n=>tr(oval(0,93,37,D,47)+oval(0,93,23,W,30)+path('M-9 68L-9 -155Q25 -139 7 68Z'),0,0,1,n?28:-28))+oval(0,0,9,L);
 const comb=rect(-42,-130,20,260,D,8)+repeat(18,i=>rect(-29,-130+i*14,75,7,D,3));
 const bottle=(c=R)=>rect(-39,-134,78,98,D,8)+rect(-79,-51,158,182,c,29)+rect(-58,-26,116,112,W,10)+bloom(0,29,.76,c,D)+stroke('M-25 -117V-70',W,3);
 const loaf=oval(0,6,169,D,101)+oval(0,-2,164,'#c35c1a',97)+oval(0,-17,153,L,79)+repeat(5,i=>tr(path('M-10 65Q-45 -5 10 -65Q30 10 -10 65','#a64b18'),i*50-100,-17,1-Math.abs(i-2)*.14,20))+repeat(17,i=>oval(Math.sin(i*8)*131,Math.cos(i*13)*36-21,3,W,5));
 const steam=repeat(3,i=>stroke(`M${i*35-35} -65 q20 -18 0 -34t3 -32`,D,7));
 const bowl=path('M-149 -32H149Q140 100 0 112Q-140 100 -149 -32',U)+oval(0,-32,149,W,34)+oval(0,-32,133,H,25)+repeat(12,i=>oval(105*Math.sin(i*9),-30+12*Math.cos(i*4),8,i%2?G:R,5))+stroke('M-59 110H59',D,12);
 const cake=rect(-116,-23,232,146,R,9)+repeat(2,n=>rect(-116,16+51*n,232,21,L))+rect(-116,-42,232,53,W,9)+repeat(7,n=>oval(-99+33*n,5,17,W,n%2?36:20))+repeat(3,n=>oval(n*64-64,-62,21,R)+stroke(`M${n*64-64} -72q-10 -30 20 -38`,G,5))+rect(-145,123,290,13,D,6);
 const pot=rect(-99,-18,198,33,R,6)+path('M-86 15H86L58 140H-58Z','#d45723')+bloom(0,71,.73,L);
 const floral=repeat(5,i=>tr(leaf,0,56,1.8,i*29-58))+bloom(-74,-52,1.12,R)+bloom(63,-86,1.45,T,D)+bloom(68,22,.95,W)+bloom(-9,-7,1.05,L,R);
 const house=rect(-116,-46,232,182,W)+path('M-159 -33L0 -156L159 -33Z',R)+rect(-78,14,66,122,U,3)+rect(17,-4,69,67,H)+stroke('M52 -4v67 M17 30h68',W,6)+stroke('M-148 138H148',D,8);
 const car=path('M-165 61V4Q-161 -46 -104 -43L-58 -106H64L113 -41Q171 -19 166 62Z',R)+path('M-82 -39L-48 -90H55L87 -39Z',W)+rect(-3,-96,9,65)+repeat(2,i=>oval(i*194-97,61,43)+oval(i*194-97,61,20,L))+oval(136,-3,17,W);
 const phone=rect(-90,-155,180,310,D,25)+rect(-79,-142,158,282,U,17)+rect(-38,-139,76,15,D,7)+stroke('M-62 -85L4 -19L-19 18L23 38L14 95M4 -19L44 -31L74 -4',W,5)+rect(-23,121,46,5,W);
 const cup=stroke('M91 -35C202 -58 166 69 83 63',R,25)+path('M-115 -53H114Q110 109 0 109Q-111 109 -115 -53',R)+oval(0,-54,115,W,23)+oval(0,-53,101,D,16)+bloom(0,29,.86,W,L)+oval(0,114,147,D,8);
 const camera=rect(-143,-85,286,187,D,21)+rect(-67,-117,110,49,D,14)+rect(-143,-63,286,39,W)+oval(0,19,88,D)+oval(0,19,75,U)+oval(0,19,58,D)+oval(-19,0,23,W)+oval(105,-43,12,R);
 const pet=oval(-86,-44,50,D,100)+oval(86,-44,50,D,100)+oval(0,0,104,'#ce7035',113)+oval(0,44,65,W,68)+oval(0,13,28,D,20)+oval(-45,-28,11)+oval(45,-28,11)+rect(-19,60,38,64,R,17)+stroke('M-35 45Q0 85 35 45',D,7);
 const box=rect(-108,-45,216,173,R,4)+rect(-128,-64,256,50,L,7)+rect(-18,-65,36,193,T)+stroke('M0 -64C-161 -73 -78 -200 0 -64C142 -66 83 -211 0 -64',T,23);
 const shoe=path('M-154 61L-127 -80L-75 -60Q-38 -42 -11 -104L65 -8Q150 -18 158 57Z',U)+path('M-155 52Q0 81 158 33V73H-155Z',W)+repeat(4,i=>stroke(`M${i*17-19} ${i*18-66}l38 -12`,W,8))+path('M-117 -9L-3 29L-91 22Z',L);
 const yarn=oval(0,0,123,R)+repeat(7,i=>stroke(`M${-111+i*13} ${52+i*11}Q-30 ${-73+i*12} ${86+i*6} ${-85+15*i}`,T,7))+stroke('M0 119Q85 167 98 110T165 91',R,7);
 const tool=path('M-22 0V-39A75 75 0 1 1 23 -39V138H-22Z',L)+oval(0,-101,36,D)+rect(15,83,60,21,L)+rect(15,119,45,19,L);
 const book=path('M0 -84Q-64 -128 -148 -105V91Q-45 75 0 126Q54 77 148 91V-105Q70 -122 0 -84',W)+stroke('M0 -84V126',R,6)+repeat(5,i=>stroke(`M-119 ${-59+i*29}l85 12M32 ${-44+i*29}l84 -13`,D,4));
 const candle=rect(-84,-27,168,173,W,12)+oval(0,-25,84,T,14)+stroke('M0 -22v-40',D,5)+path('M0 -40Q-63 -58 2 -150Q55 -50 0 -40',R)+bloom(0,62,.94,L);
 const motifs={
  peluqueria:[face+sun(113,-97,.74,W),tr(scissors,-28,0,1,-17)+tr(comb,114,1,.92,14),face+bloom(78,-94,.91,W)+bloom(119,-41,.53,T)],
  podologia:oval(-14,38,70,D,113)+repeat(5,i=>oval(-73+i*38,-79-Math.sin(i*.75)*30,24-i*2,D))+bloom(-18,20,.73,W),
  manicura:repeat(4,i=>tr(rect(-27,-110,54,220,H,27)+rect(-20,-105,40,82,[R,T,U,R][i],18)+sun(0,-68,.36,W),i*62-94,Math.abs(i-2)*29,1,6)),
  pestanas:tr(eye,0,10,2.77,-9)+repeat(7,i=>tr(stroke('M0 0l0 -37',D,7),-95+i*32,-22-23*Math.sin(i*.48),1,i*13-40)),
  maquillaje:tr(lips,0,-12,4.2,-11)+sun(81,-46,.48,W),
  barberia:tr(scissors,54,0,1,19)+tr(comb,-102,11,.94,-21),
  masajes:oval(0,104,144,D,47)+oval(-7,21,114,G,42)+oval(12,-52,76,W,32)+tr(leaf,0,-77,1.13,52),
  'estetica-facial':face+bloom(-95,-74,1.03,W),depilacion:tr(leaf,10,139,3,15)+sun(-91,-33,1.1,W),
  reposteria:cake,'comidas-caseras':bowl+steam,panaderia:[tr(loaf,0,0,1,-27),tr(loaf,5,-69,.78,8)+tr(loaf,-11,75,.82,-9),tr(cup,-40,-10,.83)+tr(loaf,32,89,.63,-8)],
  catering:oval(0,-103,19,D)+path('M-143 50A143 143 0 0 1 143 50Z',L)+stroke('M-167 64H167',D,14)+stroke('M-44 -52Q-94 -24 -103 25',W,11),
  pizzeria:oval(0,0,152,'#b4561c')+oval(0,0,134,L)+repeat(8,i=>tr(oval(0,-98,26,R)+oval(39,-62,10,G,19),0,0,1,i*45))+oval(0,0,30,R),
  cafeteria:cup+steam,viandas:bowl+tr(leaf,-40,-49,1.25,-42)+tr(leaf,-27,-46,1.24,29)+oval(68,-66,40,W)+oval(68,-65,24,L),
  limpieza:tr(bottle(),-16,15,.93,-15)+sun(113,-94,1,W)+sun(153,-31,.4,W),
  cerrajeria:tr(tool,0,0,.93,38),
  electricidad:path('M38 -177L-131 27H-19L-63 174L135 -37H27Z',L)+stroke('M67 -130L24 -30H102',W,8),
  plomeria:path('M0 -167Q-205 64 -69 131Q0 175 69 131Q205 64 0 -167',U)+stroke('M-49 90Q-96 61 -58 -17',W,12),
  jardineria:floral+pot,lavadero:car+sun(105,-116,.95,W),celulares:phone,
  artesanias:path('M-47 -135H47Q14 -41 92 -7Q156 38 68 138H-68Q-156 38 -92 -7Q-14 -41 -47 -135',R)+bloom(0,47,1.25,W),
  crochet:yarn,velas:candle,sublimacion:cup+sun(103,-108,.83,L),decoracion:repeat(3,i=>tr(stroke('M0 0Q14 91 -14 171',D,3)+oval(0,-49,63,[R,W,L][i],81)+oval(-24,-85,10,T,19),i*88-88,i%2?-30:20,.88,i*18-18)),
  costura:yarn+tr(rect(-6,-175,12,330,W,6)+oval(0,-152,3,D,12),0,0,1,44),
  indumentaria:path('M-49 -116Q0 -62 49 -116L123 -85L170 2L97 29L81 0V139H-81V0L-97 29L-170 2L-123 -85Z',W)+bloom(0,18,1.04,R),
  perfumeria:bottle(U),cosmetica:tr(bottle(R),-59,14,.86,-15)+tr(bottle(G),81,-27,.68,19),
  regalos:box,floristeria:floral+path('M-123 10L0 170L120 12Q4 94 -123 10',W),
  'tienda-mascotas':pet,calzado:shoe,fotografia:camera,inmobiliarias:house,clases:book,
  entrenadores:tr(rect(-156,-12,312,24)+repeat(2,i=>rect(i*200-125,-96,50,192,U,10)+rect(i*278-151,-65,24,130,D,8)),0,0,1,-31),
  paseadores:pet+rect(-76,119,152,20,U,9)+oval(0,145,20,L),
  eventos:cake+sun(109,-99,.93,L)+sun(-137,-43,.61,W)
 };
  const alt={
  podologia:leaf,manicura:bottle(),pestanas:tr(eye,0,0,3),maquillaje:bottle(R),barberia:tr(comb,0,0,1.15,40),
  masajes:tr(leaf,-40,120,2.7,23), 'estetica-facial':bottle(G),depilacion:bloom(0,0,2.5,T),
  reposteria:tr(cake,-60,0,.68)+tr(cake,68,24,.54), 'comidas-caseras':bowl,catering:bowl,pizzeria:tr(leaf,-30,127,2.7,23),
  cafeteria:loaf,viandas:tr(leaf,-55,106,2.3,30)+tr(leaf,-58,101,2,-9),limpieza:house,
  cerrajeria:house,electricidad:house,plomeria:house,jardineria:pot,lavadero:car,celulares:tr(phone,-61,20,.75,-19)+tr(phone,65,-10,.74,12),
  artesanias:pot,crochet:tr(yarn,-50,-15,.77)+tr(yarn,61,46,.63),velas:tr(candle,-58,0,.85)+tr(candle,71,35,.6),sublimacion:box,decoracion:cake,costura:scissors,
  indumentaria:shoe,perfumeria:floral,cosmetica:bottle(R),regalos:tr(box,-55,31,.7)+tr(box,65,-46,.68),
  floristeria:tr(bloom(0,0,2.12,T,D),-21,-18)+bloom(86,70,1.15,R), 'tienda-mascotas':tr(pet,0,0,1,-17),
  calzado:tr(shoe,0,-66,.8,12)+tr(shoe,0,68,.8,-9),fotografia:tr(eye,0,0,3.2),inmobiliarias:tr(tool,0,5,.88,40),
  clases:tr(book,0,0,.94,-14),entrenadores:shoe,paseadores:tr(pet,0,0,.93,21),eventos:tr(box,0,0,1,-9)
 };
 const specials={
   peluqueria:motifs.peluqueria[2],podologia:house,manicura:tr(bottle(T),0,0,1,-17)+sun(95,-109,.8,R),
   pestanas:tr(eye,-75,0,1.45)+tr(eye,75,0,1.45),maquillaje:face,barberia:tr(scissors,0,0,1.04,-18),
   masajes:box,'estetica-facial':floral,depilacion:floral,reposteria:cake,'comidas-caseras':tr(bowl,-38,0,.8)+tr(bowl,90,66,.54),
   catering:floral,pizzeria:motifs.pizzeria,cafeteria:tr(cup,-49,0,.81,-14)+tr(cup,68,51,.55,12),viandas:box,
   limpieza:house,cerrajeria:tr(tool,-10,0,1,16),electricidad:motifs.electricidad,plomeria:motifs.plomeria,jardineria:floral+pot,
   lavadero:tr(car,0,-65,.78)+tr(car,0,76,.78),celulares:alt.celulares,artesanias:box,crochet:pet,velas:tr(candle,0,0,1)+bloom(76,80,1,T),sublimacion:cup,
   decoracion:cake,costura:motifs.indumentaria,indumentaria:motifs.indumentaria,perfumeria:box,cosmetica:box,regalos:box,
   floristeria:floral,'tienda-mascotas':pet,calzado:shoe,fotografia:camera+bloom(103,-79,.8,T),inmobiliarias:house,
   clases:book,entrenadores:motifs.entrenadores,paseadores:tr(pet,-48,23,.71)+tr(pet,67,-20,.58),eventos:motifs.decoracion
 };
 const art=motifs[id],symbol=Array.isArray(art)?art[k]:[art,alt[id],specials[id]][k];
 if(!symbol)throw Error('Falta la ilustración de '+id);
 const ornament=[
  oval(0,0,177,W)+sun(-154,-127,.62,I)+sun(155,125,.78,A),
  repeat(24,i=>tr(rect(-8,-210,16,70,W),0,0,1,i*15))+oval(0,0,155,W),
  repeat(11,i=>tr(oval(0,-134,58,W,71),0,0,1,i*360/11))+oval(0,0,151,W)
 ][k];
 return `<svg viewBox="-222 -222 444 444" aria-hidden="true">${ornament}${tr(symbol,0,0,k===1 ? .83 : .92,k===1?-11:0)}${sun(138,-126,.56,W)}${sun(-132,101,.44,L)}</svg>`;
}
function node(tag,cls,content){
 const el=document.createElement(tag);el.className=cls;
 if(content!==undefined)el.textContent=content;
 return el;
}
function page(s,mode){
 const box=node('div','sheet '+theme(s.id)+' d'+s.k+(s.photo?' photo':'')+(mode==='card'?'':' mobile'));
 ['bg','ink','accent','pop'].forEach((key,i)=>box.style.setProperty('--'+key,palettes[s.color][i]));
 const head=node('header','top'),hero=node('main','hero'),pic=node('div','art'),text=node('div','copy'),options=node('ul','options'),foot=node('footer','foot');
 head.append(node('strong','name',s.name),node('div','sector',s.sector));
 if(s.photo){
   const img=node('img','');img.alt=s.name;img.src=s.photo;pic.append(img);
 }else pic.innerHTML=illustration(s.id,s.k).repeat(s.k===2&&theme(s.id)==='bistro'?2:1);
 const link=node('a','contact',s.cta+' ↗');
 if(mode==='file')link.href='https://wa.me/'+digits(s.phone)+'?text='+encodeURIComponent('Hola, me interesa '+s.title+'.');
 text.append(node('h1','headline',s.title),node('p','intro',s.intro),link);
 hero.append(text,pic);
 [s.one,s.two,s.three].forEach((v,i)=>{const li=node('li','');li.append(node('small','','0'+(i+1)),v);options.append(li)});
 foot.append(node('div','',s.where));
 if(s.ig){const ig=node('a','','@'+s.ig);if(mode==='file')ig.href='https://www.instagram.com/'+s.ig+'/';foot.append(ig)}
 if(s.k===1)hero.append(options);
 box.append(head,hero);
 if(s.k!==1)box.append(options);
 box.append(foot);
 return box;
}
function gallery(){
 $('cards').replaceChildren();
 themes[theme($('trade').value)].forEach((name,k)=>{
  const s=example($('trade').value,k);
  const card=node('article',''),info=node('div','text');
  const use=node('button','primary','Editar este modelo →');
  use.setAttribute('aria-label','Editar '+name+' · '+s.title);
  use.onclick=()=>begin(s);
  const sample=page(s,'card');
  sample.setAttribute('aria-hidden','true');
  info.append(node('div','kicker','0'+(k+1)+' / '+name.toUpperCase()),node('h3','',s.title),node('p','',description[k]),use);
  card.append(sample,info);$('cards').append(card);
 });
}
let lastGroup='';
for(const [id,entry] of Object.entries(catalog)){
 if(lastGroup!==entry.group){const group=document.createElement('optgroup');group.label=entry.group;$('trade').append(group);lastGroup=entry.group}
 $('trade').lastElementChild.append(new Option(entry.label,id));
}
$('trade').onchange=gallery;
for(const [key,label] of Object.entries(labels)){
 const wrap=node('label','',label);
 const input=node(key==='intro'?'textarea':'input','');
 input.id='f-'+key;
 input.maxLength=limit[key];
 if(key==='intro')input.rows=4;
 if(key==='phone'){input.type='tel';input.placeholder='Ej. +54 9 11 1234 5678'}
 input.oninput=()=>{state[key]=input.value;dirty=true;preview()};
 wrap.append(input);$('inputs').append(wrap);
}
function notice(msg){
 clearTimeout(timer);$('notice').textContent=msg;
 timer=setTimeout(()=>$('notice').textContent='',6000);
}
function begin(s){
 state=s;dirty=false;
 $('gallery').hidden=true;$('studio').hidden=false;
 $('editing').textContent=themes[theme(s.id)][s.k]+' · '+catalog[s.id].label;
 $('guide').textContent='Reemplazá los ejemplos por tus datos reales. Revisá la vista previa y guardá el proyecto antes de salir.';
 $('prompt').textContent='Trabajo en '+catalog[s.id].label+'. Quiero una página sobre «'+catalog[s.id].parts[s.k+1]+'». Pedime mis datos comerciales de a uno. Después escribí un título corto, una presentación de dos frases, tres opciones y un llamado a la acción. No inventes precios ni testimonios.';
 $('color').selectedIndex=s.color;
 $('photo').value='';
 for(const key of Object.keys(labels))$('f-'+key).value=s[key];
 preview();window.scrollTo(0,0);
}
function preview(){
 $('remove').hidden=!state.photo;
 $('preview').replaceChildren(page(state,'preview'));
}
$('color').onchange=()=>{state.color=$('color').selectedIndex;dirty=true;preview()};
$('remove').onclick=()=>{state.photo='';$('photo').value='';dirty=true;preview()};
for(const id of ['wide','narrow'])$(id).onclick=()=>{
 $('preview').classList.toggle('phone',id==='narrow');
 for(const tab of ['wide','narrow'])$(tab).setAttribute('aria-pressed',String(tab===id));
};
$('back').onclick=()=>{
 if(reading||dirty&&!confirm('¿Salir sin guardar los últimos cambios?'))return;
 dirty=false;$('gallery').hidden=false;$('studio').hidden=true;window.scrollTo(0,0);
};
window.addEventListener('beforeunload',event=>{
 if(dirty){event.preventDefault();event.returnValue=true}
});
function download(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),20000);
}
function fileName(){return state.id+'-'+designs[state.k].toLowerCase().replace('á','a')}
$('save').onclick=()=>{
 if(reading)return;
 download(new Blob([JSON.stringify({version:1,...state})],{type:'application/json'}),fileName()+'.json');
 dirty=false;notice('Conservá el archivo JSON para volver a abrir tu proyecto.');
};
function digits(phone){return phone.replace(/[^0-9]/g,'')}
$('download').onclick=()=>{
 if(reading)return;
 for(const key of Object.keys(labels)){
  let error='';
  if(key!=='ig'&&!state[key].trim())error='Completá el campo '+labels[key]+'.';
  if(key==='phone'&&(!/^\+?[0-9 ()-]+$/.test(state.phone)||!/^\d{8,15}$/.test(digits(state.phone))||digits(state.phone).startsWith('0')))error='Revisá el WhatsApp. Incluí el código de país y entre 8 y 15 dígitos.';
  if(key==='ig'&&state.ig&&!/^(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9_][a-zA-Z0-9_.]{0,29}$/.test(state.ig))error='Escribí solo el usuario de Instagram, sin @ ni enlaces.';
  if(error){$('f-'+key).focus();notice(error);return}
 }
 const title=node('title','',state.name+' · '+state.sector);
 const html='<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'">'+title.outerHTML+'<style>'+pageCSS+'.sheet{min-height:100vh;display:flex;flex-direction:column;justify-content:center}.sheet>*{width:100%;max-width:1440px;margin-inline:auto}@media(min-width:1440px){.sheet{max-width:1440px;margin:auto}body{background:'+palettes[state.color][0]+'}}</style></head><body>'+page(state,'file').outerHTML+'</body></html>';
 download(new Blob([html],{type:'text/html;charset=utf-8'}),'index.html');
 notice('Descarga solicitada. Abrí el HTML y probá el botón de WhatsApp.');
};
async function imageData(blob){
 if(blob.size>5242880||!['image/jpeg','image/webp','image/png'].includes(blob.type))throw Error();
 const img=await createImageBitmap(blob);
 try{
  if(img.width*img.height>25000000)throw Error();
  const c=document.createElement('canvas'),scale=Math.min(1,1400/Math.max(img.width,img.height));
  c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.88);
 }finally{img.close()}
}
$('photo').onchange=async()=>{
 const file=$('photo').files[0];if(!file||reading)return;
 reading=true;
 try{state.photo=await imageData(file);dirty=true;preview()}
 catch{notice('No se pudo leer la foto. Usá JPG, PNG o WebP de hasta 5 MB y 25 megapíxeles.')}
 finally{reading=false;$('photo').value=''}
};
$('open').onclick=()=>$('project').click();
$('project').onchange=async()=>{
 const f=$('project').files[0];if(!f||reading)return;
 reading=true;
 try{
  if(f.size>5500000)throw Error();
  const src=JSON.parse(await f.text());
  if(src.version!==1||typeof src.id!=='string'||!Object.hasOwn(catalog,src.id)||![0,1,2].includes(src.k)||!Number.isInteger(src.color)||!palettes[src.color])throw Error();
  const model=example(src.id,src.k);model.color=src.color;
  for(const key of Object.keys(labels)){
   if(typeof src[key]!=='string'||src[key].length>limit[key])throw Error();
   model[key]=src[key];
  }
  if(src.photo){
   if(typeof src.photo!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(src.photo))throw Error();
   const bytes=Uint8Array.from(atob(src.photo.split(',')[1]),c=>c.charCodeAt(0));
   await imageData(new Blob([bytes],{type:'image/jpeg'}));
   model.photo=src.photo;
  }
  $('trade').value=src.id;gallery();begin(model);
 }catch{notice('Archivo inválido. Elegí un proyecto JSON guardado desde este editor.')}
 finally{reading=false;$('project').value=''}
};
// #rubro elige el rubro; #rubro-0, -1 o -2 abre directo ese modelo.
const [,trade,model]=location.hash.match(/^#([a-z-]+?)(?:-([0-2]))?$/)||[];
const known=Object.hasOwn(catalog,trade||'');
if(known)$('trade').value=trade;
gallery();
if(known&&model)begin(example(trade,Number(model)));
