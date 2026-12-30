"use strict";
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
// e: ancho medio de letra (se mide con medir.py) · w: grosor · ls: separación · lh: interlínea · tt: mayúsculas · g: pedido a Google Fonts
const LETRAS={
 'Fraunces':{e:0.433,w:300,ls:'-.045em',lh:.96,g:'Fraunces:opsz,wght@9..144,300'},
 'Cormorant':{up:0.924,ba:0.282,e:0.463,ls:'-.045em',lh:.88,g:'Cormorant:wght@400;500'},
 'Anton':{e:0.5,ls:'-.01em',lh:1,tt:'uppercase',g:'Anton'},
 'Gloock':{e:0.569,ls:'-.03em',lh:1,g:'Gloock'},
 'Young Serif':{e:0.616,ls:'-.03em',lh:1.02,g:'Young+Serif'},
 'Bricolage Grotesque':{e:0.509,w:700,ls:'-.05em',lh:.94,g:'Bricolage+Grotesque:opsz,wght@12..96,700'},
 'Caprasimo':{e:0.631,ls:'-.02em',lh:1,g:'Caprasimo'},
 'Abril Fatface':{e:0.569,ls:'-.02em',lh:1,g:'Abril+Fatface'},
 'Yeseva One':{up:0.915,ba:0.215,e:0.606,ls:'-.025em',lh:1.04,g:'Yeseva+One'},
 'Alfa Slab One':{e:0.654,ls:'-.02em',lh:1.02,g:'Alfa+Slab+One'},
 'Big Shoulders Display':{e:0.465,w:800,ls:'-.01em',lh:.9,tt:'uppercase',g:'Big+Shoulders+Display:wght@800'},
 'Bodoni Moda':{up:1.125,ba:0.263,e:0.556,w:500,ls:'-.04em',lh:.98,g:'Bodoni+Moda:opsz,wght@6..96,500'},
 'Italiana':{up:0.928,ba:0.250,e:0.51,ls:'-.02em',lh:1,g:'Italiana'},
 'Marcellus':{up:0.974,ba:0.280,e:0.544,ls:'-.03em',lh:1.04,g:'Marcellus'},
 'Rozha One':{e:0.574,ls:'-.02em',lh:.98,g:'Rozha+One'},
 'Shrikhand':{e:0.682,ls:'0em',lh:1.04,g:'Shrikhand'},
 'Bowlby One':{e:0.73,ls:'-.03em',lh:1.02,g:'Bowlby+One'},
 'Archivo Black':{e:0.634,ls:'-.05em',lh:.98,g:'Archivo+Black'},
 'Limelight':{e:0.686,ls:'-.01em',lh:1.04,g:'Limelight'},
 'Poiret One':{e:0.554,ls:'-.02em',lh:1.02,g:'Poiret+One'},
 'Oleo Script':{e:0.53,w:700,ls:'-.01em',lh:1.02,g:'Oleo+Script:wght@700'},
 'Caveat Brush':{e:0.416,ls:'-.01em',lh:.94,g:'Caveat+Brush'},
 'Sansita':{e:0.559,w:800,ls:'-.03em',lh:1,g:'Sansita:wght@800'},
 'Zilla Slab':{e:0.517,w:600,ls:'-.04em',lh:.98,g:'Zilla+Slab:wght@600'},
 'Unbounded':{e:0.749,w:500,ls:'-.05em',lh:1.08,g:'Unbounded:wght@500'},
 'Familjen Grotesk':{up:1.025,ba:0.179,e:0.517,w:600,ls:'-.05em',lh:.98,g:'Familjen+Grotesk:wght@600'},
 'Chonburi':{e:0.694,ls:'-.02em',lh:1.06,g:'Chonburi'},
 'Averia Serif Libre':{e:0.569,w:700,ls:'-.03em',lh:1,g:'Averia+Serif+Libre:wght@700'},
 'Saira Extra Condensed':{e:0.423,w:700,ls:'-.01em',lh:.92,tt:'uppercase',g:'Saira+Extra+Condensed:wght@700'},
 'Calistoga':{e:0.561,ls:'-.02em',lh:1.02,g:'Calistoga'},
 'Newsreader':{up:0.735,ba:0.265,e:0.534,w:400,ls:'-.045em',lh:.98,g:'Newsreader:opsz,wght@6..72,400'},
 'Playfair Display SC':{e:0.652,w:700,ls:'-.03em',lh:1.02,g:'Playfair+Display+SC:wght@700'},
 'Rubik':{e:0.586,w:800,ls:'-.05em',lh:.98,g:'Rubik:wght@800'},
 'Gabarito':{e:0.516,w:700,ls:'-.04em',lh:.98,g:'Gabarito:wght@700'},
 'Life Savers':{e:0.527,w:800,ls:'-.03em',lh:1,g:'Life+Savers:wght@800'},
 'Mitr':{e:0.569,w:500,ls:'-.04em',lh:1.04,g:'Mitr:wght@500'}
};
const TEXTOS={'Jost':'400;600','Figtree':'400;600','Karla':'400;600','Work Sans':'400;600','Libre Franklin':'400;600','Alegreya Sans':'400;700','Cabin':'400;600','Mulish':'400;700','Literata':'400;600','Epilogue':'400;600','Instrument Sans':'400;600','Asap':'400;600'};
// Colores: papel, tinta, acento, texto sobre acento, tono suave, fondo oscuro, texto sobre oscuro, color vivo (lleva texto oscuro)
// Rubro: tres modelos [hoja, letra] · texto · colores
const RUBROS={
 peluqueria:[['revista','Cormorant'],['mostrador','Bodoni Moda'],['ventana','Italiana'],'Jost','#fff,#2b1a17,#7c2632,#fff,#f0dfdb,#2b1a17,#fff,#e9a9a0'],
 podologia:[['carta','Newsreader'],['damero','Gabarito'],['ficha','Familjen Grotesk'],'Figtree','#f4f7f2,#17322f,#1d5c55,#fff,#d8e8e0,#12332f,#eefaf4,#f3b58a'],
 manicura:[['afiche','Shrikhand'],['album','Oleo Script'],['etiqueta','Yeseva One'],'Mulish','#fff6f3,#4b0f22,#b3123f,#fff,#ffd3d6,#4b0f22,#ffeae8,#ff9fb0'],
 pestanas:[['tira','Bodoni Moda'],['revista','Marcellus'],['noche','Fraunces'],'Karla','#f7f1ea,#231814,#6b3a2a,#fff,#e6d5c6,#1d1411,#f7ebdf,#e0ab85'],
 maquillaje:[['mostrador','Abril Fatface'],['afiche','Limelight'],['album','Caveat Brush'],'Jost','#fdf4f0,#32101f,#8e1746,#fff,#f5cfd0,#32101f,#ffe9e4,#ff8f7d'],
 barberia:[['noche','Rozha One'],['diario','Playfair Display SC'],['oficio','Big Shoulders Display'],'Libre Franklin','#efe7d8,#1b1a17,#8a2b1b,#fff,#d8ccb4,#171512,#f3e9d6,#d9a441'],
 masajes:[['ventana','Marcellus'],['carta','Fraunces'],['etiqueta','Italiana'],'Literata','#f3efe6,#2d3327,#4c5b3c,#fff,#dcdcc6,#262c21,#f2f0e2,#c9b27c'],
 'estetica-facial':[['etiqueta','Cormorant'],['tira','Italiana'],['cartel','Newsreader'],'Jost','#fbf5ef,#3b2a2a,#9a4a3e,#fff,#f0dccf,#3a2625,#fff1e8,#f0b49e'],
 depilacion:[['cartel','Yeseva One'],['ventana','Poiret One'],['mostrador','Gabarito'],'Figtree','#fff8f0,#3a1d3d,#6f2f74,#fff,#eed9ee,#371a3a,#fbe9f5,#f6b98f'],
 reposteria:[['album','Caprasimo'],['carta','Yeseva One'],['afiche','Oleo Script'],'Karla','#fff7e9,#4a1f1c,#a8322f,#fff,#fcd9c8,#4a1f1c,#fff0de,#f6a5a0'],
 'comidas-caseras':[['diario','Averia Serif Libre'],['damero','Calistoga'],['noche','Sansita'],'Alegreya Sans','#faf1dc,#33210f,#a33c14,#fff,#f0d9a8,#2f1d0f,#fdeccb,#f0a93b'],
 panaderia:[['carta','Young Serif'],['cartel','Caprasimo'],['diario','Rozha One'],'Work Sans','#fbf3e4,#3b2412,#8f4a12,#fff,#efd6ac,#38210f,#fdeed3,#e9ad55'],
 catering:[['tira','Gloock'],['etiqueta','Cormorant'],['revista','Bodoni Moda'],'Literata','#f8f5ec,#1f2f26,#2f5741,#fff,#d9e0cb,#1a2a21,#f3f3e3,#d9b45f'],
 pizzeria:[['noche','Fraunces'],['afiche','Bowlby One'],['damero','Alfa Slab One'],'Jost','#fdf3df,#2a1109,#a52b09,#fff,#f8d58d,#160d09,#fbe9d3,#ffb15e'],
 cafeteria:[['damero','Bricolage Grotesque'],['mostrador','Chonburi'],['carta','Zilla Slab'],'Instrument Sans','#f3ece1,#241710,#6d3417,#fff,#ddc8ae,#20140e,#f7ead9,#e58f4e'],
 viandas:[['cartel','Gabarito'],['tira','Sansita'],['ficha','Bricolage Grotesque'],'Figtree','#f6f8e6,#1c3420,#2d6a34,#fff,#dceab0,#19331e,#f3f9df,#f7b733'],
 limpieza:[['mostrador','Familjen Grotesk'],['ficha','Mitr'],['cartel','Rubik'],'Asap','#f5fafc,#0f2b46,#12578f,#fff,#cfe6f2,#0e2a45,#eef8ff,#ffd84d'],
 cerrajeria:[['ficha','Archivo Black'],['oficio','Saira Extra Condensed'],['mostrador','Zilla Slab'],'Work Sans','#f1efe9,#1c1d20,#8c3b10,#fff,#d8d4c8,#17181b,#f5f2ea,#f2b431'],
 electricidad:[['oficio','Anton'],['damero','Unbounded'],['noche','Bricolage Grotesque'],'Jost','#eceae4,#16181a,#7a4b00,#fff,#dcd7c8,#141618,#fff,#ffb300'],
 plomeria:[['damero','Rubik'],['ficha','Big Shoulders Display'],['tira','Mitr'],'Asap','#eef5f5,#0d2f3a,#0b5c6b,#fff,#c4e0e0,#0c2c37,#eafafa,#ff9a62'],
 jardineria:[['carta','Life Savers'],['album','Young Serif'],['oficio','Bricolage Grotesque'],'Cabin','#f5f4e6,#21331c,#3c6428,#fff,#d6e0b4,#1c2d18,#f4f6e2,#e7c34b'],
 lavadero:[['oficio','Saira Extra Condensed'],['mostrador','Unbounded'],['tira','Archivo Black'],'Epilogue','#f0f3f6,#10161f,#b3161f,#fff,#cfd8e2,#0c1118,#f3f7fb,#59c7f0'],
 celulares:[['ficha','Unbounded'],['cartel','Familjen Grotesk'],['damero','Archivo Black'],'Instrument Sans','#f5f4fb,#191530,#4a2bb8,#fff,#d9d3f5,#17132b,#f3f0ff,#c8f25a'],
 artesanias:[['tira','Young Serif'],['ventana','Gloock'],['album','Life Savers'],'Karla','#f6efe4,#36231a,#8a3b1e,#fff,#e6cdb3,#33201a,#fbeedd,#e6a16b'],
 crochet:[['album','Calistoga'],['cartel','Averia Serif Libre'],['carta','Oleo Script'],'Mulish','#fff6ea,#3e2340,#87386f,#fff,#f8d7cb,#3b203d,#fff0e6,#f5b24c'],
 velas:[['etiqueta','Fraunces'],['noche','Marcellus'],['revista','Newsreader'],'Alegreya Sans','#f8f2e8,#2e2320,#7d4a2c,#fff,#e7d6c2,#231a17,#fbeedd,#eab56f'],
 sublimacion:[['afiche','Rubik'],['damero','Bowlby One'],['ficha','Gabarito'],'Figtree','#fffaf0,#1d1b4b,#c0244f,#fff,#ffe08a,#1d1b4b,#fff6dd,#5fd0c5'],
 decoracion:[['cartel','Shrikhand'],['album','Sansita'],['mostrador','Caprasimo'],'Mulish','#fff5ee,#45163f,#b02a5b,#fff,#ffd6c9,#45163f,#ffeede,#ffb84d'],
 costura:[['diario','Bodoni Moda'],['tira','Zilla Slab'],['etiqueta','Gloock'],'Work Sans','#f7f3ec,#1f2440,#354a86,#fff,#d9dbe6,#1b2040,#f5f1e6,#f0a07a'],
 indumentaria:[['revista','Bodoni Moda'],['damero','Epilogue'],['cartel','Bricolage Grotesque'],'Jost','#f7f4ee,#1c1c1a,#5b5136,#fff,#e2dbc9,#1b1b19,#f6f2e6,#e0683c'],
 perfumeria:[['noche','Italiana'],['etiqueta','Bodoni Moda'],['ventana','Limelight'],'Jost','#faf4ec,#2a1a10,#7e5418,#fff,#ecdcc0,#1f130b,#fbeed8,#e2b25c'],
 cosmetica:[['cartel','Abril Fatface'],['mostrador','Shrikhand'],['tira','Yeseva One'],'Figtree','#fff4f1,#471322,#b32443,#fff,#ffcfc6,#471322,#ffece6,#ff9d78'],
 regalos:[['etiqueta','Oleo Script'],['afiche','Calistoga'],['carta','Abril Fatface'],'Cabin','#fbf4e6,#17382f,#a3272c,#fff,#dbe5cd,#14332b,#f8f3df,#f1b9a6'],
 floristeria:[['cartel','Fraunces'],['ventana','Cormorant'],['revista','Yeseva One'],'Jost','#fff5f2,#4a0f24,#b3143c,#fff,#f6c9c4,#4a0f24,#ffe9e4,#f7a8a0'],
 'tienda-mascotas':[['damero','Mitr'],['afiche','Gabarito'],['album','Caprasimo'],'Asap','#fff8e8,#23304a,#ad380a,#fff,#ffdf9e,#1f2c46,#fff5dc,#7fc8c2'],
 calzado:[['mostrador','Archivo Black'],['revista','Familjen Grotesk'],['noche','Anton'],'Epilogue','#f6f3ed,#1d1a18,#a9340f,#fff,#e3d8c8,#1a1715,#f8f1e6,#f4a63a'],
 fotografia:[['revista','Italiana'],['noche','Familjen Grotesk'],['diario','Newsreader'],'Instrument Sans','#f6f5f2,#171716,#3f4a45,#fff,#dcdcd5,#121211,#f5f4ef,#d7b56d'],
 inmobiliarias:[['ventana','Gloock'],['ficha','Zilla Slab'],['tira','Bricolage Grotesque'],'Libre Franklin','#f8f5ef,#1e2b2d,#23525a,#fff,#d8e0da,#192628,#f4f3ea,#e8a365'],
 clases:[['diario','Zilla Slab'],['album','Averia Serif Libre'],['damero','Familjen Grotesk'],'Literata','#fbf8ee,#1c2748,#2b4a9b,#fff,#dbe3f4,#19233f,#f5f4e8,#ffc845'],
 entrenadores:[['noche','Saira Extra Condensed'],['oficio','Archivo Black'],['damero','Anton'],'Epilogue','#f2f2ec,#14171a,#9c2a12,#fff,#d9dbd2,#111417,#f5f6ee,#d6f04a'],
 paseadores:[['afiche','Caprasimo'],['carta','Calistoga'],['ficha','Rubik'],'Cabin','#fbf6e6,#2a3320,#4f6b1f,#fff,#e2e6b8,#262f1d,#f8f6df,#f5a34a'],
 eventos:[['tira','Limelight'],['noche','Gloock'],['ventana','Bodoni Moda'],'Karla','#faf5ee,#221a35,#5a2a6e,#fff,#e5d8ea,#1c152c,#f8efe6,#f0b765']
};
LETRAS.Epilogue={e:0.582,w:700,ls:'-.055em',lh:.98,g:'Epilogue:wght@700'};
const MENU=['Servicios','La carta','Trabajos','Las piezas','Qué hay','Cómo trabajamos'];
function modelo(id,k){const r=RUBROS[id];return{hoja:r[k][0],letra:r[k][1],texto:r[3],col:r[4].split(',')}}
// Servicios de ejemplo que cambian para que la foto muestre lo que dice el nombre
const SERVICIOS={'comidas-caseras':['Guiso del día','Sopa de calabaza','Pastas con verduras'],pizzeria:['Margarita','Rúcula y parmesano','Albahaca y ajo'],
 reposteria:['Cupcakes de chocolate','Postre de frutillas','Tapitas con crema'],panaderia:['Pan de campo','Facturas surtidas','Desayuno para dos'],viandas:['Bowl de estación','Tarta con ensalada','Fideos con verduras'],
 indumentaria:['Camisa estampada','Falda y abrigo','Chal tejido'],cosmetica:['Paleta de sombras','Pinceles','Labiales'],velas:['Vela en vaso','Vela aromática','Velitas en frasco'],
 sublimacion:['Jarro personalizado','Remera estampada','Jarro enlozado'],crochet:['Chal tejido','Gorro y bufanda','Manta de colores'],costura:['Dobladillo','Bordado a mano','Ajuste de camisa'],
 decoracion:['Globos','Números para fotos','Mesa principal'],'tienda-mascotas':['Correas','Juguetes','Camas y canastas'],calzado:['Zapatilla de lona','Bota corta','Zapato de fiesta'],
 entrenadores:['Entrenamiento de fuerza','Yoga y movilidad','Plan para correr'],regalos:['Paquete sorpresa','Sobre con mensaje','Caja con moño'],artesanias:['Cuenco de cerámica','Plato pintado','Macetas de barro']};
function ejemplo(id,k){
 const {label,parts:p,pitch,invitation,action,category}=catalog[id];
 return{id,k,photo:'',name:p[0],sector:label,title:p[k+1],intro:[pitch,p[7],invitation][k],...Object.fromEntries((SERVICIOS[id]||p.slice(4,7)).map((v,i)=>[['one','two','three'][i],v])),menu:MENU[category],
  list:k===1?MENU[category]:p[2],band:k===2?p[1]:p[3],bandText:k===2?pitch:invitation,close:k===1?pitch:p[7],where:'Tu dirección y tus horarios',cta:[action,'Consultar opciones','Pedir una propuesta'][k],phone:'',ig:''};
}
const FOTOS={"peluqueria":{"p":[["b7417674cb7d","Corte de puntas en un pelo largo y lacio"],["6c48449f3331","Detalle de tijeras durante un corte"],["04a3349fd6f7","Peluquera con sus tijeras"],["fc9c1aa7903a","Rodete trenzado visto de atrás"],["6483ee879e09","Trenza sobre pelo castaño"]],"o":[["248d6bda49f7","Lavado de pelo en el salón"],["a1cf9f5b7988","Corte sobre pelo rubio y largo"],["fcdcde35b2d2","Prueba de recogido para una novia"]]},"podologia":{"p":[["f64ac71cb031","Manos atendiendo un pie en la camilla"],["e789f1fd9c42","Pies en agua con flores"],["88f95ce52d79","Aplicación de crema en un pie"],["acc8707ad023","Persona descalza sentada en el piso"],["958371f17105","Mujer tocando el mar con el pie"]],"o":[["d0bf7b16fe46","Pies descansando sobre el agua"],["9f19d292fabe","Pies con arena"],["c88cf3268017","Pies descalzos bajo una falda violeta"]]},"manicura":{"p":[["1ce33ca5c86a","Manos con uñas rojas y un anillo"],["9c4cd927b130","Manos con anillos sobre flores rosas"],["b6f3b018a208","Mano con esmalte claro y un anillo"],["cbc457812ab3","Mano con esmalte oscuro sobre un vestido rojo"],["9d9c9573aeea","Manos con anillos finos"]],"o":[["d2cbc66a0abd","Esmaltado de uñas en el salón"],["1fbf905d5a11","Mano con esmalte y pulsera"],["aca9ba05bc45","Mano con esmalte oscuro entre hojas"]]},"pestanas":{"p":[["1a4dbab7597b","Ojos maquillados bajo un sombrero"],["83081d49610f","Párpado maquillado y pestañas largas"],["680585201d75","Perfil de una mujer mirando la luz"],["f5bb7babf90b","Ojo celeste de cerca"],["15f4d5d34d05","Mujer con cejas marcadas y labios oscuros"]],"o":[["c40b24a51011","Ojo y ceja de cerca"],["f261eabd5d0c","Mujer rubia mirando por la ventana"],["c25f8f5317a1","Rostro de mujer de perfil"]]},"maquillaje":{"p":[["f5a40d89639e","Paleta de sombras y pinceles"],["83081d49610f","Maquillaje de labios en una clienta"],["d2b4d6d0be09","Estuche con pinceles de maquillaje"],["c52f182d43f0","Mujer con un labial en la mano"],["9e2aa47ce012","Mujer con labios rojos y capucha"]],"o":[["e156785adfca","Mujer sonriente con labios rojos"],["ffe3db88b493","Labios rojos en el espejo del auto"],["80c38c334f40","Pinceles sobre un paño negro"]]},"barberia":{"p":[["dee8689166c7","Corte con máquina en la barbería"],["a23da9bb0863","Barbería antigua en la calle"],["57832f81cdec","Hombre con barba al volante"],["0dd9ed26364f","Hombre con barba y pelo largo"],["f3dfe9bbfa9f","Hombre con barba y gorro rojo"]],"o":[["8bc65a015050","Hombre de pelo corto"],["e23b35dd87f6","Hombre con barba blanca"],["4bbfaff17676","Hombre con barba prolija y saco"]]},"masajes":{"p":[["d4da2a4e13f1","Flor naranja sobre piedras lisas"],["87031c276d17","Manos entre flores de lavanda"],["ab55272bd36b","Piedras apiladas frente al mar"],["c89ef70e8afb","Cañas de bambú"],["4cef1e3a25ca","Mujer relajada en un baño blanco"]],"o":[["7f8ce505fe34","Mujer descansando boca abajo"],["01c524cd8d26","Botella de aceite de oliva"],["ac0a4186a69c","Sobre de regalo con cinta"]]},"estetica-facial":{"p":[["4cef1e3a25ca","Mujer relajada en un baño blanco"],["c25f8f5317a1","Rostro de mujer con luz natural"],["4453deb5205a","Flor lila con gotas de agua"],["c39513144e39","Gotas de agua sobre una hoja"],["5bcea28db656","Flor de pétalos blancos"]],"o":[["cf9b602e5328","Persona con mascarilla de barro"],["4bd48f1f01df","Jabones artesanales"],["038386b7caac","Hombre relajado en un baño blanco"]]},"depilacion":{"p":[["816938868fb7","Mujer cuidando su piel junto a la bañera"],["f5186a8abfc5","Piernas en alto sobre fondo claro"],["9ad7767505cd","Piernas al sol sobre un muelle"],["4d8cb267f82d","Bañera blanca con agua"],["7a3b769b7896","Piernas al sol junto a la pileta"]],"o":[["3850684eb08c","Piernas al sol en una reposera"],["a7db2f9d57c2","Mujer con los brazos en alto"],["958371f17105","Mujer descalza junto al agua"]]},"reposteria":{"p":[["f71dfe5feb67","Tartas con frutos rojos y chocolate"],["eabf108bb97d","Cupcakes turquesas sobre fondo rosa"],["752cf880a8a2","Fila de cupcakes con confites"],["aee488fdea58","Cupcakes en estantes de la vitrina"],["f79b3a0c1bb1","Porción de torta y licuado rosa"]],"o":[["3f1838a8709a","Cupcakes de chocolate"],["2e7e86fc2d21","Postre rosado con frutillas"],["3041ffeb47cf","Tapitas rellenas con crema"]]},"comidas-caseras":{"p":[["e6fcdf0bdd06","Fideos frescos saliendo de la máquina"],["6403868120c1","Sartén con verduras sobre la leña"],["6b20410cb138","Ensalada de fideos con tomate"],["a0fd55cc14cd","Pasta recién cortada en la mesa"],["6b086fd373cd","Mesa con pan y platos caseros"]],"o":[["86c76fd7c9d8","Guiso de carne en su cazuela"],["3d098e539dd3","Sopa de calabaza"],["b24f72681854","Plato de pastas con verduras"]]},"panaderia":{"p":[["b30662170e9f","Panes redondos y flores"],["10e1de87573d","Mostrador de panadería"],["d0753fe6e395","Pan casero en su molde"],["b251e0778e0c","Canasta con panes"],["fd1e4045ff5a","Pan en una canasta de alambre"]],"o":[["a7ec870cd0af","Manos con un pan recién horneado"],["b8ff28848199","Facturas en la vitrina"],["3fbbeaab919b","Desayuno servido con jugo"]]},"catering":{"p":[["d9ca1a7890fb","Mesa larga servida para un evento"],["44e20f0fe1bb","Copas y platos en el salón"],["b6b98e37ff47","Plato terminado en la mesa"],["40267c45ec09","Mesa de campo con bocados"],["16fa9a9f9cfa","Mesa con copas y flores"]],"o":[["7840d04bb598","Bandeja de bocados"],["b24f72681854","Plato de pastas"],["2800a91fee04","Puesto de mesa con tarjeta"]]},"pizzeria":{"p":[["4d0dbf9a3bc6","Horno a leña de la pizzería"],["21bbd141755f","Pizza recién sacada del horno a leña"],["c746dc2705e4","Pizzero acomodando las brasas del horno"],["43eb84174a75","Pizza con rúcula"],["f052249fee51","Porción de pizza"]],"o":[["33d27fa4c197","Pizza margarita"],["5e493fd1f781","Pizza con rúcula y parmesano"],["403c9e7df35f","Pizza con albahaca y ajo"]]},"cafeteria":{"p":[["8db743dbb9d2","Café cayendo de la máquina"],["69cb28e7abb5","Café filtrado en la barra"],["44352dd8985c","Taza de café y granos"],["43cbe8aaf613","Café con leche y una suculenta"],["5ac2b0eb844d","Café sobre la barra de madera"]],"o":[["214692ce8788","Café con leche con dibujo de espuma"],["de1a0b798210","Café filtrado en jarra de vidrio"],["ab916315791e","Tres cafés en un brindis"]]},"viandas":{"p":[["c3b439191c72","Ensalada con huevo y calabaza"],["9264915fe5ba","Tostadas con palta"],["3b2b606a871a","Verduras frescas sobre la tabla"],["f4618b068da8","Canasta de verduras"],["e7bdb3232b59","Plato con ensalada y pan"]],"o":[["d43f53d45843","Bowl de verduras de colores"],["beee8ac8a88d","Tarta con ensalada"],["164f960c9a08","Plato de fideos con verduras"]]},"limpieza":{"p":[["4201669ef4db","Cocina amplia y luminosa"],["9d56d5613e1a","Living ordenado con sillón azul"],["7a4c3927a7ea","Plantas en una ventana limpia"],["cadffd0f378e","Living blanco con ventanal"],["a26a43fb4fdd","Vajilla ordenada en estantes"]],"o":[["8d4fe83e1f4a","Cocina blanca impecable"],["4d8cb267f82d","Bañera blanca"],["8b04085a24ed","Ambiente vacío recién pintado"]]},"cerrajeria":{"p":[["8a61788ec8a0","Puerta amarilla de una casa"],["773b0ad574f9","Puerta roja antigua con picaporte"],["2bf8fb9e5868","Puerta amarilla con ojo de buey"],["8d6fc9b04f65","Casa con puerta y postigos amarillos"],["e630749e3438","Candados en una reja"]],"o":[["c933ef59f5c6","Cerrojo sobre madera"],["86a3f7f6b8b3","Llave colgada"],["82fd45c91627","Portón con cadena y candado"]]},"electricidad":{"p":[["eac0b44953f5","Lámpara de bronce encendida en una sala oscura"],["8159bb2ffae8","Barra de un local iluminada con lámparas colgantes"],["9c69902235ff","Lámpara colgante de bronce"],["117423020098","Lámpara colgante con jaula de alambre"],["465842dc9e79","Guirnalda de lámparas al aire libre"]],"o":[["5ac75472a6a5","Techo abierto con cables a la vista"],["299009e794e5","Persona ajustando una luz en el techo"],["6e013c893a07","Interruptor antiguo en la pared"]]},"plomeria":{"p":[["2c57cd6d852e","Herramientas de plomería sobre la mesa"],["6808baa1cbb5","Bacha con grifería cromada"],["db2b76e37152","Cocina con grifería dorada y mesada de madera"],["8d4fe83e1f4a","Cocina con bacha en la isla"],["03561b640227","Bacha moderna con grifería negra"]],"o":[["b73340272ba3","Canilla goteando"],["804ed41a128c","Grifo de cocina"],["f21f98e01ab6","Bacha de cocina junto a la ventana"]]},"jardineria":{"p":[["e5d897ede94f","Plantas en canastos de mimbre"],["e4b714874ab9","Hojas verdes"],["113ee2af22c3","Macetas de barro"],["707637fa5199","Jardín cuidado con piedras"],["54164c8c9140","Cerco verde frente a una casa"]],"o":[["c770564e114c","Sillas sobre el césped"],["70e892a8c327","Cerco podado y un banco"],["4ab32f507d94","Cactus en macetas de barro"]]},"lavadero":{"p":[["0cffc2d0b67f","Detalle brillante de una carrocería"],["ee9943da4faf","Luz trasera de un auto rojo clásico"],["eaa27874c009","Auto clásico verde"],["ed44e64966e0","Llanta de un auto blanco"],["c951fe4467d3","Autos clásicos relucientes"]],"o":[["b462ff87e02c","Auto blanco recién lavado"],["fec74e347ffa","Interior de cuero claro"],["27369225f8b0","Asientos y tablero de cuero"]]},"celulares":{"p":[["8db14e0b2b25","Celular en la mano"],["b7cfafa509c9","Celular de noche con luces de fondo"],["7d6184494a9a","Celular sacando una foto al atardecer"],["ec32741888a5","Persona mirando su celular"],["4c5a95b25db7","Celular y cuaderno sobre un escritorio"]],"o":[["5e701be8f701","Celular encendido en la mano"],["1fb08e0bf246","Pantalla de un celular"],["00fa357d11a5","Dorso de un celular negro"]]},"artesanias":{"p":[["534ae15ff054","Manos modelando en el torno"],["6d6c0aa40a30","Taller de cerámica"],["3da9270101df","Manos amasando arcilla"],["2dba80f30b8c","Botellas de cerámica verde"],["21d16bb2ac92","Piezas de barro apiladas"]],"o":[["248447b09206","Cuenco en el torno"],["edefd9b6d421","Plato pintado de azul"],["113ee2af22c3","Macetas de barro"]]},"crochet":{"p":[["ebb0922230af","Ovillo coral"],["d0acca11bf53","Ovillo y agujas de madera"],["a3526c3522dc","Lanas marrones sobre la mesa"],["e21576692b1f","Mujer tejiendo con lana rosa"],["37ac1b08c9a9","Lanas y bastidor de bordado"]],"o":[["16b21966a201","Mujer con chal celeste"],["4d55ee6af67b","Persona con gorro y bufanda de lana"],["8d93e3084266","Tejido de colores con sus agujas"]]},"velas":{"p":[["b0a61af69e14","Vela en candelero de bronce"],["e9ae81c50f66","Velas en frascos color ámbar"],["a63c20c83c9c","Velas violetas en un cuenco"],["41e9e594f71f","Velas encendidas desde arriba"],["cfd6cede750d","Vela en vaso junto a la ventana"]],"o":[["bca52c704617","Vela en vaso oscuro"],["ebeae8f04799","Manos con una vela encendida"],["614a427dae63","Velitas en frascos de vidrio"]]},"sublimacion":{"p":[["a20466c32c97","Taza a rayas amarillas"],["5b3f948e8c89","Persona con remera blanca y vivos oscuros"],["02d3737976b8","Taza roja con dibujos"],["a07d8071515b","Taza azul al aire libre"],["6ad9bab8c48b","Taza verde sobre mantel a cuadros"]],"o":[["36291c3482d7","Jarro blanco con un dibujo"],["946ee06314f0","Mujer con remera roja estampada"],["3afe4179dc42","Jarro enlozado con ilustración"]]},"decoracion":{"p":[["b028234b8a61","Banderines de colores"],["cfc17982b570","Globos de colores en el cielo"],["0756d2f98649","Globo rosa atado a una silla"],["043137bca0e5","Camino con flores en una ceremonia"],["914e71139879","Florero con peonías"]],"o":[["04a3cad65e66","Globos con lunares en una pared blanca"],["c42e15e92cfe","Globos con el número 30"],["d24e58eb58a7","Mesa con ramitos de flores"]]},"costura":{"p":[["11f4b02031c8","Máquina de coser antigua"],["e6ead2019110","Hilos de colores"],["9f842c6d668e","Modista ajustando un vestido en el maniquí"],["9659b6644984","Carreteles y flores"],["da17e87100aa","Estantes con hilos y telas"]],"o":[["22276efc14c7","Máquina de coser negra"],["7f6694b0f7c9","Bastidor con un bordado"],["70b7477a8069","Persona abrochando una camisa blanca"]]},"indumentaria":{"p":[["6014d7104733","Percheros de una tienda"],["5a2ddc06035e","Perchas de madera"],["bdf2c0324d07","Mujer con saco y sombrero"],["af91934fcc59","Conjunto de ropa y botas"],["eb22bfdbb691","Mujer con camisa verde satinada"]],"o":[["f74daf8e1db6","Camisa oscura con pájaros"],["82c07d44bcc8","Falda corta y abrigo claro"],["16b21966a201","Chal celeste tejido"]]},"perfumeria":{"p":[["48d3e7c5316e","Frascos de perfume sobre una mesa"],["c1ff17afee17","Frasco de perfume entre flores claras"],["a1325298f3e6","Frasco de perfume junto a piedras"],["28755940dad8","Frascos antiguos con etiquetas"],["1d4dd13406fa","Frasco de vidrio sobre fondo rosa"]],"o":[["bb50c6268eaa","Rodajas de limón en agua"],["7f11921ba0c4","Ramo de rosas pálidas"],["d1fdd9722bea","Ramas de cedro"]]},"cosmetica":{"p":[["d2b4d6d0be09","Estuche con pinceles"],["83081d49610f","Maquillaje de labios"],["9e2aa47ce012","Mujer con labios rojos"],["1d4dd13406fa","Frasco de vidrio sobre fondo rosa"],["15f4d5d34d05","Mujer con labial oscuro"]],"o":[["f5a40d89639e","Paleta de sombras"],["8021189da302","Pinceles de madera en una bandeja"],["c52f182d43f0","Mujer con un labial en la mano"]]},"regalos":{"p":[["543a3fc050f5","Paquetes en papel madera"],["b3ca67aa3366","Regalo con papel de espigas"],["d14b7128a81d","Caja con moño dorado"],["ac0a4186a69c","Sobre con cinta gris"],["946982c50759","Regalo con etiquetas"]],"o":[["f4f3322b9415","Paquete con papel estampado"],["c43eb9a21a36","Sobre con cinta y hojas verdes"],["8156dee1e259","Regalo con cinta roja"]]},"floristeria":{"p":[["2fb411ca38b1","Ramo de rosas y flores secas con luz suave"],["66fffbbbe7cb","Manos envolviendo un ramo rosa y blanco"],["cd5a9d1edc61","Ramo de rosas rosadas con flores chiquitas"],["824ae9f56214","Tulipanes de muchos colores"],["da9209df193f","Ramo de tulipanes blancos"]],"o":[["73933c6a47c1","Ramo silvestre"],["303cafbcf9b7","Flores en un frasco de vidrio"],["42d4d112962c","Ramo de novia"]]},"tienda-mascotas":{"p":[["63a1fc16b200","Cachorro dormido en brazos"],["36464797deb4","Cachorro marrón mirando hacia arriba"],["9d8cc86aec60","Gatito bajo una manta"],["6cf0b520e3a1","Bulldog francés cachorro"],["e24ec00392d6","Gato atigrado acostado"]],"o":[["4129536519f0","Perro con correa verde"],["1e650890ac3f","Perro jugando en el pasto"],["52848ee09e3f","Gatito dormido en una canasta"]]},"calzado":{"p":[["663556ba8095","Zapatos de cuero claro"],["d86d8194f0d7","Zapatos negros lustrados"],["3c600d2bd874","Botas sobre un piso de madera"],["94ba001f208b","Zapatillas negras sobre baldosas violetas"],["49db27915b1f","Pareja con zapatos de fiesta"]],"o":[["6369f06c4599","Zapatilla azul de lona"],["3231c1c2f469","Botas cortas de cuero"],["c1c22f5b37aa","Zapatos blancos de taco"]]},"fotografia":{"p":[["cbb94c22a881","Cámara antigua"],["96bd9aa156df","Cámaras y lentes en un estante"],["7ff094d300fe","Fotógrafo en un bote"],["904747392cae","Fotógrafa frente al mar"],["39a0c956be7b","Fotógrafo apuntando con su cámara"]],"o":[["349eb69aee00","Retrato de una mujer sonriente"],["14e5ea996948","Zapatilla fotografiada sobre fondo blanco"],["3a0d2482347c","Pareja de novios frente a unas columnas"]]},"inmobiliarias":{"p":[["c21bc845d5d2","Living con pared de ladrillo"],["a5c12bcbcc99","Casa blanca entre árboles"],["8a61788ec8a0","Fachada con puerta amarilla"],["81f74697e9fc","Living con sillón rosado"],["91f8d1c8d72d","Edificio de departamentos"]],"o":[["9d56d5613e1a","Living luminoso de un departamento"],["48ee301f0b0e","Casa blanca con jardín"],["186ca5fa9ca0","Vidriera de un local"]]},"clases":{"p":[["f74a42a5c7e7","Cuaderno y virutas de lápiz"],["c9aecfadda91","Cuaderno, pinceles y acuarelas"],["aab393e73c38","Libros apilados"],["8dd3a43a24cd","Cuaderno abierto con un lápiz"],["3aad8aea6e2c","Persona tomando apuntes"]],"o":[["7da6397792f9","Mano escribiendo en un cuaderno"],["cbee5da816c1","Escritorio con libros y lámpara"],["5d89f52e6491","Persona estudiando con apuntes"]]},"entrenadores":{"p":[["ea22aa1bb460","Hombre entrenando en barras"],["43776d8753fd","Mancuernas de hierro"],["861b82eb3078","Mujer entrenada de perfil"],["324ee92e0175","Persona elongando al sol"],["6d6be72a9820","Mujer haciendo yoga en la playa"]],"o":[["adc92517814a","Persona haciendo dominadas"],["732ced0b7743","Postura de yoga al amanecer"],["3dfb6d337dd5","Mujer corriendo"]]},"paseadores":{"p":[["69a65a520d65","Grupo de perros con sus correas"],["6ea71f3c6a69","Perro marrón de perfil"],["7c5e76183ecc","Perro contento entre flores"],["cea4f5bb5f2d","Perro corriendo en la playa"],["1ada77bc0a0b","Perro blanco en el pasto"]],"o":[["4129536519f0","Perro con correa en el parque"],["214bec640981","Dos perros jugando"],["3980fe4eaffe","Perro claro mirando a cámara"]]},"eventos":{"p":[["043137bca0e5","Ceremonia al aire libre con flores"],["d8691cb88243","Novios bajo una lluvia de pétalos"],["26d1a22c9c7b","Novia en un sendero de árboles"],["5d0ec62126d9","Novios frente a la montaña"],["44e20f0fe1bb","Mesa servida con copas"]],"o":[["236cdfa8cd9b","Alianzas sobre un libro"],["d9ca1a7890fb","Mesa larga decorada"],["ceac3069e409","Novios en la entrada del salón"]]}};
const ARCHIVOS={"Fraunces":[["300","29dd274108"]],"Cormorant":[["400 500","3e0e6b73b2"]],"Anton":[["400","a6f395c163"]],"Gloock":[["400","87c6a93957"]],"Young Serif":[["400","8cf70a5e02"]],"Bricolage Grotesque":[["700","ed56a1fa7a"]],"Caprasimo":[["400","249d510a7b"]],"Abril Fatface":[["400","915109f0de"]],"Yeseva One":[["400","7da7657fe5"]],"Alfa Slab One":[["400","d78474ff09"]],"Big Shoulders Display":[["800","22c30ce2f7"]],"Bodoni Moda":[["500","88b0cad69b"]],"Italiana":[["400","471875a925"]],"Marcellus":[["400","9d4869e124"]],"Rozha One":[["400","60439c4573"]],"Shrikhand":[["400","6252d4cd3a"]],"Bowlby One":[["400","c154724c55"]],"Archivo Black":[["400","4eecb62dea"]],"Limelight":[["400","d3ac78191f"]],"Poiret One":[["400","36b233573b"]],"Oleo Script":[["700","b496e43a58"]],"Caveat Brush":[["400","2e2bb9979d"]],"Sansita":[["800","54db195b02"]],"Zilla Slab":[["600","2516ea4390"]],"Unbounded":[["500","d6efb8b41d"]],"Familjen Grotesk":[["600","a3001d27d8"]],"Chonburi":[["400","036c62d576"]],"Averia Serif Libre":[["700","70a1cf4c25"]],"Saira Extra Condensed":[["700","21d41734ff"]],"Calistoga":[["400","c3843755d5"]],"Newsreader":[["400","3dbee31a04"]],"Playfair Display SC":[["700","bcba21db4c"]],"Rubik":[["800","84d878f60f"]],"Gabarito":[["700","4285ceb206"]],"Life Savers":[["800","6599101e81"]],"Mitr":[["500","ca06b93891"]],"Epilogue":[["400 600","facd6bc83f"]],"Jost":[["400 600","35841fe72f"]],"Figtree":[["400 600","dab710cf25"]],"Karla":[["400 600","ca0ae6c1f4"]],"Work Sans":[["400 600","f7b83de3ad"]],"Libre Franklin":[["400 600","f2d133ce3b"]],"Alegreya Sans":[["400","3a70940ea6"],["700","cf71dbe5c7"]],"Cabin":[["400 600","4663223e1e"]],"Mulish":[["400 700","120b6ef06e"]],"Literata":[["400 600","bfd127921b"]],"Instrument Sans":[["400 600","046090ca20"]],"Asap":[["400 600","f18e21d105"]]};
// Motor de los modelos: 14 composiciones distintas. Cada rubro aporta letras, colores y fotos (datos.js).
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(tag,cls,t)=>`<${tag} class="${cls}">${esc(t)}</${tag}>`;
const HOJAS={
 noche:s=>`<header class="cab">${s.F(0,'fondo')}<nav>${s.marca}${s.ir}</nav><div class="txt">${s.h1}${s.p}${s.btn}</div></header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map(o=>`<li>${T('h3','d',o)}${s.ped}</li>`).join('')}</ul></section>
<section class="ban">${s.F(1)}<div>${s.b2}${s.bp}</div></section>${s.fin}${s.pie}`,
 revista:s=>`<header class="cab"><nav>${s.ir}${s.marca}${s.con}</nav>${s.h1.replace(/>([^<]*)</,(_,t)=>'><span>'+t+'</span><')}${s.F(0,'f1')}${s.F(3,'f2')}<div class="txt">${s.p}${s.btn}</div></header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map((o,i)=>`<li>${s.O(i)}${T('h3','d',o)}</li>`).join('')}</ul></section>
<section class="ban"><div>${s.b2}${s.bp}</div>${s.F(1)}</section>${s.fin}${s.pie}`,
 cartel:s=>`<header class="cab"><nav>${s.ir}${s.con}</nav><div class="gig d">${esc(s.name)}</div>${s.F(0,'f1')}<div class="txt">${s.h1}${s.p}${s.btn}</div></header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map((o,i)=>`<li>${s.O(i)}${T('h3','d',o)}</li>`).join('')}</ul></section>
<section class="ban">${s.F(1)}<div>${s.b2}${s.bp}</div></section>${s.fin}${s.pie}`,
 oficio:s=>`<header class="cab">${s.F(0,'fondo')}<nav>${s.marca}${s.con}</nav><div class="txt">${s.h1}<div class="fila">${s.btn}${s.p}</div></div></header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map((o,i)=>`<li>${T('h3','d',o)}${s.O(i)}</li>`).join('')}</ul></section>
<section class="ban"><div>${s.b2}${s.bp}</div>${s.F(1)}</section>${s.fin}${s.pie}`,
 mostrador:s=>`<header class="cab"><div class="lado"><nav>${s.marca}${s.ir}</nav>${s.h1}<div>${s.p}${s.btn}</div></div>${s.F(0,'f1')}</header>
<section class="lis" id="lista"><ul>${s.op.map((o,i)=>`<li>${s.O(i)}<div>${T('h3','d',o)}${s.ped}</div></li>`).join('')}</ul></section>
<section class="ban">${s.b2}${s.bp}</section>${s.fin}${s.pie}`,
 etiqueta:s=>`<header class="cab">${s.F(0,'fondo')}<div class="rot${['estetica-facial','catering'].includes(s.id)?' der':''}">${s.marca}<hr>${s.h1}${s.p}${s.btn}</div></header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map(o=>T('li','d',o)).join('')}</ul></section>
<section class="ban">${s.F(1)}<div>${s.b2}${s.bp}</div>${s.F(3)}</section>${s.fin}${s.pie}`,
 damero:s=>`<header class="cab"><div class="c1">${s.marca}${s.h1}</div>${s.F(0,'c2')}<div class="c3">${s.p}${s.btn}</div>${s.F(3,'c4')}${s.F(4,'c5')}</header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map(o=>T('li','d',o)).join('')}</ul></section>
<section class="ban">${s.F(1)}<div>${s.b2}${s.bp}</div></section>${s.fin}${s.pie}`,
 afiche:s=>`<header class="cab"><nav>${s.marca}${s.con}</nav>${s.h1}${s.F(0,'f1')}<div class="txt">${s.p}${s.btn}</div></header>
<section class="lis" id="lista"><ul>${s.op.map(o=>T('li','d',o)).join('')}</ul></section>
<section class="ban">${s.F(1,'a')}${s.F(3,'b')}<div>${s.b2}${s.bp}</div></section>${s.fin}${s.pie}`,
 carta:s=>`<header class="cab"><div class="col">${s.marca}${s.h1}${s.p}<ul id="lista">${s.op.map(o=>`<li><span class="d">${esc(o)}</span>${s.ped}</li>`).join('')}</ul>${s.btn}</div>${s.F(0,'f1')}</header>
<section class="ban"><div>${s.b2}${s.bp}</div>${s.F(1,'a')}${s.F(3,'b')}</section>${s.fin}${s.pie}`,
 diario:s=>`<header class="cab"><div class="tit d">${esc(s.name)}</div><nav><span>${esc(s.sector)}</span><span>${esc(s.where)}</span></nav><div class="tapa">${s.h1}${s.F(0,'f1')}<div class="txt">${s.p}${s.btn}</div></div></header>
<section class="lis" id="lista"><ul>${s.op.map((o,i)=>`<li>${s.O(i)}${T('h3','d',o)}${s.ped}</li>`).join('')}</ul></section>
<section class="ban"><div>${s.b2}${s.bp}</div>${s.F(1)}</section>${s.fin}${s.pie}`,
 album:s=>`<header class="cab"><nav>${s.marca}${s.con}</nav><div class="txt">${s.h1}${s.p}${s.btn}</div><div class="fot">${s.F(0,'a')}${s.F(3,'b')}${s.F(4,'c')}</div></header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map(o=>T('li','d',o)).join('')}</ul></section>
<section class="ban">${s.F(1)}<div>${s.b2}${s.bp}</div></section>${s.fin}${s.pie}`,
 ventana:s=>`<header class="cab"><nav>${s.ir}${s.marca}${s.con}</nav><div class="tres">${s.h1}${s.F(0,'f1')}<div class="txt">${s.p}${s.btn}</div></div></header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map(o=>`<li>${T('h3','d',o)}</li>`).join('')}</ul></section>
<section class="ban"><div>${s.b2}${s.bp}</div>${s.F(1)}</section>${s.fin}${s.pie}`,
 tira:s=>`<header class="cab"><nav>${s.marca}${s.con}</nav><div class="pel">${s.F(0)}${s.F(3)}${s.F(4)}${s.F(5)}</div><div class="txt">${s.h1}<div>${s.p}${s.btn}</div></div></header>
<section class="lis" id="lista">${s.h2}<ul>${s.op.map(o=>`<li>${T('h3','d',o)}${s.ped}</li>`).join('')}</ul></section>
<section class="ban">${s.F(1)}<div>${s.b2}${s.bp}</div></section>${s.fin}${s.pie}`,
 ficha:s=>`<header class="cab"><nav>${s.marca}<span>${esc(s.sector)}</span>${s.con}</nav><div class="cu">${s.h1}${s.F(0,'f1')}<div class="tar">${s.p}<ul id="lista">${s.op.map(o=>T('li','d',o)).join('')}</ul>${s.btn}</div></div></header>
<section class="ban">${s.F(1)}<div>${s.b2}${s.bp}</div>${s.F(3)}</section>${s.fin}${s.pie}`
};
const pageCSS=`
.m{container-type:inline-size;background:var(--p);color:var(--i);font:400 18px/1.6 var(--ft);overflow:hidden;text-align:left;-webkit-font-smoothing:antialiased}
.m *{box-sizing:border-box;margin:0;padding:0}
.m img{display:block;width:100%;height:100%;object-fit:cover}
.m figure{overflow:hidden;background:var(--t)}
.m ul{list-style:none}
.m a{color:inherit}
.m p{text-wrap:pretty;white-space:pre-line}
.m .d{font-family:var(--fd);font-weight:var(--fw);letter-spacing:var(--ls);line-height:var(--lh);text-transform:var(--tt);text-wrap:balance;overflow-wrap:break-word;word-spacing:.09em}
.m :is(header,section,li,.txt,.fila)>*{min-width:0}
.m nav{display:flex;justify-content:space-between;align-items:center;gap:28px}
.m nav a{text-decoration:none;display:inline-flex;align-items:center;min-height:44px}
.m nav a:hover,.m .ped:hover{text-decoration:underline;text-underline-offset:6px}
.m .marca{font-size:calc(34px*var(--k)*var(--mk));line-height:1}
.m h1{--max:150px;--av:90;font-size:min(calc(var(--max)*var(--k)*var(--n)),calc(var(--av)*1cqw/var(--w)))}
.m h2{font-size:calc(clamp(38px,5cqw,76px)*var(--k))}
.m h3{font-size:calc(clamp(24px,2.5cqw,36px)*var(--k))}
.m .btn{display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:12px 30px;background:var(--a);color:var(--o);text-decoration:none;font-weight:600;line-height:1.2}
.m .btn:hover{filter:brightness(.9)}
.m .btn:focus-visible,.m a:focus-visible{outline:3px solid currentColor;outline-offset:4px}
.m .ped{flex:none;text-underline-offset:5px;padding:10px 0;white-space:nowrap}
.m .fin{padding:120px 5cqw 110px}
.m .fin .d{font-size:calc(clamp(32px,4.4cqw,64px)*var(--k));max-width:22em;margin-bottom:38px;line-height:max(var(--lh),1.08)}
.edita figure,.edita a{cursor:pointer}.edita .cab:after{pointer-events:none}.edita figure:hover img{filter:brightness(.82)}
.m .pie{display:flex;flex-wrap:wrap;gap:10px 40px;justify-content:space-between;padding:26px 5cqw 34px;font-size:16px}

.noche{background:var(--d);color:var(--l)}
.noche .cab{position:relative;min-height:800px;display:grid;grid-template-rows:auto 1fr}
.noche .fondo{position:absolute;inset:0}.noche .cab:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--d) 2%,transparent 72%),linear-gradient(0deg,var(--d),transparent 34%),linear-gradient(180deg,color-mix(in srgb,var(--d) 82%,transparent),transparent 20%);opacity:.92}
.noche nav,.noche .txt{position:relative;z-index:1}.noche nav{padding:26px 6cqw}
.noche .txt{align-self:center;padding:10px 6cqw 70px;max-width:62cqw}.noche h1{--max:132px;--av:52}.noche .cab p{font-size:20px;max-width:410px;margin:28px 0 34px}
.noche .btn{border-radius:4px}
.noche .lis{padding:90px 6cqw 110px;display:grid;grid-template-columns:4fr 7fr;gap:7cqw}
.noche li{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:26px 0;border-top:1px solid color-mix(in srgb,var(--l) 30%,transparent)}.noche li:last-child{border-bottom:1px solid color-mix(in srgb,var(--l) 30%,transparent)}.noche .ped{color:var(--s)}
.noche .ban{display:grid;grid-template-columns:7fr 5fr;min-height:560px}.noche .ban div{background:var(--a);color:var(--o);padding:6cqw 5cqw;display:flex;flex-direction:column;justify-content:flex-end;gap:20px}
.noche .pie{border-top:1px solid color-mix(in srgb,var(--l) 30%,transparent)}

.revista nav{grid-column:1/-1;display:grid;grid-template-columns:1fr auto 1fr;padding:24px 0}.revista nav>:last-child{justify-self:end}.revista .marca{font-size:calc(42px*var(--k)*var(--mk))}
.revista .cab{display:grid;grid-template-columns:repeat(12,1fr);column-gap:20px;padding:0 4cqw}
.revista .f1{grid-column:6/11;grid-row:2/4;height:720px}.revista .f2{grid-column:11/13;grid-row:3;align-self:end;height:260px}
.revista h1{--max:172px;--av:48;grid-column:1/9;grid-row:2;align-self:end;z-index:1;padding-top:80px;line-height:calc(var(--ba) + .87)}.revista h1 span{background:linear-gradient(var(--p),var(--p)) 0 calc((var(--up) - .84)*1em)/100% calc((var(--ba) + .88)*1em) no-repeat;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:0 .16em 0 0}
.revista .txt{grid-column:1/5;grid-row:3;padding:40px 0 10px}.revista .txt p{max-width:340px;margin-bottom:28px}.revista .btn{border-radius:40px}
.revista .lis{padding:130px 4cqw 120px}.revista .lis h2,.revista .ban h2{font-size:calc(clamp(44px,6.4cqw,100px)*var(--k))}
.revista .lis ul{display:grid;grid-template-columns:5fr 4fr 3fr;gap:20px;margin-top:56px;align-items:start}.revista .lis figure{height:520px}.revista li:nth-child(2) figure{height:400px}.revista li:nth-child(3) figure{height:300px}.revista h3{margin-top:18px}
.revista .ban{background:var(--t);display:grid;grid-template-columns:7fr 5fr;align-items:center}.revista .ban figure{height:660px}.revista .ban div{padding:60px 7cqw}.revista .ban p{max-width:420px;margin-top:26px}
.revista .fin{text-align:center}.revista .fin .d{margin-inline:auto}

.cartel{background:var(--t)}
.cartel .cab{padding:0 3cqw 3cqw}.cartel nav{padding:18px 1cqw}.cartel .gig{font-size:min(330px,93cqw/var(--wp),max(93cqw/var(--wn),110px));line-height:.95;text-align:center;color:var(--a);position:relative;z-index:1;margin-bottom:-.2em}
.cartel .f1{height:min(50cqw,680px);border-radius:28px}.cartel .txt{display:grid;grid-template-columns:7fr 4fr auto;gap:40px;align-items:end;padding:34px 1cqw 16px}.cartel h1{--max:78px;--av:50}.cartel .btn{border-radius:60px;background:var(--d);color:var(--l)}
.cartel .lis{background:var(--d);color:var(--l);padding:110px 4cqw 120px;border-radius:28px 28px 0 0}.cartel .lis ul{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:54px}.cartel .lis figure{aspect-ratio:4/5;border-radius:20px}.cartel h3{margin-top:20px}
.cartel .ban{background:var(--p);color:var(--i);padding:110px 4cqw;display:grid;grid-template-columns:5fr 6fr;gap:7cqw;align-items:center}.cartel .ban figure{height:600px;border-radius:24px}.cartel .ban p{margin-top:26px;font-size:20px;max-width:440px}
.cartel .fin{background:var(--a);color:var(--o)}

.oficio{background:var(--p)}
.oficio .cab{background:var(--d);color:var(--l);position:relative;min-height:800px;display:flex;flex-direction:column;justify-content:space-between}.oficio .fondo{position:absolute;inset:0}.oficio .cab:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--d),transparent 88%),linear-gradient(180deg,color-mix(in srgb,var(--d) 85%,transparent),transparent 20%);opacity:.88}
.oficio nav,.oficio .txt{position:relative;z-index:1}.oficio nav{padding:24px 4cqw}.oficio .marca{color:var(--s)}.oficio nav .con{border:2px solid;padding:6px 22px;border-radius:6px;font-weight:600}
.oficio .txt{padding:0 4cqw 48px}.oficio h1{--max:190px;--av:84;max-width:86cqw}.oficio .fila{display:flex;gap:40px;align-items:center;margin-top:34px}.oficio .fila p{font-size:20px;max-width:460px}.oficio .btn{border-radius:6px;min-height:60px;background:var(--s);color:var(--d);flex:none}
.oficio .lis{padding:100px 4cqw 110px}.oficio .lis h2,.oficio .ban h2{font-size:calc(clamp(44px,6.4cqw,100px)*var(--k))}.oficio .lis ul{margin-top:44px}.oficio li{display:grid;grid-template-columns:1fr 300px;gap:30px;align-items:center;border-top:3px solid;padding:20px 0}.oficio li:last-child{border-bottom:3px solid}.oficio li figure{height:150px;border-radius:6px}.oficio h3{font-size:calc(clamp(28px,3.4cqw,52px)*var(--k))}
.oficio .ban{background:var(--s);color:var(--d);display:grid;grid-template-columns:7fr 5fr}.oficio .ban div{padding:100px 4cqw}.oficio .ban p{margin-top:32px;font-size:21px;max-width:540px}.oficio .ban figure{min-height:540px}
.oficio .fin,.oficio .pie{background:var(--d);color:var(--l)}

.mostrador .cab{display:grid;grid-template-columns:1fr 1fr;min-height:820px}.mostrador .f1{position:relative}.mostrador .f1 img{position:absolute;inset:0}.mostrador .lado{background:var(--a);color:var(--o);padding:24px 4cqw 56px;display:flex;flex-direction:column;justify-content:space-between;gap:40px}.mostrador h1{--max:124px;--av:41}.mostrador .lado p{font-size:20px;max-width:420px;margin-bottom:30px}.mostrador .lado .btn{background:var(--o);color:var(--a);border-radius:0}
.mostrador .lis ul{display:grid;grid-template-columns:repeat(3,1fr)}.mostrador .lis figure{height:400px}.mostrador .lis li div{padding:26px 4cqw 44px;border-right:1px solid color-mix(in srgb,var(--i) 25%,transparent)}.mostrador .lis li:last-child div{border:0}.mostrador .ped{display:inline-block;margin-top:8px}
.mostrador .ban{background:var(--t);padding:120px 4cqw;display:grid;grid-template-columns:7fr 4fr;gap:6cqw;align-items:end}.mostrador .ban h2{font-size:calc(clamp(46px,8cqw,124px)*var(--k))}.mostrador .ban p{font-size:20px}
.mostrador .fin .btn{border-radius:0}

.etiqueta .cab{position:relative;min-height:860px;display:grid;align-items:center;padding:60px 5cqw}.etiqueta .fondo{position:absolute;inset:0}
.etiqueta .der{justify-self:end}
.etiqueta .rot{position:relative;background:var(--p);width:min(560px,100%);padding:54px 50px 58px;text-align:center;outline:1px solid var(--i);outline-offset:-14px}.etiqueta .marca{font-size:calc(46px*var(--k)*var(--mk));text-decoration:none;color:var(--a)}.etiqueta hr{border:0;border-top:1px solid;margin:24px auto 28px;width:70px}.etiqueta h1{--max:66px;--av:33}.etiqueta .rot p{margin:22px 0 30px}
.etiqueta .lis{padding:120px 5cqw;text-align:center}.etiqueta .lis h2{font-size:calc(clamp(28px,2.8cqw,40px)*var(--k));color:var(--a)}.etiqueta li{font-size:calc(clamp(40px,6.6cqw,104px)*var(--k));margin-top:18px}
.etiqueta .ban{display:grid;grid-template-columns:3fr 4fr 3fr;align-items:stretch;background:var(--a);color:var(--o)}.etiqueta .ban figure{height:560px}.etiqueta .ban div{padding:50px 4cqw;align-self:center;text-align:center}.etiqueta .ban h2{font-size:calc(clamp(34px,4cqw,60px)*var(--k))}.etiqueta .ban p{margin-top:22px}
.etiqueta .fin{text-align:center}.etiqueta .fin .d{margin-inline:auto}

.damero .cab{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:440px 380px}.damero .c1{grid-column:1/3;background:var(--d);color:var(--l);padding:28px 3cqw 34px;display:flex;flex-direction:column;justify-content:space-between}.damero .marca{text-decoration:none}.damero h1{--max:104px;--av:42}.damero .c2{grid-column:3/5}.damero .c3{grid-column:3/5;grid-row:2;order:3;background:var(--s);color:var(--d);padding:34px 3cqw;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}.damero .c3 p{font-size:21px;line-height:1.45;max-width:520px}.damero .btn{border-radius:0;background:var(--d);color:var(--l)}.damero .c4{grid-column:1;grid-row:2}.damero .c5{grid-column:2;grid-row:2}
.damero .lis{padding:110px 3cqw;display:grid;grid-template-columns:1fr 1fr;gap:3cqw}.damero .lis h2{font-size:calc(clamp(28px,2.8cqw,42px)*var(--k))}.damero li{font-size:calc(clamp(32px,4.2cqw,64px)*var(--k));padding-bottom:20px}
.damero .ban{display:grid;grid-template-columns:1fr 1fr}.damero .ban figure{height:580px}.damero .ban div{background:var(--a);color:var(--o);padding:34px 3cqw;display:flex;flex-direction:column;justify-content:space-between}.damero .ban p{font-size:20px;max-width:460px}
.damero .fin{padding-inline:3cqw}.damero .pie{padding-inline:3cqw}

.afiche{background:var(--s);color:var(--d)}
.afiche .cab{display:grid;grid-template-columns:1fr min(38cqw,540px) 1fr;padding:0 4cqw 70px}.afiche nav{grid-column:1/-1;padding:22px 0}.afiche h1{--max:210px;--av:88;grid-column:1/-1;grid-row:2;text-align:center;z-index:1;margin-bottom:-.16em}.afiche .f1{grid-column:2;grid-row:3;height:560px;border-radius:300px}.afiche .txt{grid-column:3;grid-row:3;align-self:end;padding-left:3cqw}.afiche .txt p{margin-bottom:26px}.afiche .btn{border-radius:60px;background:var(--d);color:var(--l)}
.afiche .lis{background:var(--d);color:var(--s);padding:60px 4cqw}.afiche .lis ul{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px 50px}.afiche li{font-size:calc(clamp(28px,3.4cqw,50px)*var(--k))}
.afiche .ban{padding:110px 4cqw;display:grid;grid-template-columns:4fr 3fr 5fr;gap:3cqw;align-items:end}.afiche .ban .a{height:560px;border-radius:300px 300px 0 0}.afiche .ban .b{height:340px;border-radius:0 0 300px 300px}.afiche .ban p{margin-top:24px;font-size:20px}
.afiche .fin{background:var(--p);color:var(--i);text-align:center}.afiche .fin .d{margin-inline:auto}.afiche .pie{background:var(--p);color:var(--i)}

.carta .cab{display:grid;grid-template-columns:6fr 5fr;align-items:stretch}.carta .col{padding:44px 6cqw 70px 5cqw}.carta .marca{text-decoration:none;color:var(--a);font-size:calc(40px*var(--k)*var(--mk));display:inline-block}.carta h1{--max:92px;--av:44;margin:70px 0 24px}.carta .col p{max-width:470px}.carta li{display:flex;justify-content:space-between;align-items:baseline;gap:18px;padding:16px 0;border-bottom:2px dotted color-mix(in srgb,var(--i) 45%,transparent)}.carta li .d{font-size:calc(clamp(24px,2.4cqw,34px)*var(--k))}.carta .col ul{margin:44px 0 40px}.carta .btn{border-radius:12px}.carta .f1{min-height:860px;border-radius:0 0 0 180px}
.carta .ban{padding:120px 5cqw 130px;display:grid;grid-template-columns:5fr 3fr 3fr;gap:22px;align-items:end}.carta .ban div{padding-right:4cqw;align-self:center}.carta .ban p{margin-top:24px;max-width:420px}.carta .ban .a{height:480px;border-radius:120px 0 0 0}.carta .ban .b{height:360px;border-radius:0 0 120px 0}
.carta .fin,.carta .pie{background:var(--a);color:var(--o)}.carta .fin .btn{background:var(--o);color:var(--a)}

.diario .cab{padding:20px 4cqw 0}.diario .tit{font-size:min(190px,80cqw/var(--wp),max(80cqw/var(--wn),64px));text-align:center;line-height:1.05}.diario nav{border-block:1px solid;padding:8px 0;margin-top:14px;font-size:16px}
.diario .tapa{display:grid;grid-template-columns:3fr 6fr;gap:28px 2.4cqw;padding:30px 0 70px}.diario h1{--max:112px;--av:88;grid-column:1/-1}.diario .f1{height:560px;grid-column:2;grid-row:2}.diario .txt{grid-column:1;grid-row:2;border-right:1px solid;padding-right:2.4cqw}.diario .txt p{font-size:20px;margin-bottom:28px}.diario .btn{border-radius:0}
.diario .lis{padding:0 4cqw 90px}.diario .lis ul{display:grid;grid-template-columns:repeat(3,1fr);border-top:4px double;padding-top:28px}.diario li{padding:0 2cqw;border-left:1px solid}.diario li:first-child{padding-left:0;border:0}.diario li:last-child{padding-right:0}.diario li figure{height:270px;margin-bottom:16px}
.diario .ban{margin:0 4cqw;border-block:1px solid;padding:60px 0;display:grid;grid-template-columns:5fr 6fr;gap:5cqw;align-items:center}.diario .ban figure{height:480px}.diario .ban p{margin-top:20px;font-size:20px}

.album{background:var(--t)}
.album nav{padding:24px 5cqw;grid-column:1/-1}.album .cab{display:grid;grid-template-columns:5fr 6fr;align-items:center;padding-bottom:90px}.album .txt{padding:20px 0 20px 5cqw;z-index:1}.album h1{--max:128px;--av:46}.album .txt p{font-size:20px;max-width:400px;margin:26px 0 30px}.album .btn{border-radius:30px 26px 32px 24px}
.album .fot{position:relative;height:700px}.album .fot figure,.album .ban figure{position:absolute;background:#fff;padding:14px 14px 54px;box-shadow:0 14px 34px #0003}.album .fot .a{width:58%;height:560px;right:6%;top:0;rotate:3deg}.album .fot .b{width:38%;height:330px;left:3%;top:90px;rotate:-6deg}.album .fot .c{width:36%;height:300px;left:16%;bottom:0;rotate:4deg}
.album .lis{background:var(--p);padding:100px 5cqw;display:grid;grid-template-columns:4fr 7fr;gap:5cqw}.album li{font-size:calc(clamp(34px,4.6cqw,70px)*var(--k));color:var(--a);line-height:1.12}.album li+li{margin-top:.38em}.album li:nth-child(2){padding-left:1.4em}.album li:nth-child(3){padding-left:.6em}
.album .ban{padding:110px 5cqw;display:grid;grid-template-columns:1fr 1fr;gap:6cqw;align-items:center}.album .ban figure{position:static;height:560px;rotate:-2deg}.album .ban p{margin-top:24px;font-size:20px;max-width:440px}
.album .fin{background:var(--a);color:var(--o)}.album .fin .btn{background:var(--o);color:var(--a)}

.ventana nav{display:grid;grid-template-columns:1fr auto 1fr;padding:28px 5cqw}.ventana nav>:last-child{justify-self:end}.ventana .marca{font-size:calc(44px*var(--k)*var(--mk));color:var(--a)}
.ventana .tres{display:grid;grid-template-columns:1fr min(34cqw,480px) 1fr;gap:3.4cqw;padding:26px 5cqw 90px;align-items:end}.ventana h1{--max:92px;--av:25;align-self:start;padding-top:40px}.ventana .f1{height:680px;border-radius:260px 260px 0 0}.ventana .txt p{margin-bottom:28px}.ventana .btn{border-radius:0;background:transparent;color:inherit;border:1px solid}.ventana .btn:hover{background:var(--a);color:var(--o);filter:none}
.ventana .lis{background:var(--a);color:var(--o);padding:90px 5cqw}.ventana .lis h2{text-align:center;margin-bottom:60px}.ventana .lis ul{display:grid;grid-template-columns:repeat(3,1fr)}.ventana li{text-align:center;padding:20px 2cqw}.ventana li+li{border-left:1px solid}
.ventana .ban{display:grid;grid-template-columns:5fr 7fr;align-items:center}.ventana .ban figure{height:680px}.ventana .ban div{padding:50px 5cqw}.ventana .ban p{margin-top:24px;max-width:400px}
.ventana .fin{text-align:center;background:var(--t)}.ventana .fin .d{margin-inline:auto}

.tira .cab nav{padding:22px 3cqw}.tira .marca{font-size:calc(38px*var(--k)*var(--mk))}.tira .pel{display:grid;grid-template-columns:5fr 3fr 4fr 2fr;gap:10px;height:370px}.tira .txt{display:grid;grid-template-columns:8fr 4fr;gap:4cqw;align-items:end;padding:44px 3cqw 90px}.tira h1{--max:156px;--av:60;color:var(--a)}.tira .txt p{margin-bottom:26px}.tira .btn{border-radius:0 24px 0 24px}
.tira .lis{background:var(--i);color:var(--p);padding:90px 3cqw;display:grid;grid-template-columns:5fr 7fr;gap:4cqw}.tira li{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:12px 0}.tira h3{font-size:calc(clamp(28px,3.2cqw,48px)*var(--k))}
.tira .ban{position:relative}.tira .ban figure{height:640px}.tira .ban div{background:var(--p);padding:50px 4cqw 40px 3cqw;width:min(640px,62%);margin-top:-190px;position:relative}.tira .ban p{margin-top:20px}
.tira .fin{padding-inline:3cqw;padding-top:60px}.tira .pie{padding-inline:3cqw;border-top:1px solid}

.ficha .cab nav{padding:20px 4cqw;border-bottom:2px solid}.ficha nav .con{font-weight:600}.ficha .cu{display:grid;grid-template-columns:7fr 5fr;column-gap:4cqw;padding:44px 4cqw 80px}.ficha h1{--max:120px;--av:88;grid-column:1/-1;margin-bottom:44px;max-width:11em}.ficha .f1{height:600px}.ficha .tar{background:var(--s);color:var(--d);padding:38px 3cqw;display:flex;flex-direction:column;justify-content:space-between;clip-path:polygon(0 0,calc(100% - 60px) 0,100% 60px,100% 100%,0 100%)}.ficha .tar p{font-size:20px;padding-right:40px}.ficha .tar li{font-size:calc(clamp(24px,2.3cqw,34px)*var(--k));padding:13px 0;border-top:2px solid}.ficha .btn{border-radius:0;background:var(--d);color:var(--l)}
.ficha .ban{display:grid;grid-template-columns:3fr 5fr 4fr;background:var(--d);color:var(--l)}.ficha .ban figure{height:520px}.ficha .ban div{padding:50px 4cqw;align-self:center}.ficha .ban p{margin-top:22px;max-width:430px}
.ficha .pie{border-top:2px solid}

.noche .fin{display:grid;grid-template-columns:1fr auto;gap:5cqw;align-items:end;padding-inline:6cqw}.noche .fin .d{margin:0}
.oficio .fin{padding-bottom:70px}.oficio .fin .d{font-size:calc(clamp(38px,6cqw,92px)*var(--k))}
.mostrador .fin{display:grid;grid-template-columns:4fr 7fr;gap:6cqw;align-items:center;padding-block:90px}.mostrador .fin .btn{order:-1;justify-self:start;min-height:76px;padding-inline:44px;font-size:20px}.mostrador .fin .d{margin:0;font-size:calc(clamp(26px,3cqw,44px)*var(--k))}
.damero .fin{background:var(--s);color:var(--d);display:flex;flex-direction:column;align-items:flex-end;padding-block:36px 40px;gap:120px}.damero .fin .d{align-self:flex-start;margin:0}
.diario .fin{columns:2;column-gap:5cqw;padding:70px 4cqw}.diario .fin .d{font-size:calc(clamp(26px,2.8cqw,40px)*var(--k))}
.tira .fin{border-top:1px solid;margin:60px 3cqw 0;padding:40px 0 90px;display:flex;justify-content:space-between;gap:5cqw;align-items:flex-start}.tira .fin .d{margin:0;color:var(--a)}.tira .fin .btn{flex:none}
.ficha .fin{display:grid;grid-template-columns:7fr 4fr;gap:5cqw;padding:90px 4cqw}.ficha .fin .d{margin:0;font-size:calc(clamp(28px,3.4cqw,50px)*var(--k))}.ficha .fin .btn{align-self:stretch;font-size:22px;background:var(--a);color:var(--o)}
.carta .fin{border-radius:0 160px 0 0}

@container(max-width:760px){
.noche .fin,.mostrador .fin,.ficha .fin{grid-template-columns:1fr;gap:30px}.mostrador .fin .btn{order:1;justify-self:stretch}.damero .fin{gap:60px;align-items:stretch}.diario .fin{columns:1}.tira .fin{flex-direction:column;margin-inline:5cqw;gap:28px;padding-bottom:70px}.tira .fin .btn{flex:auto}.carta .fin{border-radius:0 80px 0 0}
.m nav{gap:14px}.m .marca{font-size:calc(30px*var(--k)*var(--mk))}.m h1{--max:82px!important;--av:88!important}.m .fin{padding:80px 5cqw}.m .btn{width:100%}.m nav .con{padding-inline:0}.m nav .lar{display:none}
.m .txt p,.m .ban p{max-width:none}
.noche .cab,.oficio .cab{min-height:740px}.noche .fondo{bottom:34%}.noche .cab:after{background:linear-gradient(0deg,var(--d) 40%,transparent 76%),linear-gradient(180deg,color-mix(in srgb,var(--d) 78%,transparent),transparent 18%);opacity:1}.noche .txt{align-self:end;max-width:none;padding-bottom:40px}.noche .lis,.noche .ban{grid-template-columns:1fr;gap:34px}.noche .lis{padding:70px 6cqw}.noche .ban{gap:0}.noche .ban figure{height:360px}.noche .ban div{padding:50px 6cqw}
.revista nav,.ventana nav{grid-template-columns:auto 1fr;padding:16px 5cqw}.revista nav{padding-inline:0}.revista nav>:first-child,.ventana nav>:first-child{display:none}
.revista .cab{display:flex;flex-direction:column;padding:0 5cqw}.revista .marca,.ventana .marca{font-size:calc(34px*var(--k)*var(--mk))}.revista h1{padding-top:12px;margin-bottom:.25em}.revista .f1{height:112cqw}.revista .f2{display:none}.revista .txt{padding-top:28px}.revista .lis{padding:80px 5cqw}.revista .lis ul,.cartel .lis ul,.mostrador .lis ul,.diario .lis ul,.ventana .lis ul{grid-template-columns:1fr;gap:38px;margin-top:34px}.revista .lis li figure{height:88cqw!important}.revista .ban{grid-template-columns:1fr}.revista .ban figure{height:110cqw}
.cartel .cab{padding-inline:4cqw}.cartel .gig{font-size:min(150px,84cqw/var(--wp),max(84cqw/var(--wn),46px))}.cartel .f1{height:108cqw;border-radius:20px}.cartel .txt{grid-template-columns:1fr;gap:18px}.cartel h1{--max:60px!important}.cartel .lis{padding:72px 5cqw}.cartel .ban{grid-template-columns:1fr;padding:72px 5cqw;gap:40px}.cartel .ban figure{height:104cqw}
.oficio .cab:after{background:linear-gradient(0deg,var(--d) 26%,transparent 84%),linear-gradient(180deg,color-mix(in srgb,var(--d) 78%,transparent),transparent 18%);opacity:1}.oficio .fila{flex-direction:column-reverse;align-items:flex-start;gap:22px;margin-top:20px}.oficio .lis{padding:72px 5cqw}.oficio li{grid-template-columns:1fr;gap:14px}.oficio li figure{height:200px}.oficio .ban{grid-template-columns:1fr}.oficio .ban div{padding:72px 5cqw}.oficio .ban figure{min-height:0;height:100cqw}.oficio nav .con{padding:4px 14px}
.mostrador .cab{grid-template-columns:1fr}.mostrador .lado{padding:14px 5cqw 40px;gap:44px}.mostrador .f1{height:110cqw}.mostrador .lis ul{gap:0;margin:0}.mostrador .lis figure{height:76cqw}.mostrador .lis li div{border:0;padding:20px 5cqw 36px}.mostrador .ban{grid-template-columns:1fr;gap:26px;padding:76px 5cqw}
.etiqueta .cab{min-height:0;padding:96px 5cqw 40px}.etiqueta .rot{padding:42px 32px;margin-top:62cqw}.etiqueta h1{--av:66!important;--max:58px!important}.etiqueta .lis{padding:80px 5cqw}.etiqueta .ban{grid-template-columns:1fr 1fr}.etiqueta .ban figure{height:70cqw}.etiqueta .ban div{grid-row:1;grid-column:1/-1}
.damero .cab{grid-template-columns:1fr 1fr;grid-template-rows:auto}.damero .c1{grid-column:1/-1;min-height:86cqw;padding:20px 5cqw 26px;gap:40px}.damero .c2{grid-column:1/-1;height:86cqw}.damero .c3{grid-column:1/-1;grid-row:auto;padding:30px 5cqw;gap:30px;order:0}.damero .c4,.damero .c5{grid-row:auto;grid-column:auto;height:50cqw}.damero .lis,.damero .ban{grid-template-columns:1fr;gap:30px}.damero .lis{padding:72px 5cqw}.damero .ban{gap:0}.damero .ban figure{height:86cqw}.damero .ban div{min-height:80cqw;padding:30px 5cqw;gap:30px}
.afiche .cab{display:flex;flex-direction:column;align-items:center;padding-inline:5cqw}.afiche nav{width:100%}.afiche .f1{width:78cqw;height:104cqw}.afiche .txt{padding:30px 0 0;width:100%}.afiche .ban{grid-template-columns:1fr 1fr;padding:76px 5cqw}.afiche .ban .a{height:84cqw}.afiche .ban .b{height:60cqw}.afiche .ban div{grid-column:1/-1;margin-top:20px}.afiche .lis ul{flex-direction:column}
.carta .cab{display:flex;flex-direction:column}.carta .f1{order:-1;min-height:0;height:92cqw;border-radius:0 0 0 110px}.carta .col{padding:30px 5cqw 60px}.carta h1{margin:34px 0 18px}.carta .ban{grid-template-columns:1fr 1fr;padding:76px 5cqw;gap:14px}.carta .ban div{grid-column:1/-1;padding:0 0 24px}.carta .ban .a{height:66cqw}.carta .ban .b{height:52cqw}
.diario .tapa,.diario .ban{grid-template-columns:1fr}.diario .f1,.diario .txt{grid-column:1;grid-row:auto}.diario .f1{height:88cqw}.diario .txt{border:0;padding:0}.diario li{padding:0;border:0}.diario li figure{height:66cqw}.diario .ban figure{height:80cqw}.diario .tit{font-size:min(120px,86cqw/var(--wp),max(86cqw/var(--wn),40px))}
.album .cab,.album .lis,.album .ban{grid-template-columns:1fr}.album .cab{padding-bottom:60px}.album .txt{padding:10px 5cqw 40px}.album .fot{height:120cqw}.album .fot .a{height:88cqw;width:64%}.album .fot .b{height:54cqw;width:42%;top:26cqw}.album .fot .c{height:52cqw;width:42%;left:8%}.album .fot figure,.album .ban figure{padding:9px 9px 34px}.album .lis,.album .ban{padding:72px 5cqw;gap:30px}.album .ban figure{height:96cqw}.album li:nth-child(n){padding-left:0;padding-bottom:8px}
.ventana .tres{display:flex;flex-direction:column;align-items:stretch;padding:6px 5cqw 60px;gap:30px}.ventana h1{padding:0;text-align:center}.ventana .f1{height:120cqw;border-radius:50cqw 50cqw 0 0}.ventana .lis{padding:70px 5cqw}.ventana .lis h2{margin:0}.ventana .lis ul{gap:0}.ventana li+li{border-left:0;border-top:1px solid}.ventana .ban{display:flex;flex-direction:column-reverse;align-items:stretch}.ventana .ban figure{height:110cqw}
.tira .cab nav{padding:14px 5cqw}.tira .pel{grid-template-columns:3fr 2fr;grid-template-rows:62cqw 40cqw;height:auto;gap:8px}.tira .pel figure:nth-child(3){grid-column:2;grid-row:2}.tira .pel figure:nth-child(4){grid-column:1;grid-row:2}.tira .txt,.tira .lis{grid-template-columns:1fr;gap:26px;padding:34px 5cqw 66px}.tira .lis{padding-top:66px}.tira .ban figure{height:100cqw}.tira .ban div{width:88%;margin-top:-90px;padding:34px 5cqw 10px}
.ficha nav span{display:none}.ficha .cu{display:flex;flex-direction:column;gap:26px;padding:30px 5cqw 60px}.ficha h1{margin:0}.ficha .f1{height:80cqw}.ficha .tar{padding:32px 5cqw;gap:30px}.ficha .ban{grid-template-columns:1fr 1fr}.ficha .ban figure{height:64cqw}.ficha .ban div{grid-column:1/-1;grid-row:1;padding:60px 5cqw}
}
`;
// s: datos de la página · e: estilo del modelo {hoja, letra, texto, col:[papel,tinta,acento,sobreAcento,tono,fondo,sobreFondo,vivo]} · fotos: [{u,a,p}]
function armar(s,e,fotos,modo){
 const L=LETRAS[e.letra],W=t=>Math.max(...t.split(/\s+/).map(x=>x.length),4),n=Math.max(.5,Math.min(1.08,Math.sqrt(17/s.title.length)));
 const ancho=t=>(t.length*L.e).toFixed(2),propias=s.fotos||{};
 const pool=fotos.p,lista=pool.map((_,i)=>pool[(i+s.k)%pool.length]);
 const fig=(f,c,n)=>{if(propias[n])f={u:propias[n],a:s.name+' · '+s.sector};return `<figure class="${c}" data-f="${n}"><img src="${esc(f.u)}" alt="${esc(f.a)}"${f.p?` style="object-position:${f.p}"`:''}></figure>`},O=i=>fig(fotos.o[i],'','o'+i),orden=[0,1,,2,3,4],F=(i,c='')=>fig(lista[orden[i]%lista.length],c,'p'+orden[i]);
 const wa=modo==='archivo'?` href="https://wa.me/${s.phone.replace(/\D/g,'')}?text=${encodeURIComponent('Hola, me interesa '+s.title+'.')}"`:' href="#contacto"';
 const v={...s,F,O,op:[s.one,s.two,s.three],marca:`<a class="marca d" href="#">${esc(s.name)}</a>`,ir:`<a href="#lista">${esc(s.menu)}</a>`,con:`<a class="con${s.name.length+s.cta.length>30?' lar':''}"${wa}>${esc(s.cta)}</a>`,
  h1:T('h1','d',s.title),p:T('p','',s.intro),btn:`<a class="btn"${wa}>${esc(s.cta)}</a>`,ped:`<a class="ped"${wa}>Consultar</a>`,h2:T('h2','d',s.list),b2:T('h2','d',s.band),bp:T('p','',s.bandText)};
 v.fin=`<section class="fin" id="contacto">${T('p','d',s.close)}${v.btn}</section>`;
 v.pie=`<footer class="pie"><span>${esc(s.where)}</span>${s.ig?`<a href="https://www.instagram.com/${esc(s.ig)}/">@${esc(s.ig)}</a>`:modo==='archivo'?'':'<span>@tunegocio</span>'}</footer>`;
 const c=e.col,css=`--p:${c[0]};--i:${c[1]};--a:${c[2]};--o:${c[3]};--t:${c[4]};--d:${c[5]};--l:${c[6]};--s:${c[7]};--fd:'${e.letra}',serif;--ft:'${e.texto}',sans-serif;--fw:${L.w||400};--ls:${L.ls||'-.02em'};--lh:${L.lh||1};--tt:${L.tt||'none'};--k:${Math.pow(.5/L.e,.75).toFixed(2)};--n:${n.toFixed(2)};--w:${(W(s.title)*L.e+.15).toFixed(2)};--wn:${ancho(s.name)};--wp:${(W(s.name)*L.e+.1).toFixed(2)};--mk:${Math.max(.62,Math.min(1,Math.sqrt(16/s.name.length))).toFixed(2)};--up:${L.up||.9};--ba:${L.ba||.25}`;
 return `<div class="m ${e.hoja}" style="${esc(css)}">${HOJAS[e.hoja](v)}</div>`;
}
// Editor: formulario, vista previa, proyectos guardados y descarga.
const $=id=>document.getElementById(id);
// Cada combinación repite los ocho colores ya revisados de un rubro. La 0 son los del modelo.
const collections=[['Los del modelo'],['Vino y rosa','peluqueria'],['Verde y durazno','podologia'],['Frambuesa','manicura'],['Ladrillo y mostaza','barberia'],['Oliva y arena','masajes'],['Violeta y durazno','depilacion'],['Bosque y dorado','catering'],['Azul y amarillo','limpieza'],['Petróleo y naranja','plomeria'],['Rojo y celeste','lavadero'],['Índigo y lima','celulares'],['Cobalto y sol','clases'],['Negro y ámbar','electricidad'],['Terracota','artesanias'],['Noche y menta','sublimacion'],['Grafito y naranja','indumentaria'],['Pizarra y dorado','fotografia']];
const labels={name:'Nombre del negocio',sector:'Rubro o especialidad',title:'Título principal',intro:'Texto de presentación',cta:'Texto del botón',menu:'Enlace del menú',list:'Título de la lista',one:'Primera opción',two:'Segunda opción',three:'Tercera opción',band:'Título de la segunda parte',bandText:'Texto de la segunda parte',close:'Frase de cierre',where:'Zona, horario o modalidad',phone:'WhatsApp con código de país',ig:'Instagram sin @ (opcional)'};
const limit={name:48,sector:55,title:78,intro:240,cta:40,menu:24,list:48,one:76,two:76,three:76,band:78,bandText:240,close:240,where:90,phone:24,ig:30};
const groups={name:'Portada',menu:'Lo que ofrecés',band:'Más abajo',where:'Contacto'};
const largos=['intro','bandText','close'];
const partes={menu:'s.ir',list:'s.h2'};
let state,dirty=false,timer,reading=false,slot='p0';
const nuevo=(id,k)=>({...ejemplo(id,k),color:0,fotos:{}});
const estilo=s=>{const e=modelo(s.id,s.k);return s.color?{...e,col:modelo(collections[s.color][1],0).col}:e};
// Solo las fotos de las etiquetas: un texto escrito por la persona llega escapado y nunca coincide.
const FOTO=/(<img src=")(recursos\/foto-[a-z0-9]+\.webp)/g;
const fotosDe=id=>Object.fromEntries(Object.entries(FOTOS[id]).map(([t,l])=>[t,l.map(([u,a,p])=>({u:'recursos/foto-'+u+'.webp',a,p}))]));
const usado=key=>!partes[key]||HOJAS[modelo(state.id,state.k).hoja].toString().includes(partes[key]);
function node(tag,cls,content){
 const el=document.createElement(tag);if(cls)el.className=cls;
 if(content!==undefined)el.textContent=content;
 return el;
}
async function traer(url){
 const r=await fetch(url);if(!r.ok)throw Error(url);
 return r;
}
const letras={};
// Baja las dos letras del modelo una sola vez; sirven para la vista previa y para la web descargada.
function letra(nombre){
 return letras[nombre]||=Promise.all(ARCHIVOS[nombre].map(async([peso,archivo])=>{
  const datos=await (await traer('recursos/letra-'+archivo+'.woff2')).arrayBuffer();
  document.fonts.add(await new FontFace(nombre,datos.slice(0),{weight:peso}).load());
  return [peso,datos];
 })).catch(error=>{delete letras[nombre];throw error});
}
// La vista previa vive aparte para que los estilos del editor no la toquen.
const raiz=$('preview').attachShadow({mode:'open'}),style=node('style'),marco=node('div'),lienzo=node('div','edita');
style.textContent=pageCSS;
marco.style.cssText='overflow:hidden;position:relative';
lienzo.style.cssText='transform-origin:0 0;position:absolute;left:0;top:0';
marco.append(lienzo);raiz.append(style,marco);
function medir(){
 // raiz.host es la vista previa, también cuando el aviso de marco ajeno ya la sacó de la página.
 const ancho=raiz.host.classList.contains('phone')?390:1366,escala=raiz.host.clientWidth/ancho;
 lienzo.style.width=ancho+'px';lienzo.style.transform='scale('+escala+')';
 marco.style.height=Math.ceil(lienzo.offsetHeight*escala)+'px';
}
new ResizeObserver(medir).observe($('preview'));
function preview(){
 const t=node('template');
 // Los estilos se aplican por código porque esta página no admite estilos escritos en el HTML.
 t.innerHTML=armar(state,estilo(state),fotosDe(state.id),'muestra').replaceAll(' style="',' data-s="');
 for(const el of t.content.querySelectorAll('[data-s]')){el.style.cssText=el.dataset.s;delete el.dataset.s}
 for(const fig of t.content.querySelectorAll('figure')){
  const antes=lienzo.querySelector('[data-f="'+fig.dataset.f+'"] img'),img=fig.firstChild;
  if(antes&&antes.getAttribute('src')===img.getAttribute('src')){antes.alt=img.alt;antes.style.cssText=img.style.cssText;fig.replaceChildren(antes)}
 }
 lienzo.replaceChildren(t.content);medir();
}
function fotosPanel(){
 $('fotos').replaceChildren(...[...new Map([...lienzo.querySelectorAll('figure')].map(f=>[f.dataset.f,f])).values()].map((fig,i)=>{
  const id=fig.dataset.f,wrap=node('div'),b=node('button'),img=node('img');
  img.src=fig.firstChild.getAttribute('src');img.alt='';
  b.type='button';b.append(img,node('span','',id==='p0'?'Portada':'Foto '+(i+1)));
  b.setAttribute('aria-label','Cambiar '+(id==='p0'?'la foto de portada':'la foto '+(i+1)));
  b.onclick=()=>elegir(id);wrap.append(b);
  if(state.fotos[id]){
   const q=node('button','quitar','Quitar');q.type='button';q.setAttribute('aria-label','Volver a la foto de ejemplo en '+(id==='p0'?'la portada':'la foto '+(i+1)));
   q.onclick=()=>{delete state.fotos[id];dirty=true;preview();fotosPanel()};wrap.append(q);
  }
  return wrap;
 }));
}
function elegir(id){if(reading)return;slot=id;$('photo').value='';$('photo').click()}
lienzo.addEventListener('click',event=>{
 event.preventDefault();
 if(event.target.closest('a'))return;
 const fig=event.target.closest('figure');if(fig)elegir(fig.dataset.f);
});
function gallery(){
 const id=$('trade').value;
 $('cards').replaceChildren(...[0,1,2].map(k=>{
  const s=ejemplo(id,k),card=node('article'),info=node('div','text'),use=node('button','primary','Usar este modelo'),img=node('img');
  img.src='recursos/vista-'+id+'-'+k+'.webp';img.width=760;img.height=473;img.alt='Muestra de '+s.title;
  use.setAttribute('aria-label','Usar el modelo '+s.title);
  use.onclick=()=>begin(nuevo(id,k));
  info.append(node('h3','',s.title),use);card.append(img,info);return card;
 }));
}
let lastGroup='';
for(const [id,entry] of Object.entries(catalog)){
 if(lastGroup!==entry.group){const group=node('optgroup');group.label=entry.group;$('trade').append(group);lastGroup=entry.group}
 $('trade').lastElementChild.append(new Option(entry.label,id));
}
$('trade').onchange=gallery;
$('color').replaceChildren(...collections.map(([label])=>new Option(label)));
for(const [key,label] of Object.entries(labels)){
 if(groups[key])$('inputs').append(node('h3','',groups[key]));
 const wrap=node('label','',label),input=node(largos.includes(key)?'textarea':'input');
 input.id='f-'+key;input.maxLength=limit[key];
 if(largos.includes(key))input.rows=4;
 if(key==='phone'){input.type='tel';input.placeholder='Ej. +54 9 11 1234 5678'}
 input.oninput=()=>{state[key]=input.value;dirty=true;preview()};
 wrap.append(input);$('inputs').append(wrap);
}
function notice(msg){
 clearTimeout(timer);$('notice').textContent=msg;
 timer=setTimeout(()=>$('notice').textContent='',6000);
}
async function begin(s){
 state=s;dirty=false;
 $('gallery').hidden=true;$('studio').hidden=false;
 $('editing').textContent=catalog[s.id].label+' · '+catalog[s.id].parts[s.k+1];
 $('guide').textContent='Reemplazá los ejemplos por tus datos y las fotos por las tuyas. Guardá el proyecto antes de salir.';
 $('prompt').textContent='Trabajo en '+catalog[s.id].label+'. Quiero una página sobre «'+catalog[s.id].parts[s.k+1]+'». Pedime mis datos comerciales de a uno. Después escribí un título corto, una presentación de dos frases, tres opciones, una frase de cierre y un llamado a la acción. No inventes precios ni testimonios.';
 $('color').selectedIndex=s.color;
 for(const key of Object.keys(labels)){$('f-'+key).value=s[key];$('f-'+key).parentElement.hidden=!usado(key)}
 preview();fotosPanel();$('preview').scrollTop=0;window.scrollTo(0,0);
 const e=estilo(s);
 try{await Promise.all([letra(e.letra),letra(e.texto)]);medir()}
 catch{notice('No se pudieron cargar las letras. Revisá tu conexión y volvé a abrir el modelo.')}
}
$('color').onchange=()=>{state.color=$('color').selectedIndex;dirty=true;preview()};
for(const id of ['wide','narrow'])$(id).onclick=()=>{
 $('preview').classList.toggle('phone',id==='narrow');
 for(const tab of ['wide','narrow'])$(tab).setAttribute('aria-pressed',String(tab===id));
 medir();
};
$('back').onclick=()=>{
 if(reading||dirty&&!confirm('¿Salir sin guardar los últimos cambios?'))return;
 dirty=false;$('gallery').hidden=false;$('studio').hidden=true;window.scrollTo(0,0);
};
window.addEventListener('beforeunload',event=>{
 if(dirty){event.preventDefault();event.returnValue=true}
});
function download(blob,name){
 const url=URL.createObjectURL(blob),a=node('a');
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),20000);
}
$('save').onclick=()=>{
 if(reading)return;
 download(new Blob([JSON.stringify({version:2,...state})],{type:'application/json'}),state.id+'-'+(state.k+1)+'.json');
 dirty=false;notice('Conservá el archivo JSON para volver a abrir tu proyecto.');
};
const digits=phone=>phone.replace(/[^0-9]/g,'');
const enTexto=blob=>new Promise((ok,mal)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=mal;r.readAsDataURL(blob)});
$('download').onclick=async()=>{
 if(reading)return;
 for(const key of Object.keys(labels)){
  let error='';
  if(key!=='ig'&&usado(key)&&!state[key].trim())error='Completá el campo '+labels[key]+'.';
  if(key==='phone'&&(!/^\+?[0-9 ()-]+$/.test(state.phone)||!/^\d{8,15}$/.test(digits(state.phone))||digits(state.phone).startsWith('0')))error='Revisá el WhatsApp. Incluí el código de país y entre 8 y 15 dígitos.';
  if(key==='ig'&&state.ig&&!/^(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9_][a-zA-Z0-9_.]{0,29}$/.test(state.ig))error='Escribí solo el usuario de Instagram, sin @ ni enlaces.';
  if(error){$('f-'+key).focus();notice(error);return}
 }
 reading=true;notice('Preparando tu web…');
 try{
  const e=estilo(state),cuerpo=armar(state,e,fotosDe(state.id),'archivo'),fotos={};
  await Promise.all([...new Set(Array.from(cuerpo.matchAll(FOTO),m=>m[2]))].map(async u=>{fotos[u]=await enTexto(await (await traer(u)).blob())}));
  const caras=(await Promise.all([e.letra,e.texto].map(async n=>(await Promise.all((await letra(n)).map(async([peso,datos])=>
   "@font-face{font-family:'"+n+"';font-weight:"+peso+";font-display:swap;src:url("+await enTexto(new Blob([datos],{type:'font/woff2'}))+") format('woff2')}"))).join('')))).join('');
  const html='<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; font-src data:; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'"><title>'+esc(state.name+' · '+state.sector)+'</title><meta name="description" content="'+esc(state.intro)+'"><style>'+caras+'html{scroll-behavior:smooth}body{margin:0}'+pageCSS+'</style></head><body>'+cuerpo.replace(FOTO,(_,etiqueta,u)=>etiqueta+fotos[u])+'</body></html>';
  download(new Blob([html],{type:'text/html;charset=utf-8'}),'index.html');
  notice('Descarga lista. Abrí el archivo index.html y probá el botón de WhatsApp.');
 }catch{notice('No se pudo preparar la descarga. Revisá tu conexión y probá otra vez.')}
 finally{reading=false}
};
async function imageData(blob){
 if(blob.size>10485760||!['image/jpeg','image/webp','image/png'].includes(blob.type))throw Error();
 const img=await createImageBitmap(blob);
 try{
  if(img.width*img.height>50000000)throw Error();
  const c=node('canvas'),scale=Math.min(1,1500/Math.max(img.width,img.height));
  c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.84);
 }finally{img.close()}
}
$('photo').onchange=async()=>{
 const file=$('photo').files[0];if(!file||reading)return;
 reading=true;
 try{state.fotos[slot]=await imageData(file);dirty=true;preview();fotosPanel()}
 catch{notice('No se pudo leer la foto. Usá JPG, PNG o WebP de hasta 10 MB y 50 megapíxeles.')}
 finally{reading=false;$('photo').value=''}
};
$('open').onclick=()=>$('project').click();
$('project').onchange=async()=>{
 const f=$('project').files[0];if(!f||reading)return;
 reading=true;
 try{
  if(f.size>16000000)throw Error();
  const src=JSON.parse(await f.text());
  if(![1,2].includes(src.version)||typeof src.id!=='string'||!Object.hasOwn(catalog,src.id)||![0,1,2].includes(src.k)||!Number.isInteger(src.color)||!collections[src.color])throw Error();
  const model=nuevo(src.id,src.k);
  // Los proyectos del editor anterior (versión 1) conservan textos y foto; toman los colores del modelo nuevo.
  if(src.version===2)model.color=src.color;
  for(const key of Object.keys(labels)){
   if(src.version===1&&src[key]===undefined)continue;
   if(typeof src[key]!=='string'||src[key].length>limit[key])throw Error();
   model[key]=src[key];
  }
  for(const [id,data] of Object.entries(src.version===2?src.fotos||{}:src.photo?{p0:src.photo}:{})){
   if(!/^(?:p[0-4]|o[0-2])$/.test(id)||typeof data!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(data))throw Error();
   // Se vuelve a codificar como una foto subida: sin metadatos, GPS ni nada agregado al final.
   model.fotos[id]=await imageData(new Blob([Uint8Array.from(atob(data.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'}));
  }
  $('trade').value=src.id;gallery();begin(model);
 }catch{notice('Archivo inválido. Elegí un proyecto JSON guardado desde este editor.')}
 finally{reading=false;$('project').value=''}
};
// #rubro elige el rubro; #rubro-0, -1 o -2 abre directo ese modelo.
const [,trade,model]=location.hash.match(/^#([a-z-]+?)(?:-([0-2]))?$/)||[];
const known=Object.hasOwn(catalog,trade||'');
// Dentro del marco de otra página no se usa. La CSP en una etiqueta meta no puede impedir el marco: es solo una mitigación.
if(window.top!==window.self){
 const aviso=node('section'),enlace=node('a','','Abrir el editor en una ventana completa ↗');
 enlace.href='https://tuimagenstudios.com/TU-IA/editor.html';enlace.target='_blank';enlace.rel='noopener noreferrer';
 aviso.append(node('h1','','Abrí el editor en su propia página'),node('p','','Por tu seguridad, el editor no funciona dentro de otra página.'),enlace);
 document.querySelector('main').replaceChildren(aviso);
}else{
 if(known)$('trade').value=trade;
 gallery();
 if(known&&model)begin(nuevo(trade,Number(model)));
}
