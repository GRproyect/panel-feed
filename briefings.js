/* panel-feed / briefings.js - generado por Instinct - 2027-01-02T08:33:19+01:00 - no editar a mano */
window.MI_PANEL_FEED_BRIEFINGS = {
 "schema": 1,
 "fecha": "2027-01-02",
 "actualizado": "2027-01-02T08:33:19+01:00",
 "titulo": "Briefings de Victor · sábado 2 de enero de 2027",
 "intro": "Cuatro briefings diarios: mini-clase de IA y desarrollo, actualidad mundial, IA y hoteles, y Barcelona. Cada pieza lleva su cuerpo y sus fuentes.",
 "secciones": [
  {
   "id": "mini-clase-ia-y-desarrollo",
   "titulo": "Mini-clase IA y desarrollo",
   "intro": "",
   "piezas": [
    {
     "titular": "Qué entra en la ventana: presupuesto de contexto y hechos fijados",
     "cuerpo": "**CONCEPTO:** presupuesto de contexto con hechos fijados (pinned facts) y compactación por resumen\n\nEn cada llamada al modelo viaja mucho más de lo que parece: el prompt de sistema, las definiciones de las herramientas, el historial de la conversación, los documentos recuperados y la respuesta que va a escribir. Todo eso cuenta en la misma ventana. La documentación de Anthropic lo dice sin rodeos: la ventana es memoria de trabajo, y más contexto no es automáticamente mejor, porque según crece el número de tokens la precisión y la capacidad de recordar bajan. A eso lo llaman context rot.\n\nDe ahí sale la idea que ordena todo lo demás: el contexto es un recurso finito con rendimientos decrecientes, y el modelo tiene un presupuesto de atención que cada token nuevo va gastando. La pregunta útil no es cuánto cabe, sino qué tiene que estar. En la práctica se resuelve con tres piezas: un presupuesto decidido de antemano, unos hechos fijados que no se pueden perder nunca (identificadores, fechas, promesas, restricciones) y una compactación del resto, que es resumir lo viejo y seguir con el resumen en lugar del historial entero.\n\nCompactar tiene trampa. Anthropic avisa de que una compactación demasiado agresiva pierde contexto sutil que luego resulta importante, y recomienda empezar por lo más seguro: borrar resultados de herramientas que ya no hacen falta, en vez de reescribir la conversación. Y una ventana más grande no elimina el problema: sigue habiendo degradación, y cada token se paga. En la API de OpenAI, encadenar respuestas con previous_response_id mantiene la conversación, pero todos los tokens de entrada anteriores se siguen facturando.\n\n**EJEMPLO VESPERBOOK**\n\nUn turno de recepción son cuarenta mensajes y tres datos que no pueden caerse: el código de reserva, la alergia de la niña y la salida tardía concedida. Si el asistente recorta por antigüedad, a media tarde sigue sabiendo qué le preguntaron sobre el desayuno y ya no sabe que hay una alergia declarada. Ese es el fallo que importa: no rompe nada visible, simplemente el asistente deja de recordar lo que tenía que recordar. Con los tres hechos fijados arriba del contexto y el resto resumido, el mismo presupuesto cubre el turno sin perder ninguno.\n\n**EJERCICIO (12 MINUTOS)**\n\nGuarda esto como ctx.py y ejecútalo con python3 ctx.py. Solo biblioteca estándar. Simula un turno de 40 mensajes, un presupuesto de 900 tokens estimados (cuatro caracteres por token) y tres formas de llenar la ventana: por antigüedad, por antigüedad más hechos fijados, y con hechos fijados más resumen de lo descartado.\n\n[código y salida del ejercicio: en la página y en el correo]\n\n**Salida real al ejecutarlo, tal cual sale:**\n\nA FIFO tokens= 898/900 mensajes=44 conserva=1/3 ['salida 14:00 domingo'] B FIFO + fijos tokens= 894/900 mensajes=43 conserva=3/3 ['código RB-4821', 'alergia', 'salida 14:00 domingo'] C fijos + resumen tokens= 894/900 mensajes=31 conserva=3/3 ['código RB-4821', 'alergia', 'salida 14:00 domingo']\n\n**Criterio de éxito:** los tres casos respetan el presupuesto y las tres líneas salen como arriba. Lo que hay que mirar es la columna conserva. La estrategia A, pura antigüedad, gasta 898 tokens y mete 44 mensajes, pero solo conserva uno de los tres hechos: la salida tardía, porque está al final. El código de reserva y la alergia se han caído por el principio. La B conserva los tres con 894 tokens, pero el resto del turno queda sin contexto: sabe los hechos y no sabe qué se habló. La C conserva los tres, gasta lo mismo y además lleva un resumen de los mensajes descartados, así que el asistente puede responder sin inventar. Cambia BUDGET a 300 y verás que la A pierde también la salida tardía; cambia el orden de los mensajes y verás que la A conserva hechos distintos sin haber decidido cuáles.\n\n**FALLOS COMUNES**\n\n- Contar caracteres como si fueran tokens exactos. Cuatro por token es una estimación de trabajo; el tokenizador real cambia según el idioma y el contenido, y en español se queda corta más a menudo de lo que parece.\n\n- Fijar demasiado. Si el bloque de hechos crece sin tope, se come el presupuesto y empuja fuera lo reciente, que es justo lo que el huésped acaba de decir.\n\n- Resumir sin conservar identificadores. Un resumen que dice \"reserva a nombre de la señora\" ha perdido RB-4821, y sin el código no se puede actuar.\n\n- Compactar solo cuando ya no cabe. La calidad cae antes de llegar al límite; cuando el contexto está lleno, el daño ya está hecho.\n\n- Olvidar lo que también ocupa. Las definiciones de herramientas y los esquemas de salida van en la misma ventana; un catálogo de veinte herramientas gasta presupuesto antes de la primera palabra.\n\n- Confiar en que una ventana enorme lo arregla. Más espacio retrasa el problema y sube la factura; no devuelve la atención.\n\n**LÍMITE REAL**\n\nLa estimación de cuatro caracteres por token sirve para decidir, no para medir: si el presupuesto es crítico, se cuenta con el tokenizador real o con la API de conteo del proveedor. El resumen es pérdida por definición: siempre hay algo que se queda fuera, y lo que se queda fuera no se puede recuperar después. Y los hechos fijados hay que elegirlos con una regla escrita, no preguntándole al modelo cuáles le parecen importantes, porque esa respuesta cambia con la redacción. Nada de esto arregla tampoco a un modelo que ignora el contexto que tiene: el presupuesto decide qué entra, no garantiza que se use.\n\n**FUENTES**\n\nAnthropic, ingeniería, Effective context engineering for AI agents (29 de septiembre de 2025): el contexto como recurso finito, el presupuesto de atención, el context rot y la compactación, incluido el borrado de resultados de herramientas como primer paso.\n\nAnthropic, documentación, Context windows: qué cuenta en la ventana (prompt de sistema, mensajes, definiciones de herramientas y la propia respuesta), la compactación en servidor como estrategia principal y la API de conteo de tokens.\n\nOpenAI, documentación, Conversation state: gestión manual del historial, previous_response_id y compactación en servidor; los tokens de entrada anteriores se siguen facturando.\n\nConsultadas el 2 de enero de 2027.",
     "fuente_url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
     "fuentes": [
      "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      "https://docs.anthropic.com/en/docs/build-with-claude/context-windows",
      "https://platform.openai.com/docs/guides/conversation-state"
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
     "titular": "EE UU e Israel reanudan la guerra contra Irán con una oleada de ataques",
     "cuerpo": "Las explosiones empezaron a reportarse en Teherán, Mashad e Isfahán hacia las 22.15 GMT del viernes. Trump confirmó un ataque \"de misiles, aéreo y con drones\", el Ejército israelí dijo que reanuda los bombardeos para degradar el programa nuclear y el Mando Central estadounidense anunció el inicio de \"operaciones de combate importantes\" contra la Guardia Revolucionaria. Es la reanudación de una guerra que empezó hace casi un año y que ya ha pesado sobre la economía global: el conflicto arrancó en febrero con un ataque conjunto que mató al entonces líder supremo, Alí Jameneí, y desde entonces los balances oficiales hablan de miles de muertos en Irán y en otros puntos de Oriente Próximo, cifra que los expertos consideran corta.",
     "fuente_url": "https://www.bbc.com/news/articles/ck9ddqxx042do",
     "fuentes": [
      "https://www.bbc.com/news/articles/ck9ddqxx042do"
     ]
    },
    {
     "titular": "Irán responde con misiles y el mando militar promete una respuesta \"aplastante\"",
     "cuerpo": "El mando conjunto iraní anunció una respuesta \"contundente y decisiva\", y desde entonces se han reportado misiles hacia Israel, con sirenas en buena parte del país, explosiones en Dubái y amenazas de misiles atendidas por Jordania, Kuwait y Arabia Saudí, que dice haber interceptado dos balísticos. El alcance real del daño es difícil de verificar: BBC Verify ha confirmado vídeos de una gran columna de humo en Mashad y de un edificio dañado y un incendio en un complejo de viviendas de Teherán. El Gobierno británico ha dicho que sus bases en la región no se usaron en los ataques.",
     "fuente_url": "https://www.bbc.com/news/articles/ck9ddqxx042do",
     "fuentes": [
      "https://www.bbc.com/news/articles/ck9ddqxx042do"
     ]
    },
    {
     "titular": "El objetivo era Jameneí: Trump habla de un 50 % o 70 % de que esté muerto",
     "cuerpo": "Según El País, el ataque buscaba repetir el guion con el que empezó la guerra: descabezar el régimen. Trump dijo al New York Times que hay una probabilidad \"del 50 %, quizá del 70 %\" de que hayan muerto el líder supremo, Mojtaba Jameneí, y el jefe de la Guardia Revolucionaria, y que se sabrá \"en las próximas 24 o 48 horas\", cuando aparezca el cuerpo. Los canales de Telegram iraníes difundían en las primeras horas nombres de otros posibles objetivos, entre ellos el presidente del Parlamento, Mohamed Baqer Qalibaf, principal negociador con Estados Unidos. La televisión estatal iraní ha confirmado la muerte de Sayed Jalili, exnegociador nuclear y asesor del líder supremo, junto a su familia, y el Mando Central ha confirmado que lanzó la llamada \"madre de todas las bombas\" (GBU-43, 9,8 toneladas) sobre una isla iraní en las primeras horas.",
     "fuente_url": "https://elpais.com/internacional/2027-01-02/el-lider-supremo-irani-mojtaba-jamenei-era-el-objetivo-del-nuevo-ataque-de-ee-uu-contra-iran.html",
     "fuentes": [
      "https://elpais.com/internacional/2027-01-02/el-lider-supremo-irani-mojtaba-jamenei-era-el-objetivo-del-nuevo-ataque-de-ee-uu-contra-iran.html"
     ]
    },
    {
     "titular": "Cuba defiende que sus drones eran \"defensivos\" y muestra el complejo bombardeado",
     "cuerpo": "En una visita de prensa al complejo militar-industrial Granma, en La Habana, el capitán Lázaro Hernández Gómez dijo que el sitio albergaba hasta 30 drones aéreos y 50 navales y que no podían usarse \"de ninguna manera\" para atacar. Trump justificó el bombardeo diciendo que allí se desarrollaban \"armas ofensivas\", y el presidente cubano, Miguel Díaz-Canel, lo calificó de \"difamatorio y falso\". En paralelo, funcionarios de inteligencia de EE UU enviaron al Congreso una carta con detalles desclasificados: Cuba prueba y produce vehículos submarinos no tripulados al menos desde 2024 y en 2026 hizo peticiones más urgentes de drones a un país que no identifican.",
     "fuente_url": "https://www.bbc.com/news/articles/c94ggked2rzjo",
     "fuentes": [
      "https://www.bbc.com/news/articles/c94ggked2rzjo"
     ]
    },
    {
     "titular": "Taiwán teme un efecto dominó tras Cuba e Irán",
     "cuerpo": "\"Taiwán es Taiwán\" es el mantra que repiten las autoridades de la isla desde el ataque de EE UU a Cuba, el lunes. El detonante no es solo el precedente de una isla atacada sin respaldo internacional y sin amenaza inminente: el 28 de diciembre, horas antes del bombardeo de La Habana, Trump escribió en Truth Social que \"casi todos los chips se hacen en China (¡Taiwán!)\", y el exembajador Nicholas Burns lo calificó como un \"cambio radical\" de la política estadounidense. Los expertos en la región coinciden en que un ataque chino no sería inminente, pero sí ven un precedente cómodo para Pekín. Por ley, Washington está obligado a vender armamento a la isla, y Pekín protesta cada vez que se aprueba un paquete militar.",
     "fuente_url": "https://elpais.com/us/2027-01-02/taiwan-teme-un-efecto-domino-tras-el-ataque-de-trump-a-cuba.html",
     "fuentes": [
      "https://elpais.com/us/2027-01-02/taiwan-teme-un-efecto-domino-tras-el-ataque-de-trump-a-cuba.html"
     ]
    },
    {
     "titular": "Los vecinos de Gurez cavaron cuatro días sin que la avalancha se supiera",
     "cuerpo": "La avalancha golpeó el 27 de diciembre la aldea de Gurez, en la Cachemira administrada por India, y la falta de conectividad y las carreteras cortadas impidieron que la noticia saliera: los vecinos que llegaron primero pasaron cuatro días buscando supervivientes en la nieve antes de que el mundo lo supiera. El Ejército indio, la policía y la administración local siguen trabajando en la zona. El balance de las avalanchas de esos días en Cachemira supera ya las 72 víctimas mortales.",
     "fuente_url": "https://www.bbc.com/news/articles/cmx22q790zl6o",
     "fuentes": [
      "https://www.bbc.com/news/articles/cmx22q790zl6o"
     ]
    },
    {
     "titular": "Explosión de un camión en el East Village de Nueva York: ocho heridos",
     "cuerpo": "El estallido se produjo hacia las 11.32 hora local en el barrio del East Village, en Manhattan, y se oyó a varias manzanas. La policía dice que la causa aparente fue una bombona de propano acoplada a un hornillo improvisado dentro del camión, que fue \"accidental\" y que no hay indicios de intención delictiva; la persona que manejaba el hornillo está detenida. Ocho personas resultaron heridas, dos de ellas graves, y el operativo movilizó a 130 efectivos de bomberos y ambulancias.",
     "fuente_url": "https://www.bbc.com/news/articles/ck3008qlzrg3o",
     "fuentes": [
      "https://www.bbc.com/news/articles/ck3008qlzrg3o"
     ]
    },
    {
     "titular": "España arranca el año con el calendario judicial como primera página",
     "cuerpo": "El año empieza en los tribunales con la misma intensidad con la que acabó 2026, según El País. La Audiencia Nacional debe decidir si imputa al PSOE como persona jurídica en el caso Leire Díez, que reanuda este enero los interrogatorios de la exmilitante socialista y de Santos Cerdán; José Luis Rodríguez Zapatero está citado a declarar como imputado el 26 de febrero, y sobre Feijóo, que prevé ser investido presidente en menos de quince días, planea la decisión del tribunal sobre el ingreso en prisión del exministro Jorge Fernández Díaz. La jueza María Tardón ha citado además a declarar en enero, como testigos, a siete altos cargos por la entrada masiva en Ceuta del 30 y 31 de julio.",
     "fuente_url": "https://elpais.com/espana/2027-01-02/la-intensa-agenda-judicial-marca-el-arranque-de-la-nueva-legislatura-con-el-psoe-en-el-disparadero.html",
     "fuentes": [
      "https://elpais.com/espana/2027-01-02/la-intensa-agenda-judicial-marca-el-arranque-de-la-nueva-legislatura-con-el-psoe-en-el-disparadero.html"
     ]
    }
   ]
  },
  {
   "id": "briefing-ia-y-hoteles",
   "titulo": "Briefing IA y hoteles",
   "intro": "El año empieza con dos avisos poco festivos: en EE UU los hoteleros van a tener más viajeros de empresa y menos margen, y en Baleares la temporada ya está vendida en un 19 % antes de empezar. Y desde ayer, dos baterías externas por pasajero y ninguna de más de 100 Wh.\n\n**LA DEL DÍA**",
   "piezas": [
    {
     "titular": "Más viajeros de empresa, menos margen: el aviso de CoStar para 2027 en EE UU",
     "cuerpo": "**Qué pasa:** Skift recoge el arranque de año del mercado estadounidense con una paradoja que sirve de manual. Los hoteleros entran en 2027 con más viajeros de negocios, demanda sostenida en lujo y upscale y casi ninguna competencia de obra nueva, y aun así esperan poca ganancia extra: el beneficio bruto por habitación disponible subirá un 2,8 %, frente al 5,8 % de 2026, según CoStar. El RevPAR crecerá un 2,7 %, menos de la mitad del 5,9 % estimado para 2026, y los propietarios consultados por Truist Securities en diciembre dicen que necesitan subir el ingreso total por habitación entre un 2,5 % y un 4,5 % solo para mantener el margen.\n\n**Por qué importa:** es la diferencia entre ocupación y rentabilidad, la misma que se vio en el golfo esta semana. La demanda no es el problema; la estructura de costes sí. Cuando el coste sube más que la tarifa, un hotel puede tener el mejor año de su historia en habitaciones vendidas y peor resultado que el anterior. Y eso cambia la conversación de presupuesto: se protege el margen, no el volumen.\n\n**Impacto estimado:** alto en planificación anual; bajo en operación diaria.\n\n**Caveat:** son previsiones (CoStar y Tourism Economics) y una encuesta a propietarios de Truist, no resultados cerrados; el artículo de Skift está parcialmente tras el muro y Marriott da su horquilla preliminar propia, del 3,5 % al 4,5 % global.\n\n**Para VesperBook:** si el año va de margen, el argumento para un independiente es coste por reserva y trabajo que se quita de encima, no una función nueva. Un panel que enseñe ocupación sin ingreso total por habitación cuenta media historia.\n\n**Para VesperMind:** en lujo el margen se defiende con precio y con huésped que repite, no con descuento. La tecnología que ayuda es la que sostiene la relación cuando el equipo va justo de tiempo.",
     "fuente_url": "https://skift.com/2027/01/01/u-s-hotels-face-a-profit-squeeze-in-2027-despite-more-business-travelers/",
     "fuentes": [
      "https://skift.com/2027/01/01/u-s-hotels-face-a-profit-squeeze-in-2027-despite-more-business-travelers/"
     ]
    },
    {
     "titular": "Baleares arranca 2027 con 2,6 millones de noches ya reservadas",
     "cuerpo": "**Qué pasa:** los hoteles de Baleares empiezan la temporada con 2,6 millones de pernoctaciones contratadas, el 19 % de las que comercializaron en todo 2026, según Tourinews a partir de la plataforma DataHotel de Dingus, con datos recopilados por Mallorcadiario.com a 14 de diciembre sobre 391 establecimientos. Mallorca concentró el 86 % de las pernoctaciones, con un alza de precio del 7,4 % que llega a rozar el 13 % en el norte de la isla. En la contratación de 2027, las agencias online aportan ocho de cada diez reservas nuevas y crecen un 18,1 %, mientras los touroperadores siguen canalizando el 39 % de las noches. Los meses de los extremos suben: mayo un 8 %, septiembre un 5,9 %, abril un 4,4 % y octubre un 4,2 %. El mercado español es el que más crece, con un 24,2 % más de noches.\n\n**Por qué importa:** es el retrato de una temporada que se vende antes de empezar y con el canal online ganando peso en la reserva nueva. Para un hotel pequeño, la lectura práctica es doble: la antelación ya no es una ventaja de los grandes y la dependencia del touroperador sigue ahí, con el 39 % de las noches.\n\n**Caveat:** son datos de una plataforma de gestión (Dingus) recogidos por un medio local, no estadística oficial; la muestra son 391 establecimientos y la foto es a 14 de diciembre.\n\n**Para VesperBook:** la venta anticipada es donde se decide el margen del verano. Ver qué se vendió, por qué canal y a qué precio, en enero y no en junio, es la diferencia entre gestionar y enterarse.\n\n**Para VesperMind:** con la temporada vendida de antemano, el margen de mejora en lujo está en el huésped que vuelve y en lo que se le ofrece antes de llegar, no en captar más volumen.",
     "fuente_url": "https://www.tourinews.es/empresas-turismo/los-hoteles-de-baleares-ya-suman-26-millones-de-reservas-para-2027-mas-de-la-mitad-a-traves-de-touroperadores_4496322_102.html",
     "fuentes": [
      "https://www.tourinews.es/empresas-turismo/los-hoteles-de-baleares-ya-suman-26-millones-de-reservas-para-2027-mas-de-la-mitad-a-traves-de-touroperadores_4496322_102.html"
     ]
    },
    {
     "titular": "Desde el 1 de enero, dos baterías externas por pasajero y ninguna por encima de 100 Wh",
     "cuerpo": "**Qué pasa:** la 68.ª edición del reglamento de mercancías peligrosas de la IATA, en vigor desde ayer, limita a dos las baterías externas o power banks que cada pasajero y cada tripulante puede llevar a bordo, y prohíbe las de más de 100 Wh; la revisión también baja de 20 a 18 el número máximo de baterías de repuesto. Varias aerolíneas ya aplicaban reglas parecidas: el grupo Lufthansa exige que los cargadores portátiles queden accesibles y a la vista.\n\n**Por qué importa:** es una norma que el huésped descubre en el aeropuerto, no en el hotel, y que le afecta justo cuando lleva el móvil, la tablet y la cámara. Para un hotel con préstamo de baterías, servicio de traslado o consigna, es una pregunta nueva en recepción desde esta semana.\n\n**Caveat:** la regla es de la IATA y la aplican las aerolíneas; el detalle de cómo se comprueba en cada compañía y aeropuerto varía, y la fuente consultada es secundaria (Tourinews y Euronews), no el texto del reglamento.\n\n**Para VesperBook:** si recepción presta power banks, conviene saber cuáles pasan de 100 Wh y tener una respuesta escrita para el huésped que pregunta si puede subir el suyo.\n\n**Para VesperMind:** un detalle de este tipo, resuelto antes de que el huésped llegue al aeropuerto, es exactamente el tipo de gesto que se recuerda.",
     "fuente_url": "https://www.tourinews.es/empresas-turismo/la-iata-limita-a-dos-las-baterias-externas-por-pasajero-y-prohibe-los-de-mas-de-100-wh_4496325_102.html",
     "fuentes": [
      "https://www.tourinews.es/empresas-turismo/la-iata-limita-a-dos-las-baterias-externas-por-pasajero-y-prohibe-los-de-mas-de-100-wh_4496325_102.html",
      "https://es.euronews.com/2026/12/30/iata-limitara-a-2-los-power-banks-por-pasajero-en-vuelos-desde-2027"
     ]
    },
    {
     "titular": "ESPAÑA Y EUROPA",
     "cuerpo": "Hosteltur abre el año con la lista de las diez palabras que resumen el sector en 2026, con \"agéntica\" entre ellas, y con dos noticias de negocio: Hilton desembarca con su marca de apartamentos en República Dominicana y México, y el año arranca con las nuevas normas sobre baterías portátiles en los aviones, la misma que abre este briefing. También sigue arriba el conflicto laboral de Lufthansa, con dos de cada tres tripulantes de cabina rechazando el acuerdo.\n\nTecnoHotel publica hoy una entrevista con una tesis incómoda, \"si solo medimos el crecimiento turístico, terminamos gestionando para seguir creciendo\", y dos piezas de tendencias para 2027: las nuevas prioridades del viajero y las tres tendencias que marcarán el negocio hotelero en España. En su portada sigue la integración de Canary Technologies con Neobookings para voz y chat con IA, que es del 17 de diciembre y ya te conté entonces.\n\nITH no publica novedades. Mantiene en agenda el DEPLOYTOUR Stakeholder Forum del 20 al 22 de enero y FITUR TechY.",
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
   "intro": "La ciudad arranca el año con dos obras en el centro de la conversación: el Zoo, que quiere abrir su primera gran área en noviembre, y la Rambla, que ya tiene fecha de preestreno. Y el balance de la Nochevieja en Catalunya.",
   "piezas": [
    {
     "titular": "El Zoo acelera para estrenar en noviembre su primera gran área de la reforma",
     "cuerpo": "La nueva zona naturalizada para los órix y las gacelas dama y dorca abrirá en noviembre, según El Periódico, y será la primera pieza de una transformación que seguirá con el resto de instalaciones entre 2028 y 2031. El Zoo ha enviado a sus cebras a Holanda, busca destino para los ñus e incorporará nuevas especies. La idea es pasar de animales en recintos a espacios naturalizados para especies incluidas en programas de conservación.",
     "fuente_url": "https://www.elperiodico.com/es/barcelona/20270102/barcelona-zoo-animales-obras-instalaciones-137861013",
     "fuentes": [
      "https://www.elperiodico.com/es/barcelona/20270102/barcelona-zoo-animales-obras-instalaciones-137861013"
     ]
    },
    {
     "titular": "La Rambla se preestrena el 5 y 6 de febrero con fuego, luz y música",
     "cuerpo": "Una semana antes de la inauguración oficial, la Rambla será uno de los escenarios de Llum BCN, con un recorrido artístico que combina instalaciones de fuego, esculturas, elementos lumínicos y música. La compañía francesa Carabosse presenta \"Ramblejar entre les flames\", una propuesta para pasear y redescubrir el paseo después de cuatro años de obras.",
     "fuente_url": "https://www.barcelona.cat/infobarcelona/es/fuego-luz-y-musica-en-el-espectaculo-de-preestreno-de-la-nueva-rambla_44262.html",
     "fuentes": [
      "https://www.barcelona.cat/infobarcelona/es/fuego-luz-y-musica-en-el-espectaculo-de-preestreno-de-la-nueva-rambla_44262.html"
     ]
    },
    {
     "titular": "La Nochevieja deja 63 detenidos en Catalunya, 22 por violencia machista o doméstica",
     "cuerpo": "El balance de los Mossos y la Esquadra recoge 63 detenciones, 23 incendios en viviendas y ningún muerto ni herido grave en las carreteras catalanas, con un descenso del 52 % de los accidentes de tráfico respecto al año anterior. Los 22 arrestos por violencia machista o doméstica son la parte del balance que más se repite cada año.",
     "fuente_url": "https://www.elperiodico.com/es/sociedad/20270101/nochevieja-cataluna-incidentes-112-mossos-esquadra-137968352",
     "fuentes": [
      "https://www.elperiodico.com/es/sociedad/20270101/nochevieja-cataluna-incidentes-112-mossos-esquadra-137968352"
     ]
    },
    {
     "titular": "Badalona construirá 19 viviendas sociales con un sistema modular",
     "cuerpo": "Vilalta Studio y Rossco City han ganado el concurso público para levantar en Badalona un edificio de 19 viviendas sociales con un sistema modular industrializado, pensado para reducir plazos y costes sin repetir los modelos de prefabricado del pasado. El proyecto forma parte de la apuesta del área metropolitana por llevar calidad arquitectónica a la vivienda protegida.",
     "fuente_url": "https://www.elperiodico.com/es/barcelona/20270101/badalona-tendra-19-viviendas-sociales-construidas-sistema-modular-industrializado-137794932",
     "fuentes": [
      "https://www.elperiodico.com/es/barcelona/20270101/badalona-tendra-19-viviendas-sociales-construidas-sistema-modular-industrializado-137794932"
     ]
    },
    {
     "titular": "Mil pantallas nuevas en las paradas de bus",
     "cuerpo": "TMB y el Ayuntamiento renuevan las 734 pantallas de información de las paradas de autobús con dispositivos más accesibles y más visuales, y amplían un 33 % las marquesinas con pantalla, con al menos 240 más. La información en tiempo real será más precisa y con datos avanzados del servicio.",
     "fuente_url": "https://ajuntament.barcelona.cat/premsa/2026/12/30/tmb-i-lajuntament-de-barcelona-milloren-i-amplien-la-informacio-en-temps-real-amb-un-miler-de-noves-pantalles-digitals-a-les-parades-de-bus/",
     "fuentes": [
      "https://ajuntament.barcelona.cat/premsa/2026/12/30/tmb-i-lajuntament-de-barcelona-milloren-i-amplien-la-informacio-en-temps-real-amb-un-miler-de-noves-pantalles-digitals-a-les-parades-de-bus/"
     ]
    },
    {
     "titular": "AGENDA",
     "cuerpo": "Cabalgata de Reyes, martes 5 de enero. Sigue en pie lo que te conté ayer: desembarco en el Portal de la Pau a las 16.30 y salida del parque de la Ciutadella a las 18.00, con el itinerario de siempre hasta la avenida de Francesc Ferrer i Guàrdia. El recorrido completo y los horarios, en la web del Ayuntamiento.\n\nLlum BCN, del 5 al 7 de febrero, con la Rambla como escenario de preestreno los días 5 y 6. El festival de luz llena varios barrios de instalaciones; el programa completo se publica en la web del festival.",
     "fuente_url": "https://www.barcelona.cat/nadal/ca/els-reis-dorient/la-cavalcada-de-reis",
     "fuentes": [
      "https://www.barcelona.cat/nadal/ca/els-reis-dorient/la-cavalcada-de-reis",
      "https://www.barcelona.cat/llumbcn/es/"
     ]
    }
   ]
  }
 ]
};
