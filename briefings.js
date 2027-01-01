/* panel-feed / briefings.js - generado por Instinct - 2027-01-01T08:32:00+01:00 - no editar a mano */
window.MI_PANEL_FEED_BRIEFINGS = {
 "schema": 1,
 "fecha": "2027-01-01",
 "actualizado": "2027-01-01T08:32:00+01:00",
 "titulo": "Briefings de Victor · viernes 1 de enero de 2027",
 "intro": "Cuatro briefings diarios: mini-clase de IA y desarrollo, actualidad mundial, IA y hoteles, y Barcelona. Cada pieza lleva su cuerpo y sus fuentes.",
 "secciones": [
  {
   "id": "mini-clase-ia-y-desarrollo",
   "titulo": "Mini-clase IA y desarrollo",
   "intro": "",
   "piezas": [
    {
     "titular": "Cuando el servidor dice \"espera\": reintentos con backoff y jitter",
     "cuerpo": "**CONCEPTO:** backoff exponencial con jitter (y respetar Retry-After)\n\nUn reintento parece la decisión más simple del mundo: si la llamada falla, la repito. El problema es que el momento en que falla suele ser el momento en que el otro lado está saturado, y entonces el reintento no arregla nada: añade carga justo donde no cabe. Amazon lo dice en su guía de reintentos: no siempre es seguro reintentar, porque un reintento puede aumentar la carga de un sistema que ya está fallando por sobrecarga.\n\nLa primera regla es esperar cada vez más: 1 segundo, 2, 4, 8, con un tope. La segunda es romper la correlación. Si veinte clientes fallan a la vez y todos esperan lo mismo, todos vuelven a la vez, y el servidor recibe el mismo pico otra vez. Eso es lo que arregla el jitter: en lugar de esperar el tiempo exacto, se espera un valor aleatorio entre cero y ese tiempo. Los clientes se reparten y el pico se aplana.\n\nLa tercera regla es obedecer al servidor. Cuando responde 429 o 503 puede mandar una cabecera Retry-After, en segundos o como fecha HTTP; OpenAI, por ejemplo, la incluye junto a retry-after-ms y sus SDK ya reintentan con backoff exponencial. Si el servidor te dice cuándo volver, tu espera es el mayor de los dos: tu backoff o lo que él pida.\n\n**EJEMPLO VESPERBOOK**\n\nVesperBook sincroniza cada noche las reservas con el channel manager y, a las 02:00, manda un lote de 200 cambios. La API responde 429 en la mitad. Si los tres procesos del hotel reintentan a la vez con la misma espera fija, el channel manager recibe tres picos idénticos y vuelve a rechazar. Con backoff y jitter, cada proceso se separa solo, el lote termina antes y con menos llamadas, y el registro de sincronización no se llena de errores que en realidad eran reintentos propios.\n\n**EJERCICIO (12 MINUTOS)**\n\nGuarda esto como retry.py y ejecútalo con python3 retry.py. Solo biblioteca estándar; simula 24 peticiones que fallan a la vez contra un servidor que solo acepta 3 por segundo.\n\n[código y salida del ejercicio: en la página y en el correo]\n\n**Salida real al ejecutarlo, tal cual sale:**\n\nfija pico_reintentos= 21 intentos= 108 termina_en_segundo= 7 exponencial pico_reintentos= 21 intentos= 108 termina_en_segundo= 46 jitter pico_reintentos= 15 intentos= 68 termina_en_segundo= 11\n\n**Criterio de éxito:** los tres casos terminan y las cifras salen como arriba. Lo que hay que mirar es la columna del pico de reintentos y la de intentos totales. La espera fija acaba rápido (segundo 7) pero vuelve a golpear con 21 peticiones a la vez en cada ronda y gasta 108 intentos. El backoff exponencial sin jitter es el peor de los tres: mismo pico, mismos 108 intentos y 46 segundos, porque todos esperan lo mismo y siguen chocando. El jitter baja el pico a 15, gasta 68 intentos y termina en 11 segundos. Cambia SEMILLA y verás que las cifras del jitter se mueven; las otras dos no, porque no tienen azar.\n\n**FALLOS COMUNES**\n\n- Reintentar todo. Un 400, un 401 o un 404 no mejoran repitiendo; solo los fallos transitorios (429, 503, timeouts) merecen otro intento.\n\n- Reintentar sin tope ni presupuesto. Sin límite de intentos ni de tiempo total, un fallo se convierte en una tormenta que dura toda la noche.\n\n- Ignorar Retry-After. El servidor está diciendo cuándo volver; esperar menos es volver a chocar.\n\n- Reintentar un POST que no es idempotente. Si no hay clave de idempotencia, el reintento puede crear la reserva dos veces.\n\n- Sumar reintentos en capas. Cliente, SDK y proxy reintentando tres veces cada uno son 27 llamadas por una; se decide en un solo sitio.\n\n- Usar el mismo jitter en todos los procesos. Si la semilla es fija y compartida, el azar se vuelve correlación y el pico vuelve.\n\n**LÍMITE REAL**\n\nEl jitter reparte la carga, no la reduce: si el servidor no puede atender 24 peticiones en un minuto, ninguna estrategia las atiende. Lo que hace es evitar que tu propio reintento empeore el problema, y eso se mide con el tiempo total y con el número de intentos, no con la sensación de que \"ya no da error\". Además, el reintento necesita un techo: un plazo máximo por operación, después del cual se falla y se avisa. Sin ese techo, el sistema no falla rápido, que es lo único que permite enterarse.\n\n**FUENTES**\n\nAWS Builders' Library, timeouts, retries y backoff con jitter: por qué un reintento puede empeorar la sobrecarga, la correlación entre clientes y el papel del jitter.\n\nOpenAI, guía de límites de uso: 429 rate_limit_error, cabeceras Retry-After y retry-after-ms, y reintentos con backoff exponencial en sus SDK.\n\nConsultadas el 1 de enero de 2027.",
     "fuente_url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
     "fuentes": [
      "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
      "https://platform.openai.com/docs/guides/rate-limits"
     ]
    }
   ]
  },
  {
   "id": "actualidad-mundial",
   "titulo": "Actualidad mundial",
   "intro": "",
   "piezas": [
    {
     "titular": "Al menos 60 muertos por una avalancha que sepultó un pueblo de Cachemira",
     "cuerpo": "Una gran avalancha ha matado al menos a 60 personas en una aldea remota de la Cachemira administrada por India, según los balances difundidos este viernes. El ministro federal Jitendra Singh elevó la cifra a 65 y advirtió de que la recuperación de cuerpos \"está resultando difícil\" por las condiciones meteorológicas extremas. La Fuerza Aérea india ha desplegado helicópteros Chinook en la zona de Gurez y Sonarwein para evacuar heridos y trasladar equipos de rescate. El suceso pone el foco en la falta de previsión en zonas de montaña que se han abierto al turismo sin infraestructura de alerta.",
     "fuente_url": "https://www.bbc.com/news/articles/cw0778394981o",
     "fuentes": [
      "https://www.bbc.com/news/articles/cw0778394981o"
     ]
    },
    {
     "titular": "Trump sube otros diez puntos los aranceles a los coches canadienses",
     "cuerpo": "El presidente estadounidense firmó el jueves una proclamación que eleva del 25 % al 35 % los aranceles a los vehículos canadienses, con entrada en vigor en una semana. El primer ministro de Canadá, Mark Carney, calificó la medida de \"totalmente injustificada\". Es una escalada en una guerra comercial entre dos socios del tratado de libre comercio que comparten cadenas de producción: buena parte de los coches que se venden en EE UU cruzan la frontera varias veces antes de estar terminados, así que el arancel acaba grabando también al fabricante estadounidense.",
     "fuente_url": "https://www.bbc.com/news/articles/cxr556j571y1o",
     "fuentes": [
      "https://www.bbc.com/news/articles/cxr556j571y1o"
     ]
    },
    {
     "titular": "Trump dice que no hay \"nada inminente\" contra Irán",
     "cuerpo": "El presidente de EE UU afirmó en Mar-a-Lago que no hay planes inmediatos de nuevos ataques a Irán, después de que se publicara que sopesaba reanudar la ofensiva, y se limitó a decir que Teherán \"se está portando mal\". El estrecho de Ormuz sigue gravemente restringido por la guerra entre EE UU e Irán, con petroleros incendiados por minas en los últimos días. La lectura práctica es que la fase abierta se aparca, pero el tráfico marítimo no vuelve a la normalidad: el coste del seguro y los desvíos siguen ahí.",
     "fuente_url": "https://www.bbc.com/news/articles/ckeqqr4qwpv7o",
     "fuentes": [
      "https://www.bbc.com/news/articles/ckeqqr4qwpv7o"
     ]
    },
    {
     "titular": "Tres desaparecidos, dos de ellos indios, tras el impacto de un proyectil en un petrolero en Ormuz",
     "cuerpo": "El petrolero MT AL FAYA, con bandera de Liberia y 13 marineros indios a bordo, fue alcanzado el jueves por un proyectil cuando se dirigía a Fujairah para cruzar el estrecho de Ormuz, según el ministro indio de Puertos y Navegación, Sarbananda Sonowal. El resto de la tripulación está localizada; siguen desaparecidos dos indios y un tripulante de otra nacionalidad. El dato humano aterriza una semana de cifras sobre barcos: cada impacto en Ormuz se juega con gente a bordo.",
     "fuente_url": "https://www.dawn.com/news/2055203/2-indians-among-3-missing-after-strait-of-hormuz-tanker-attack",
     "fuentes": [
      "https://www.dawn.com/news/2055203/2-indians-among-3-missing-after-strait-of-hormuz-tanker-attack"
     ]
    },
    {
     "titular": "Un tornado arrasa Altadena y el temporal desluce el Año Nuevo en California",
     "cuerpo": "Un tornado tocó tierra en el área de Los Ángeles, en el barrio de Altadena, mientras un temporal potente seguía ganando fuerza en Nochevieja y ha obligado a suspender celebraciones en el sur del estado. Las imágenes muestran autocaravanas destruidas y árboles caídos, y al menos una persona resultó herida, según las autoridades locales. El episodio llega después de que el desfile de las Rosas de Pasadena se aplazara por primera vez en su historia a causa del mismo temporal.",
     "fuente_url": "https://www.bbc.com/news/articles/cw622g1xkmn2o",
     "fuentes": [
      "https://www.bbc.com/news/articles/cw622g1xkmn2o"
     ]
    },
    {
     "titular": "Trump dice que trabajan para sacar a los estadounidenses varados en Cuba y menciona una alerta sobre drones contra Mar-a-Lago",
     "cuerpo": "El presidente aseguró en una entrevista con NBC News que su administración \"está trabajando para sacarlos\", en referencia a los miles de estadounidenses bloqueados en la isla tras el ataque militar de esta semana. En la misma entrevista dijo que le habían informado de inteligencia israelí según la cual drones cubanos podrían atacar su residencia de Mar-a-Lago, una afirmación que el ex primer ministro israelí Benjamín Netanyahu negó conocer. La mezcla de evacuación humanitaria y acusación sin pruebas públicas es lo que más incomoda a los aliados.",
     "fuente_url": "https://www.bbc.com/news/articles/c6d99l5721g3o",
     "fuentes": [
      "https://www.bbc.com/news/articles/c6d99l5721g3o"
     ]
    },
    {
     "titular": "El sector del tráfico entra en punto muerto por el ciberataque a la DGT",
     "cuerpo": "El incidente detectado el 21 de diciembre ha obligado a posponer matriculaciones, registros de la ITV, el pago de multas y los controles en calles y carreteras, según El País. La DGT recupera trámites poco a poco, pero el atasco se ha trasladado a gestorías, concesionarios y autoescuelas, que trabajan sin saber cuándo volverá la normalidad. Es el coste que no se ve de un ciberataque: no es solo el servicio caído, es la cadena entera que depende de él.",
     "fuente_url": "https://elpais.com/espana/2027-01-01/el-sector-del-trafico-entra-en-punto-muerto-tras-el-ciberataque-a-la-dgt.html",
     "fuentes": [
      "https://elpais.com/espana/2027-01-01/el-sector-del-trafico-entra-en-punto-muerto-tras-el-ciberataque-a-la-dgt.html"
     ]
    },
    {
     "titular": "El mundo despide 2026 con fuegos artificiales, drones y disturbios en algunas ciudades",
     "cuerpo": "Londres, Río, Sídney y Nueva York recibieron 2027 con fuegos artificiales y espectáculos de drones, mientras en otras ciudades las celebraciones acabaron con disturbios y detenciones. Al Jazeera recoge en una galería las imágenes de la noche, de las campanadas a los conciertos multitudinarios. El contraste entre el espectáculo y los incidentes resume el año que empieza: capacidad de organizar eventos masivos y dificultad para gestionar lo que pasa en las calles.",
     "fuente_url": "https://www.aljazeera.com/gallery/2027/1/1/photos-world-welcomes-2027-with-fireworks-music-and-tradition",
     "fuentes": [
      "https://www.aljazeera.com/gallery/2027/1/1/photos-world-welcomes-2027-with-fireworks-music-and-tradition"
     ]
    }
   ]
  },
  {
   "id": "briefing-ia-y-hoteles",
   "titulo": "Briefing IA y hoteles",
   "intro": "El año que acaba deja una pista incómoda: hablamos mucho de IA, pero lo que de verdad se leyó fue la distribución. Y el golfo Pérsico, que era el ejemplo de destino blindado, cierra 2026 con una caída de llegadas de casi la mitad.\n\n**LA DEL DÍA**",
   "piezas": [
    {
     "titular": "Lo que el sector leyó de verdad en 2026: distribución por delante de la IA",
     "cuerpo": "**Qué pasa:** Martin Soler publica en Hospitality Net (31 de diciembre) su repaso anual de los artículos más leídos en la prensa hotelera, y el resultado contradice la conversación dominante. La ansiedad por la distribución sube al primer puesto, las marcas hoteleras duplican su peso hasta el 19 % de los temas más leídos y la IA cae al tercer lugar pese a que se publicó más sobre ella que nunca. Su lectura: lo que preocupa al que gestiona un hotel no es qué puede hacer un modelo, sino quién controla la demanda y a qué precio.\n\n**Por qué importa:** separa la conversación de proveedores de la conversación de operadores. Si el tema más leído es distribución, el presupuesto y la atención se van a canales, comisiones y posicionamiento; la IA entra como herramienta para eso, no como fin. Para quien vende software, es un aviso: el argumento \"tenemos IA\" no abre puertas si no toca la cuenta de explotación.\n\n**Impacto estimado:** alto en discurso comercial; bajo en operación diaria.\n\n**Caveat:** es un análisis de un consultor a partir de los artículos más leídos en medios del sector, no una encuesta a hoteleros; mide interés editorial, no intención de compra.\n\n**Para VesperBook:** si la distribución manda, el argumento para un independiente no es \"recepción con IA\", es \"menos fricción en la venta directa y menos dependencia del canal\". La herramienta de recepción entra como consecuencia, no como titular.\n\n**Para VesperMind:** en lujo la distribución pesa menos porque la relación pesa más, pero el mismo aviso sirve: la tecnología se justifica por el huésped que vuelve, no por la función que enseña.",
     "fuente_url": "https://www.hospitalitynet.org/opinion/4136266/we-spent-the-year-talking-about-ai-and-worrying-about-distribution",
     "fuentes": [
      "https://www.hospitalitynet.org/opinion/4136266/we-spent-the-year-talking-about-ai-and-worrying-about-distribution"
     ]
    },
    {
     "titular": "El golfo Pérsico cierra 2026 con casi la mitad de llegadas internacionales menos",
     "cuerpo": "**Qué pasa:** Skift publica (1 de enero) el balance del turismo del golfo y el dato es duro: las llegadas internacionales caerán alrededor de un 44 % en 2026, según Tourism Economics, después de que la guerra entre EE UU e Irán cerrara el espacio aéreo, recortara capacidad de vuelo y disparara las advertencias de viaje en los mercados emisores occidentales. Las tarifas y los beneficios han caído con fuerza incluso donde las habitaciones siguen llenas, y ningún mercado del golfo recuperará en 2027 la ocupación de 2025. Lo que ha sostenido el sector han sido tres cosas: el gasto público, el turismo residencial interno y los hubs aéreos.\n\n**Por qué importa:** es el primer caso grande de un destino premium que aguanta con dinero público y demanda local mientras pierde al viajero internacional que llenaba sus tarifas. Para un hotel independiente europeo, la lección es de dependencia: la cuenta no se sostiene con ocupación si el precio se cae, y el colchón público no existe.\n\n**Caveat:** la previsión de llegadas es de Tourism Economics citada por Skift, no un dato cerrado de cierre de año; el resto del artículo está tras el muro de pago.\n\n**Para VesperBook:** la ocupación sin precio es una trampa. Un independiente necesita ver las dos cosas juntas en su panel, y saber cuánto de su ocupación viene de canales que le están comiendo el margen.\n\n**Para VesperMind:** el lujo del golfo se ha sostenido con residentes de alto poder adquisitivo. En Barcelona la cartera de huésped recurrente cumple esa función: es el colchón que no depende del vuelo.",
     "fuente_url": "https://skift.com/2027/01/01/how-residents-airline-hubs-and-state-money-kept-gulf-tourism-afloat-in-2026/",
     "fuentes": [
      "https://skift.com/2027/01/01/how-residents-airline-hubs-and-state-money-kept-gulf-tourism-afloat-in-2026/"
     ]
    },
    {
     "titular": "Los datos que más se leyeron en 2026: agentes de IA y el enfado con viajar a EE UU",
     "cuerpo": "**Qué pasa:** PhocusWire recopila (31 de diciembre) los diez trabajos de Phocuswright más leídos del año. Los temas dominantes son la IA agéntica y los cambios que se le vienen encima a las agencias online, y entre los datos sueltos que resume hay uno especialmente útil: cuatro de cada diez viajeros de Reino Unido, Francia y Alemania se sienten menos cómodos viajando a Estados Unidos que hace un año.\n\n**Por qué importa:** el dato del enfado mide otra cosa que un conflicto: mide cómo un destino pierde demanda por percepción, no por precio. Y la IA agéntica en las agencias anuncia el mismo cambio que ya se ve en la reserva directa: menos clics, más decisiones delegadas a un sistema, y más peso de la información que el hotel publica.\n\n**Caveat:** es una selección editorial de lo más leído, no un informe nuevo; las cifras vienen de trabajos de Phocuswright publicados a lo largo del año y el resumen no detalla metodología por estudio.\n\n**Para VesperBook:** si el agente recomienda, la ficha del hotel en los canales es la que decide. Revisar cómo aparece el hotel en las agencias online vale más que otra función nueva.\n\n**Para VesperMind:** el mismo mecanismo, en pequeño: el huésped que delega en un asistente necesita que la información que el hotel publica sea exacta. Un dato mal puesto en la web es una promesa que recepción tendrá que deshacer.",
     "fuente_url": "https://www.phocuswire.com/news/online/phocuswright-research-roundup-2026",
     "fuentes": [
      "https://www.phocuswire.com/news/online/phocuswright-research-roundup-2026"
     ]
    },
    {
     "titular": "ESPAÑA Y EUROPA",
     "cuerpo": "Hosteltur dedica la portada de Año Nuevo a los balances: los grandes temas que marcaron la actualidad turística en 2026, las diez palabras que resumen el sector (entre ellas \"agéntica\"), el efecto de la crisis aérea de Cuba en otros destinos del Caribe, el año de los cruceros entre el bloqueo de Ormuz y el auge de Canarias, y las aerolíneas que abrieron bases en España, con Wizz Air y Volotea como protagonistas. Ninguna de esas piezas tiene URL publicada e indexada todavía, así que van sin enlace y como aviso de portada.\n\nTecnoHotel: sin piezas nuevas. Su última entrada sigue siendo del 29 de diciembre y el feed no publica nada desde el 2 de diciembre.\n\nITH: sin noticias nuevas. Mantiene en agenda el DEPLOYTOUR Stakeholder Forum del 20 al 22 de enero y FITUR TechY.",
     "fuente_url": "https://www.hosteltur.com/",
     "fuentes": [
      "https://www.hosteltur.com/",
      "https://tecnohotelnews.com/",
      "https://www.ithotelero.com/"
     ]
    }
   ]
  },
  {
   "id": "barcelona-hoy-y-agenda",
   "titulo": "Barcelona hoy y agenda",
   "intro": "Arranca el año con la ciudad todavía en modo fiesta y con dos asuntos de fondo: la vivienda cooperativa en Gràcia, que acaba de dar un paso decisivo, y la resaca de la huelga de basuras de Badalona.",
   "piezas": [
    {
     "titular": "Sostre Cívic firma las arras para cooperativizar 17 viviendas de Gràcia",
     "cuerpo": "La cooperativa Sostre Cívic y la propiedad de los dos bloques de La Rosa, en Gràcia, firmaron el miércoles por la noche el contrato de arras justo antes de que expirara el plazo de tanteo, según betevé. La operación avanza 200.000 euros y la compra debería formalizarse en un plazo de tres meses y medio. Para cerrarla, la cooperativa necesita que el Ayuntamiento aporte 1,5 millones de euros, y asegura que el consistorio ha mostrado voluntad de colaborar; además lanzará una campaña de captación de capital social.",
     "fuente_url": "https://beteve.cat/economia/sostre-civic-signa-arres-cooperativitzar-la-rosa/",
     "fuentes": [
      "https://beteve.cat/economia/sostre-civic-signa-arres-cooperativitzar-la-rosa/"
     ]
    },
    {
     "titular": "Barcelona derribará los restos de la antigua gasolinera Repsol de Verdaguer",
     "cuerpo": "El Ayuntamiento ha aprobado el proyecto de demolición de lo que queda de la histórica estación de servicio de la avenida Diagonal con paseo de Sant Joan, en la plaza de Mossèn Jacint Verdaguer, con una inversión de casi 120.000 euros, según El Periódico. Los surtidores de Repsol cerraron en verano de 2022 al terminar la concesión, tras 25 años en servicio. Quedan cuatro depósitos subterráneos y una pequeña estructura, y la actuación incluye abrir los tanques, desgasificarlos, comprobar que no hay gases explosivos y limpiar el interior. La misma encomienda a BIMSA cubre otras siete estaciones de la ciudad, y la investigación del suelo corresponde a las antiguas concesionarias: Repsol, Cepsa, Galp y Shell.",
     "fuente_url": "https://www.elperiodico.com/es/barcelona/20261230/barcelona-derribara-restos-antigua-gasolinera-137904938",
     "fuentes": [
      "https://www.elperiodico.com/es/barcelona/20261230/barcelona-derribara-restos-antigua-gasolinera-137904938"
     ]
    },
    {
     "titular": "Badalona da por recuperada la normalidad tras la huelga de basuras",
     "cuerpo": "El alcalde, Xavier García Albiol, aseguró el 31 de diciembre que la ciudad ha recuperado la normalidad después de retirar 2.500 toneladas de residuos acumulados durante la huelga de limpieza, según Metrópoli Abierta. Dos días antes había hablado de una recogida \"prácticamente normalizada\", así que el mensaje ha ido cerrando por fases: primero el servicio, ahora el volumen retirado.",
     "fuente_url": "https://metropoliabierta.elespanol.com/gran-barcelona/20261231/albiol-asegura-badalona-recuperado-normalidad-retirado-toneladas-residuos-huelga-limpieza/1003742824419_0.html",
     "fuentes": [
      "https://metropoliabierta.elespanol.com/gran-barcelona/20261231/albiol-asegura-badalona-recuperado-normalidad-retirado-toneladas-residuos-huelga-limpieza/1003742824419_0.html"
     ]
    },
    {
     "titular": "Reabre la piscina Mireia Belmonte de Badalona tras año y medio cerrada",
     "cuerpo": "La piscina municipal Mireia Belmonte volvió a abrir después de un año y medio fuera de servicio y de una reforma integral de más de un millón de euros, según El Periódico. El cierre se había alargado por problemas de mantenimiento acumulados, y la reapertura devuelve a la ciudad una instalación deportiva de referencia en el barrio.",
     "fuente_url": "https://www.elperiodico.com/es/barcelona/20261228/piscina-municipal-mireia-belmonte-badalona-ano-y-medio-cerrada-reforma-integral-millon-de-euros-137883657",
     "fuentes": [
      "https://www.elperiodico.com/es/barcelona/20261228/piscina-municipal-mireia-belmonte-badalona-ano-y-medio-cerrada-reforma-integral-millon-de-euros-137883657"
     ]
    },
    {
     "titular": "AGENDA",
     "cuerpo": "Cabalgata de Reyes, martes 5 de enero. Los Reyes llegarán por mar a bordo del pailebote Santa Eulàlia y desembarcarán en el Portal de la Pau a las 16.30. La cabalgata sale del parque de la Ciutadella a las 18.00 y mantiene el recorrido habitual: paseo de Colom con Via Laietana (18.35), monumento a Colom (18.55), Portal de Santa Madrona (19.10), Paral·lel con ronda de Sant Pau (19.30), Mercat de Sant Antoni (19.45), Sepúlveda con Comte Borrell (20.10), Sepúlveda con Entença (20.30), avenida de la Reina Maria Cristina (20.50) y avenida de Francesc Ferrer i Guàrdia (21.10). Habrá espacios reservados para personas con discapacidad que tengan la tarjeta acreditativa, y RTVE Catalunya la emite en directo desde las 19.00.",
     "fuente_url": "https://www.rtve.es/catalunya/noticies/20261229/cavalcada-reis-barcelona-2027-horari-recorregut/17377355.shtml",
     "fuentes": [
      "https://www.rtve.es/catalunya/noticies/20261229/cavalcada-reis-barcelona-2027-horari-recorregut/17377355.shtml",
      "https://www.barcelona.cat/nadal/ca/els-reis-dorient/la-cavalcada-de-reis"
     ]
    }
   ]
  }
 ]
};
