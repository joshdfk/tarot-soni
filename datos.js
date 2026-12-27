// TRIFOLIO · objetos y ambientes (nombres, zonas, suelos, muebles y reparto)
// Objetos: clave: 'un nombre | frase si se puede pisar | tamaños | dónde va'
// dónde: n=pegado a pared norte, b=pegado a cualquier pared, c=centro, l=libre, m=junto a una mesa
export const OBJ = {};
`silla|una silla|en una silla|1x1|m
taburete|un taburete|en un taburete|1x1|m
sillon|un sillón|en un sillón|1x1|b
sofa|un sofá|en un sofá|2x1|n
banco|un banco|en un banco|2x1 1x1|b
cama|una cama|en una cama|1x2|n
alfombra|una alfombra|sobre una alfombra|2x1 1x2 2x2|c
cojin|un cojín|sobre un cojín|1x1|l
hamaca|una hamaca|en una hamaca|2x1|l
charco|un charco|en un charco|1x1|l
paja|un montón de paja|sobre un montón de paja|1x1|l
barca|una barca|en una barca|2x1|b
trono|un trono|en un trono|1x1|n
tumbona|una tumbona|en una tumbona|1x2|l
estera|una estera|sobre una estera|1x1 2x1|l
piel|una piel de oso|sobre una piel de oso|1x1 2x1|l
saco|un saco de dormir|en un saco de dormir|1x2|l
trampilla|una trampilla|sobre una trampilla|1x1|l
toalla|una toalla|sobre una toalla|1x1|l
hojas|un montón de hojas|sobre un montón de hojas|1x1|l
hielo|una placa de hielo|sobre una placa de hielo|1x1 2x1|l
mesa|una mesa||1x1 2x1|c
planta|una planta||1x1|b
arbol|un árbol||1x1|l
palmera|una palmera||1x1|l
cactus|un cactus||1x1|l
flores|un macizo de flores||1x1|b
arbusto|un arbusto||1x1|b
estanteria|una estantería||1x1 2x1|n
armario|un armario||1x1|n
mostrador|un mostrador||1x1 2x1|l
fogon|un fogón||1x1|n
nevera|una nevera||1x1|n
barril|un barril||1x1|b
caja|una caja de madera||1x1|b
cofre|un cofre||1x1|b
estatua|una estatua||1x1|l
columna|una columna||1x1|l
vasija|una vasija||1x1|b
hoguera|una hoguera||1x1|c
roca|una roca||1x1|l
pozo|un pozo||1x1|c
fuente|una fuente||1x1 2x2|c
estanque|un estanque||2x1 1x1|c
piano|un piano||2x1 1x1|b
lampara|una lámpara||1x1|b
espejo|un espejo||1x1|n
reloj|un reloj de pie||1x1|n
chimenea|una chimenea||1x1|n
farola|una farola||1x1|b
puesto|un puesto||1x1 2x1|n
carro|un carro||2x1 1x1|l
canon|un cañón||1x1|b
timon|un timón||1x1|c
mastil|un mástil||1x1|c
ancla|un ancla||1x1|l
tienda|una tienda de campaña||1x1|l
jaula|una jaula||1x1|b
antena|una antena||1x1|l
estufa|una estufa||1x1|n
altar|un altar||1x1|n
candelabro|un candelabro||1x1|l
farolillo|un farolillo||1x1|l
bonsai|un bonsái||1x1|b
bambu|un bambú||1x1|b
caballete|un caballete||1x1|l
vitrina|una vitrina||1x1 2x1|c
sarcofago|un sarcófago||1x1|b
obelisco|un obelisco||1x1|c
tambor|un tambor||1x1|l
armadura|una armadura||1x1|n
foco|un foco||1x1|b
maleta|una maleta||1x1|l
sombrilla|una sombrilla||1x1|l
caldero|un caldero||1x1|l
yunque|un yunque||1x1|l
perchero|un perchero||1x1|b
tocador|un tocador||1x1|n
maniqui|un maniquí||1x1|l
lena|un montón de leña||1x1|b
ordenador|un ordenador||1x1|n
colmena|una colmena||1x1|l
paca|una paca de heno||1x1|b
bidon|un bidón||1x1|b
menhir|un menhir||1x1|l
colmillo|un colmillo de mamut||1x1|l
meteorito|un meteorito||1x1|c
pedestal|un pedestal||1x1|c
biombo|un biombo||1x1|b
trineo|un trineo||1x1|l
termitero|un termitero||1x1|l
abrevadero|un abrevadero||1x1|b
cajafuerte|una caja fuerte||1x1|b
archivador|un archivador||1x1|n`.split('\n').forEach((l, i) => {
  const [k, un, en, t, d] = l.split('|');
  OBJ[k] = { i, k, un, en, t: t.split(' ').map(s => s.split('x').map(Number)), d, n: un.replace(/^una? /, '') };
});

// Ambientes. Cada lugar: nombre;tipo de límite;fondo;color del muro  y sus zonas: nombre|suelo|color|objetos
export const AMB = {};
const A = (k, n, lema, lugares, gente) => {
  AMB[k] = {
    k, n, lema,
    l: lugares.map(t => {
      const [cab, ...z] = t.trim().split('\n').map(s => s.trim());
      const [nom, lim, fondo, muro] = cab.split(';');
      return { n: nom, lim, fondo, muro, z: z.map(s => { const [n, s1, c, o] = s.split('|'); return { n, s: s1, c, o: o.split(' ') } }) };
    }),
    g: gente.trim().split('\n').map(s => { const [n, g, r, m] = s.trim().split('|'); return { n, g, r, m } })
  };
};

A('cafe', 'Café La Espuma', 'Un café de barrio con un secreto en cada taza', [`el salón;muro;pared;#2f6f67
la barra|mad|#c98a52|mostrador taburete taburete planta mostrador
el rincón de lectura|par|#b5653f|estanteria sillon lampara alfombra planta
las mesas del fondo|hid|#e9c8a0|mesa silla silla silla planta
el escaparate|dam|#8fc1b5|mesa silla silla flores planta
la entrada|hid|#d98f74|perchero alfombra reloj planta banco`, `la cocina;muro;pared;#c4573c
los fogones|dam|#f0d9b5|fogon fogon mesa caldero taburete
la despensa|mad|#a9774a|estanteria caja caja barril taburete
el obrador|ros|#d99a6c|mesa mesa taburete estanteria alfombra
el fregadero|dam|#a8cdd1|nevera charco mesa caja planta
el almacén|pie|#b9ae9c|caja barril estanteria caja silla`, `la terraza;seto;calle;#4c8a4a
el jardín|hie|#8dbb5e|arbol flores banco arbusto planta
el toldo|ros|#e0a27c|mesa silla silla sombrilla silla
la acera|pie|#c9c1b2|farola banco caja planta charco
la plazuela|ado|#bfa98d|fuente banco arbol farola flores
el parterre|hie|#a9c76b|flores arbusto hojas arbol banco`], `Alba|f|la camarera|llevaba un año sin ver una propina
Bruno|m|el barista|le habían robado la fórmula de su mezcla
Carla|f|la pastelera|no soportaba que otro firmara sus tartas
Damián|m|el cliente de siempre|debía una fortuna y se la iban a cobrar
Elsa|f|la novelista|necesitaba un final para su novela
Fermín|m|el panadero|lo iban a echar después de treinta años
Gala|f|la crítica gastronómica|alguien sabía que nunca probaba los platos
Hugo|m|el repartidor|había perdido un paquete que no debía existir
Inés|f|la dueña del local de al lado|quería tirar el tabique y quedarse con todo
Joel|m|el músico callejero|le habían prohibido tocar en la puerta
Lola|f|la florista|le habían quemado la tienda
Marcos|m|el friegaplatos|encontró una carta que no era para él
Nora|f|la estudiante|le habían copiado la tesis entera
Óscar|m|el inspector de sanidad|cobraba por no mirar
Pilar|f|la vecina del primero|vio desde su ventana algo que nadie creyó`);

A('teatro', 'Teatro Candilejas', 'La función siempre debe continuar', [`el escenario;muro;telon;#8f2f3f
el decorado|mad|#c58d5a|arbol foco maniqui trampilla columna
el foso de la orquesta|mad|#8d5a3b|piano silla silla tambor silla
el proscenio|par|#d6a066|foco trampilla sillon candelabro foco
los bastidores|mad|#a9714a|caja perchero caja silla espejo
la tramoya|pie|#a79a94|caja barril trampilla lampara taburete`, `los camerinos;muro;pared;#a8456b
el camerino de la diva|moq|#d77f95|tocador sofa flores espejo alfombra
la sastrería|mad|#d3a06f|maniqui maniqui mesa taburete armario
el pasillo|moq|#a34d57|perchero banco planta lampara espejo
la sala de ensayo|par|#d9b07d|espejo piano silla taburete alfombra
el almacén de atrezo|pie|#b3a79c|armadura cofre estatua trono caja`, `el patio de butacas;muro;telon;#7b2c45
la platea|moq|#b8485a|sillon sillon sillon alfombra lampara
los palcos|moq|#8e4a7a|sillon candelabro cojin sillon planta
el vestíbulo|mar|#e6d5c0|columna estatua alfombra planta banco
el ambigú|dam|#e3b9a0|mostrador taburete taburete mesa planta
la taquilla|hid|#d8b48a|mostrador silla reloj perchero caja`], `Amparo|f|la diva|le iban a dar su papel a otra
Baltasar|m|el director|el crítico tenía razón y eso era imperdonable
Celia|f|la sastra|cosió su nombre en un traje y se lo arrancaron
Diego|m|el galán|vivía con un nombre que no era el suyo
Eulalia|f|la apuntadora|cuarenta años susurrando sin un aplauso
Félix|m|el tramoyista|le culpaban de cada foco que caía
Greta|f|la bailarina|le habían serrado el tacón antes del estreno
Horacio|m|el crítico|escribía las críticas antes de ver las obras
Irene|f|la violinista|empeñó un violín que no era suyo
Julián|m|el acomodador|revendía las butacas de los muertos
Lucrecia|f|la empresaria|el teatro valía más quemado que lleno
Mauro|m|el pianista|le obligaban a tocar siempre la misma pieza
Noelia|f|la taquillera|faltaba dinero en la caja desde marzo
Orlando|m|el mago|le hacían chantaje desde hacía un año
Petra|f|la maquilladora|conocía todas las caras menos la del ladrón`);

A('granja', 'Granja Los Tilos', 'Aquí hasta las gallinas callan algo', [`el granero;madera;campo;#9a4a34
el pajar|mad|#d3a45f|paja paja caja barril lampara
el establo|tie|#b98a5c|abrevadero paja barril paca caja
el gallinero|tie|#d4b071|jaula paja caja jaula bidon
la cuadra|mad|#b57c4c|abrevadero paja barril paca taburete
el taller|pie|#b8aa94|mesa taburete yunque lena caja`, `la casa;muro;pared;#d08a3e
la cocina|ros|#d98f63|fogon mesa silla silla estanteria
el comedor|mad|#c48a55|mesa silla silla reloj alfombra
el dormitorio|mad|#d6a878|cama armario alfombra espejo planta
el porche|mad|#b98d63|banco sillon planta lena flores
la despensa|pie|#c2b59d|estanteria barril caja vasija taburete`, `el huerto;valla;campo;#a97945
los frutales|hie|#8fb858|arbol arbol caja hojas banco
el maizal|tie|#c79b56|carro paca paja arbusto caja
la charca|hie|#9cc27a|estanque charco roca arbusto banco
el corral|are|#dcbf87|abrevadero paca paja barril bidon
el invernadero|pie|#bfc7a8|flores planta mesa taburete colmena`], `Aurora|f|la granjera|querían vender las tierras a sus espaldas
Blas|m|el pastor|le habían arruinado el rebaño
Casilda|f|la veterinaria|firmó un certificado que era mentira
Dionisio|m|el tractorista|el tractor nunca fue suyo
Engracia|f|la quesera|le habían robado el cuajo de su abuela
Fabián|m|el jornalero|llevaba tres cosechas sin cobrar
Genoveva|f|la abuela de la casa|sabía dónde estaba enterrado el dinero
Hilario|m|el herrero|le devolvieron todas las herraduras
Isidra|f|la apicultora|alguien envenenó sus colmenas
Jaime|m|el lechero|aguaba la leche y lo habían pesado
Leonor|f|la heredera|el testamento tenía otra página
Mateo|m|el tratante de ganado|vendió dos veces la misma vaca
Nieves|f|la maestra del pueblo|leyó un cuaderno que no era de deberes
Onofre|m|el molinero|le iban a secar el arroyo
Paulina|f|la cocinera|llevaba meses robando y la habían visto`);

A('hotel', 'Gran Hotel Miramar', 'Cinco estrellas y ninguna coartada', [`la recepción;muro;pared;#2f5f86
la conserjería|mar|#e8dcc4|mostrador silla reloj maleta planta
el salón de té|moq|#7fb0b8|mesa sillon sillon lampara alfombra
el vestíbulo|dam|#efd9b0|columna sofa planta maleta alfombra
la biblioteca|par|#b0703f|estanteria sillon chimenea alfombra mesa
la consigna|mad|#c99b6d|maleta maleta cajafuerte estanteria taburete`, `las habitaciones;muro;pared;#6b5a93
la suite|moq|#c9879f|cama tocador sofa flores alfombra
la habitación azul|moq|#7a9fcb|cama lampara armario silla alfombra
la habitación verde|moq|#86b48e|cama espejo sillon planta maleta
el pasillo|moq|#b3514f|planta reloj banco lampara maleta
el cuarto de la limpieza|dam|#cfd9d6|estanteria caja charco armario taburete`, `la piscina;seto;mar;#3f9a8a
el solárium|mad|#d8a873|tumbona tumbona sombrilla toalla planta
las duchas|dam|#a5d5d8|charco charco banco toalla planta
el bar de la piscina|ros|#eab58a|mostrador taburete taburete sombrilla palmera
el jardín tropical|hie|#86bd6a|palmera flores banco hamaca estatua
el embarcadero|mad|#c99866|barca caja barril farola banco`], `Adela|f|la gobernanta|tenía la llave de todas las puertas menos de una
Bernardo|m|el botones|abrió la maleta equivocada
Claudia|f|la actriz de incógnito|alguien había vendido su habitación a la prensa
Darío|m|el conserje|apuntaba lo que oía en una libreta
Estela|f|la condesa|llevaba dos años sin pagar la cuenta
Fausto|m|el jugador de póquer|perdió una fortuna que no era suya
Gloria|f|la cantante del salón|le habían cortado el micrófono y el sueldo
Héctor|m|el socorrista|dejó morir a un hombre y alguien lo grabó
Ivonne|f|la perfumista|le robaron la última gota de su esencia
Jorge|m|el camarero|servía el champán bueno en botellas malas
Lidia|f|la directora|iban a rebajarle una estrella
Manuel|m|el jardinero|enterró algo bajo las palmeras
Natalia|f|la tenista|el partido estaba comprado
Omar|m|el joyero|llevaba años vendiendo perlas falsas
Patricia|f|la masajista|escuchó una confesión con los ojos cerrados`);

A('museo', 'Museo de Rarezas', 'Todo está etiquetado, menos la verdad', [`la sala de fósiles;muro;pared;#5b6f4e
los meteoritos|pie|#c6bda8|meteorito vitrina banco roca planta
los minerales|mar|#d9cfe0|vitrina vitrina roca banco lampara
los insectos|par|#bd8a57|vitrina caballete silla estanteria planta
la cúpula|mar|#efe3c9|columna estatua alfombra banco columna
la taquilla|dam|#cfd8c0|mostrador taburete perchero reloj planta`, `la galería de arte;muro;pared;#7a3d4e
los retratos|par|#c2854e|caballete sillon espejo alfombra estatua
las esculturas|mar|#ece4d8|estatua estatua columna banco planta
los paisajes|par|#d8a56a|caballete banco lampara planta alfombra
el arte moderno|dam|#f0ede6|maniqui caja cojin foco cojin
la sala egipcia|are|#e0c48f|sarcofago vasija obelisco vitrina banco`, `el almacén;muro;pared;#4f5b6e
el taller de restauración|mad|#cb9b69|mesa caballete taburete lampara estanteria
el archivo|mad|#a8764c|archivador estanteria mesa silla archivador
el muelle de carga|pie|#b1aba3|caja caja carro barril caja
el laboratorio|dam|#c3dbd8|mesa ordenador taburete nevera charco
la cámara acorazada|mar|#c9ccd3|cajafuerte cofre armadura cajafuerte alfombra`], `Ágata|f|la restauradora|borró sin querer una firma auténtica
Benito|m|el vigilante|se dormía siempre a las tres
Cloe|f|la guía|descubrieron sus títulos falsos
Dimas|m|el conservador|el meteorito de la entrada era falso
Elvira|f|la mecenas|quería recuperar lo que había donado
Fidel|m|el taxidermista|confundió dos encargos
Gema|f|la geóloga|certificó un diamante falso
Herminio|m|el coleccionista|le faltaba una sola pieza
Iris|f|la fotógrafa|había revelado lo que no debía
Justo|m|el subastador|pujaba contra sí mismo
Lorena|f|la arqueóloga|su mayor hallazgo era un montaje
Martín|m|el escultor|le habían robado la autoría de su obra
Noa|f|la becaria|le prometieron una plaza y se la dieron a otro
Octavio|m|el historiador|citaba un libro que no existía
Paloma|f|la pintora|le destruyeron la obra de toda una vida`);

A('circo', 'Circo Volandero', 'Más difícil todavía', [`la pista;madera;carpa;#c0392f
la arena central|are|#e3bd7a|pedestal canon foco tambor cojin
las gradas|mad|#c98352|banco banco caja lampara banco
la entrada de artistas|tie|#c79a66|espejo perchero caja alfombra foco
la orquesta|mad|#b8714d|piano tambor silla silla tambor
las jaulas|are|#d6a765|jaula pedestal paja barril jaula`, `las caravanas;valla;campo;#c98a2f
la caravana dorada|moq|#e0ae55|cama cofre espejo alfombra lampara
la cocina de campaña|tie|#c99f6e|fogon caldero mesa taburete barril
el tendedero|hie|#a5c26c|perchero caja charco banco arbol
la caravana roja|moq|#c65a4d|cama armario cojin mesa tambor
los establos|tie|#bb8d5b|abrevadero paca paja barril lena`, `la feria;valla;carpa;#7d4fa0
el tiro al blanco|mad|#c98f7a|puesto caja farolillo banco biombo
la tómbola|hid|#f0c36d|puesto caja farola taburete planta
la churrería|ros|#e9a878|puesto caldero mesa silla silla
la noria|ado|#bcaec7|farola banco farolillo charco flores
la carpa de la pitonisa|moq|#6f5b9c|mesa cojin candelabro biombo alfombra`], `Anselmo|m|el director de pista|la caja del circo tenía doble fondo
Berta|f|la trapecista|alguien aflojó su cuerda
Cosme|m|el payaso|ya nadie se reía con él
Dalila|f|la domadora|la culpaban de la muerte de un domador
Ernesto|m|el forzudo|le debía dinero a gente muy peligrosa
Fiona|f|la funambulista|le cortaron la red del contrato
Gaspar|m|el taquillero|vendía entradas para funciones que no existían
Helga|f|la mujer bala|le cambiaron la pólvora
Ismael|m|el malabarista|pasaba joyas robadas de pueblo en pueblo
Jimena|f|la contorsionista|cabía justo en la caja fuerte
Lázaro|m|el lanzador de cuchillos|falló una vez y lo grabaron
Mirta|f|la pitonisa|le habían pagado por callar
Nicanor|m|el zancudo|desde arriba se ve todo
Olivia|f|la amazona|sabotearon su número y casi la matan
Prudencio|m|el vendedor de algodón|vendía algo más que algodón`);

A('prehistoria', 'El valle del mamut', 'El primer crimen necesitó el primer detective', [`la cueva;roca;cueva;#6d5a4d
las pinturas|pie|#c9a583|roca hoguera piel vasija piel
el hogar|tie|#b97f55|hoguera piel piel lena vasija
el fondo de la cueva|pie|#8f8296|roca charco menhir roca piel
la boca de la cueva|tie|#cfa676|roca arbusto lena piel arbusto
el nicho de las pieles|pie|#b49a86|piel piel vasija tambor roca`, `el campamento;roca;montes;#7f6748
las tiendas|hie|#a8b566|tienda tienda piel lena arbusto
la gran hoguera|tie|#c78c57|hoguera piel tambor menhir roca
el secadero|are|#dbb47b|piel lena vasija piel caldero
el taller de sílex|pie|#bdb2a1|roca roca piel vasija colmillo
el osario|hie|#94ab5a|colmillo piel roca arbusto colmillo`, `el río;roca;montes;#5f7d6a
la orilla|are|#e0c590|barca roca charco estanque arbusto
el bosque|hie|#7fa355|arbol arbol hojas arbusto roca
el vado|pie|#a9bdb4|charco charco roca estanque roca
el pedregal|pie|#c3b7a2|roca roca menhir hojas arbusto
el claro|hie|#a3bd63|menhir flores hojas arbol arbusto`], `Arda|f|la recolectora|alguien cambió las setas buenas por las malas
Boro|m|el cazador|juró que el mamut lo mató él
Chispa|f|la guardiana del fuego|se le apagó una noche
Duna|f|la curandera|uno de sus remedios había matado
Eko|m|el pintor de la cueva|pintaron encima de su bisonte
Fura|f|la rastreadora|descubrió quién la seguía
Grum|m|el jefe del clan|soñó que lo destronaban
Hiedra|f|la tejedora|le robaron la primera aguja
Iko|m|el aprendiz|le robaron su invento
Jara|f|la pescadora|le vaciaban las trampas al alba
Lasca|m|el tallador de sílex|le copiaron el filo
Musgo|m|el vigía|se quedó dormido en la roca
Nube|f|la que cuenta historias|cambió el final de una leyenda
Oso|m|el portador de pieles|cargaba con todo y con todos
Pizca|f|la hermana del jefe|ella también quería el bastón`);

A('egipto', 'Tebas, orilla del Nilo', 'Lo que se entierra no siempre está muerto', [`el templo;piedra;templo;#c98f45
la sala de columnas|are|#e6c98f|columna columna estera vasija candelabro
el santuario|mar|#f0dcb0|altar estatua candelabro alfombra vasija
la cámara del tesoro|pie|#d8b06a|cofre sarcofago vasija cofre estera
el patio|are|#ecd4a0|obelisco palmera banco estanque estatua
la sala de los escribas|ros|#d99c66|mesa estera cojin estanteria vasija`, `el mercado;piedra;desierto;#b9703f
los puestos|are|#e2bd80|puesto vasija caja cojin puesto
la plaza del obelisco|mar|#ead6ac|obelisco palmera banco estatua vasija
el taller del alfarero|ros|#cf8a5a|vasija vasija taburete mesa caldero
la casa de la cerveza|tie|#c9995f|barril mesa cojin cojin vasija
el patio de carros|are|#dcb473|carro paja barril caja palmera`, `el embarcadero;piedra;desierto;#4f8f8a
el muelle|mad|#c79a62|barca caja vasija barril barca
los juncos|hie|#9dbb6b|bambu charco estanque hojas roca
el palmeral|are|#e7cf95|palmera palmera estera hamaca arbusto
el almacén de grano|ros|#d3a066|caja vasija paja barril caja
el amarre real|mar|#f0dfb8|estatua trono alfombra barca columna`], `Ahmes|m|el escriba|copió mal el nombre del faraón
Beket|f|la bailarina|sabía demasiado de la procesión
Caemu|m|el capataz|faltaban bloques en la pirámide
Djer|m|el embalsamador|vendaba a quien pagaba menos
Esna|f|la cocinera del templo|los dioses no probaban su pan
Fayum|m|el pescador|sacó del Nilo algo que brillaba
Gebu|m|el guardián|dejó abierta la puerta del tesoro
Hatia|f|la sacerdotisa|el oráculo le llevaba la contraria
Ipuy|m|el escultor|le negaron el pago de tres años
Jepri|m|el astrónomo|se equivocó de eclipse
Lotis|f|la jardinera|alguien pisó sus lotos azules
Meryt|f|la cantora|le hicieron callar ante la reina
Nebet|f|la noble|su tumba le quedaba pequeña
Osorno|m|el general|perdió una batalla jugando a los dados
Penu|m|el vendedor de amuletos|robaba en las tumbas de noche`);

A('medieval', 'Castillo de Peñarrota', 'Un foso, tres torres y mil rencores', [`el gran salón;piedra;castillo;#5a6478
el estrado|moq|#a8434a|trono candelabro alfombra armadura columna
la mesa larga|mad|#b27a4a|mesa silla silla candelabro barril
la chimenea|pie|#b7ab9a|chimenea sillon piel lena alfombra
la galería de armas|pie|#a7a9ad|armadura armadura cofre banco estatua
la capilla|mar|#d9d2c4|altar candelabro banco columna estatua`, `las cocinas;piedra;castillo;#8a5a3c
los fogones|pie|#c0a78a|fogon caldero mesa taburete lena
la bodega|pie|#a08f86|barril barril caja trampilla vasija
la despensa|ros|#cf9264|estanteria caja vasija paja barril
el horno|ros|#d9a070|chimenea mesa taburete lena caja
el patio del pozo|ado|#b8ad98|pozo charco banco planta barril`, `el patio de armas;piedra;montes;#6f7a5a
las caballerizas|tie|#bd915f|abrevadero paja barril paca carro
el huerto|hie|#93b75c|flores arbol arbusto banco colmena
la torre|pie|#b1aca4|armadura cofre canon banco trampilla
la herrería|pie|#a98f7c|yunque lena mesa armadura taburete
el mercado|ado|#c4ae8a|puesto carro caja barril jaula`], `Aldara|f|la dama de compañía|guardaba cartas que ardían solas
Beltrán|m|el caballero|ganó un torneo con lanza prestada
Constanza|f|la condesa|la corona le apretaba
Dalmau|m|el halconero|su halcón volvió con un anillo
Ermesinda|f|la abadesa|vendió la misma reliquia tres veces
Fernán|m|el escudero|llevaba años limpiando la espada de otro
Guiomar|f|la boticaria|le faltaba un frasco de la balda de arriba
Hernando|m|el herrero|forjó una llave sin preguntar
Isabela|f|la hilandera|tejió un tapiz que contaba demasiado
Jimeno|m|el bufón|esta vez no era una broma
Lope|m|el cocinero|le hicieron probar su propia sopa
Mencía|f|la lavandera|encontró sangre que no era de caza
Nuño|m|el carcelero|se le escapó el preso equivocado
Oria|f|la hija del molinero|le prometieron tierras y le dieron piedras
Pelayo|m|el trovador|nadie pagó su última balada`);

A('piratas', 'La Gaviota Tuerta', 'Quien encuentra el mapa pierde la cabeza', [`la cubierta;madera;mar;#7a4a2e
la proa|mad|#cd9a5f|ancla canon barril caja estera
la popa|mad|#c28b52|timon cofre barril farola estera
el palo mayor|mad|#d9ab70|mastil barril caja hamaca trampilla
los cañones|mad|#b67d49|canon canon barril caja trampilla
el puente de mando|par|#b8703e|timon mesa silla cofre alfombra`, `la bodega;madera;barco;#5b3d2c
los camarotes|mad|#b98553|hamaca hamaca cofre lampara silla
la cocina|mad|#c4915d|fogon caldero mesa taburete barril
el calabozo|pie|#9b928c|paja jaula charco barril caja
la santabárbara|mad|#a5714a|barril barril canon caja taburete
la sala de mapas|par|#c4854b|mesa silla estanteria cofre alfombra`, `la isla;roca;mar;#4f8a5b
la playa|are|#f0d79c|palmera barca cofre charco toalla
la selva|hie|#7fae58|palmera arbusto hojas arbol roca
la cala|are|#e8cb90|roca barca palmera estanque ancla
las ruinas|pie|#bdb59c|columna estatua menhir hojas columna
el campamento|are|#dfbd80|tienda hoguera barril hamaca caja`], `Adriana|f|la capitana|la tripulación votó a otra
Barrabás|m|el contramaestre|contaba las monedas de noche
Candela|f|la artillera|le mojaron la pólvora
Dídac|m|el cocinero|envenenó a media tripulación por encargo
Esmeralda|f|la polizona|la descubrieron dentro de un barril
Fosco|m|el timonel|llevaba el rumbo a otro puerto
Gavina|f|la cartógrafa|dibujó una isla de más
Hipólito|m|el grumete|se cansó de fregar la cubierta
Isaura|f|la espadachina|le rompieron la espada a traición
Jonás|m|el vigía|vio algo en cubierta que no debía ver
Lupe|f|la cirujana|dejó morir a un oficial en su mesa
Melquíades|m|el carpintero|el agujero lo hizo él
Nerea|f|la buceadora|encontró el tesoro y no la creyeron
Ovidio|m|el prisionero|tenía la llave desde el principio
Perla|f|la contrabandista|la habían vendido a la marina`);

A('oeste', 'Polvareda, territorio sin ley', 'En este pueblo solo es rápido el rumor', [`el saloon;madera;oeste;#8a5230
la barra|mad|#bf8450|mostrador taburete barril mostrador espejo
las mesas de juego|mad|#cf9c62|mesa silla silla silla lampara
el escenario|par|#b96f43|piano foco silla alfombra cojin
el reservado|moq|#a8434a|sofa mesa lampara cofre alfombra
la entrada|mad|#d9ad75|perchero banco barril reloj planta`, `la calle mayor;madera;oeste;#a8743f
la oficina del sheriff|mad|#c99560|mesa silla jaula archivador perchero
el banco|dam|#e1cda4|mostrador cajafuerte silla reloj cajafuerte
la barbería|dam|#c9dcd8|espejo sillon taburete tocador charco
la calle|are|#e3bd83|carro barril abrevadero farola charco
el almacén|mad|#b98a58|caja estanteria barril caja taburete`, `el rancho;valla;desierto;#9a5f38
el corral|are|#dfb67a|abrevadero paca paja barril bidon
el establo|tie|#bb8a59|paja paca caja yunque taburete
el porche|mad|#cda06c|banco sillon planta barril lampara
el patio del pozo|are|#e8c78d|pozo carro lena charco barril
el desierto|are|#efcf95|cactus cactus roca hojas roca`], `Abigail|f|la dueña del saloon|le aguaron el whisky y la fama
Buck|m|el vaquero|perdió el caballo en una apuesta
Clementina|f|la maestra|descubrió que el alcalde no sabía leer
Dexter|m|el tahúr|le pillaron haciendo trampas
Edna|f|la telegrafista|leyó un mensaje antes que su dueño
Floyd|m|el barbero|afeitó a un hombre buscado
Grace|f|la cazarrecompensas|la recompensa era por ella
Harvey|m|el banquero|la caja fuerte llevaba meses vacía
Ivy|f|la cantante|le cambiaron la letra de su canción
Jed|m|el herrero|fundió algo que no era hierro
Lucinda|f|la ranchera|le movieron las vallas de noche
Mortimer|m|el enterrador|enterraba a gente que aún respiraba
Nelly|f|la cocinera|le habían quitado a su hija
Otis|m|el buscador de oro|la mina valía una fortuna y no era suya
Peggy|f|la cochera de la diligencia|llevaba un pasajero que no figuraba`);

A('roma', 'Roma, bajo el Imperio', 'Todos los puñales llevan a Roma', [`la villa;piedra;templo;#a34b3c
el patio central|mar|#efe6d6|estanque columna banco planta estatua
el comedor|hid|#e3b48a|sofa mesa cojin candelabro vasija
la biblioteca|hid|#d9a06f|estanteria mesa silla lampara estatua
el altar familiar|mar|#e8d2b0|altar candelabro alfombra vasija cojin
el vestíbulo|dam|#e9dcc3|columna banco estatua alfombra vasija`, `las termas;piedra;templo;#3f7f8c
la sala caliente|hid|#e8b79a|estufa banco vasija toalla charco
la sala fría|hid|#a9cfd6|estanque toalla estatua banco charco
el vestuario|mar|#ddd3c6|banco armario toalla espejo vasija
la palestra|are|#e6c88f|columna estera estatua estera tambor
el jardín|hie|#97bb66|flores banco fuente arbol arbusto`, `el foro;piedra;ciudad;#b98a4a
el mercado|ado|#d3bb93|puesto carro vasija caja puesto
el templo|mar|#f1e7d4|altar columna columna estatua alfombra
la tribuna|mar|#e0cfae|estatua silla columna banco obelisco
la fuente|ado|#c9bca4|fuente banco arbol charco vasija
los soportales|ros|#d89b6c|columna mesa taburete barril taburete`], `Aurelia|f|la patricia|su dote se había evaporado
Balbo|m|el senador|compró los votos a crédito
Camila|f|la sacerdotisa|dejó apagarse el fuego sagrado
Druso|m|el gladiador|el combate estaba amañado
Emilia|f|la poetisa|recitaron sus versos con otro nombre
Flavio|m|el comerciante|traficaba con esclavos huidos
Galeria|f|la perfumista|le vaciaron el frasco del emperador
Helvio|m|el centurión|vendió a sus propios soldados
Ilaria|f|la adivina|predijo una muerte y le pagaron por acertar
Justino|m|el cocinero|le ordenaron servir un plato envenenado
Livia|f|la médica|sabía distinguir una siesta de un veneno
Marcelo|m|el auriga|alguien limó su rueda
Numa|m|el arquitecto|un puente suyo se hundió con gente encima
Octavia|f|la heredera|tenía demasiados hermanos
Póstumo|m|el prestamista|le debían una fortuna y se reían de él`);

A('kioto', 'Kioto en primavera', 'Bajo los cerezos también cae la noche', [`el jardín;bambu;cerezos;#5f7f56
el estanque|hie|#9fc07a|estanque roca farolillo banco bambu
el bosque de bambú|hie|#86ab62|bambu bambu hojas roca farolillo
el jardín de piedras|are|#e9e0cb|roca roca bonsai estera estera
los cerezos|hie|#d9c3a0|arbol arbol hojas banco farolillo
el puente|mad|#c96a4a|farolillo banco estanque bambu caja`, `la casa de té;madera;pared;#8a6b4a
la sala de tatami|tat|#d8cf94|mesa cojin cojin bonsai farolillo
la cocina|mad|#b98659|fogon caldero estanteria mesa taburete
la veranda|mad|#cfa06b|cojin planta farolillo banco bonsai
la habitación de invitados|tat|#cbc486|estera armario biombo cofre estera
la entrada|pie|#bdb7aa|perchero bambu banco armadura vasija`, `la calle de los faroles;madera;cerezos;#8c3f46
el mercado|ado|#c9b79c|puesto caja barril farolillo puesto
la tienda de abanicos|mad|#d7a873|mostrador estanteria cojin biombo vasija
el santuario|pie|#c5c0b4|altar farolillo estatua tambor banco
la posada|tat|#d3c88c|estera mesa cojin farolillo barril
el callejón|ado|#a9a4b0|charco farolillo barril caja planta`], `Akira|m|el jardinero|alguien podó su bonsái de cien años
Botan|f|la florista|le cambiaron los crisantemos por cardos
Chiyo|f|la maestra del té|alguien removió el té al revés
Daichi|m|el samurái retirado|empeñó su espada
Emi|f|la calígrafa|falsificó una firma sin saberlo
Fumiko|f|la posadera|el huésped de la seis no existía
Goro|m|el luchador de sumo|cayó sin que nadie lo empujara
Hana|f|la bailarina|le cortaron el lazo del kimono
Isamu|m|el monje|rompió su voto de silencio
Jun|m|el fotógrafo|fotografió una sombra de más
Lin|f|la comerciante de seda|pasaba opio entre la seda
Midori|f|la intérprete de koto|le faltaba una cuerda
Naoki|m|el cocinero|sirvió el pez globo equivocado
Osamu|m|el alfarero|le habían robado un horno y un hijo
Patrick|m|el turista|no era ningún turista`);

A('venecia', 'Venecia en carnaval', 'Todos llevan máscara, hasta la verdad', [`el palacio;muro;pared;#8a3b58
el salón de baile|mar|#eedcc6|columna candelabro alfombra piano espejo
la biblioteca|par|#b57343|estanteria sillon mesa lampara alfombra
el comedor|par|#cc9058|mesa silla silla candelabro chimenea
la alcoba|moq|#b06a93|cama tocador cofre alfombra espejo
el recibidor|dam|#e6cfa9|estatua banco perchero planta reloj`, `el canal;piedra;canal;#4a7a8c
el embarcadero|mad|#bf9263|barca barca farola caja barril
el puente|pie|#cfc2ae|farola banco estatua flores charco
los amarres|mad|#a98257|barca farola barril caja estera
el mercado|ado|#d3b48f|puesto caja barril puesto taburete
la plazuela|ado|#c7baa6|pozo banco farola planta fuente`, `el taller de máscaras;muro;pared;#3e6b8a
el taller|mad|#cd9c66|mesa taburete biombo maniqui lampara
el almacén|pie|#b8ada1|caja estanteria caja maniqui barril
el probador|moq|#c86f86|espejo cojin perchero maniqui alfombra
la tienda|hid|#e2b98a|mostrador vitrina vitrina silla maniqui
la buhardilla|mad|#b98a60|cama cofre caballete silla reloj`], `Allegra|f|la soprano|le desafinaron el clavecín
Bartolo|m|el gondolero|llevó a alguien que no volvió
Chiara|f|la vidriera|le robaron el secreto del cristal rojo
Donato|m|el boticario|vendía perlas molidas que eran tiza
Eleonora|f|la marquesa|su palacio se hundía dos dedos al año
Fabrizio|m|el conde|había matado al verdadero conde
Ginevra|f|la pintora|retrató a quien no debía
Heinrich|m|el banquero|el oro no llegó nunca
Ilario|m|el panadero|encontró un anillo con un dedo dentro
Jacopo|m|el espía|lo habían delatado
Lorenzo|m|el relojero|paró el reloj de la torre
Marietta|f|la encajera|bordó un mensaje en un pañuelo
Nicola|m|el cocinero|reconoció a quien lo arruinó
Ornella|f|la modista|hizo dos máscaras iguales
Pietro|m|el anticuario|vendió una reliquia robada`);

A('antartida', 'Base Antártica Aurora', 'Seis meses de noche y nadie duerme', [`el laboratorio;muro;pared;#3f7196
los acuarios|dam|#a9d3dc|estanque mesa ordenador taburete charco
la sala de muestras|dam|#d5dde2|nevera vitrina mesa taburete caja
la sala de radio|moq|#6f8fae|ordenador silla archivador mesa estanteria
el observatorio|mar|#c8cfdd|antena ordenador silla cofre alfombra
el invernadero|pie|#b9cfa5|planta flores mesa lampara taburete`, `el refugio;muro;pared;#c0563b
la cantina|dam|#e8c9a0|mesa silla silla fogon nevera
los dormitorios|moq|#7f93b8|cama saco armario lampara maleta
la enfermería|dam|#d8ebe8|cama estanteria taburete nevera charco
la sala de estar|mad|#cf9d6b|sofa estufa alfombra estanteria piano
la despensa|pie|#bcbcc0|caja barril estanteria caja maleta`, `el hielo;nieve;polo;#6fa3bd
el depósito exterior|nie|#eef4f7|bidon caja hielo roca bidon
la pista de aterrizaje|nie|#dfe9ef|antena caja bidon hielo farola
la grieta|hlo|#a9d2e3|hielo charco roca hielo caja
el campamento|nie|#e6eef2|tienda saco trineo caja estufa
la cueva de hielo|hlo|#8fc3dc|roca hielo farolillo caja charco`], `Astrid|f|la bióloga|alguien falsificó sus muestras
Björn|m|el piloto|transportaba algo que no figuraba
Camille|f|la glacióloga|el hielo contaba otra historia
Dmitri|m|el mecánico|faltaba una pieza del generador
Elena|f|la jefa de la base|ocultó un mensaje de rescate
Finn|m|el cocinero|racionaba la comida a escondidas
Gudrun|f|la médica|recetó sueño y nadie despertaba
Hassan|m|el meteorólogo|ocultó el aviso de la tormenta
Ingrid|f|la astrónoma|le robaron el descubrimiento de su vida
Javier|m|el buzo|vio una puerta bajo el hielo
Li|f|la ingeniera de robots|borró los registros de una noche
Magnus|m|el guía polar|abandonó a un compañero en la nieve
Nadia|f|la fotógrafa|la foto del premio era un montaje
Otto|m|el radiotelegrafista|respondía a una voz desconocida
Priya|f|la geóloga|encontró algo que latía`);

A('sabana', 'Campamento Acacia', 'De noche, los ojos que brillan no son los peligrosos', [`el campamento;valla;sabana;#a8713a
las tiendas|are|#e3c287|tienda tienda saco lampara cofre
la cocina|tie|#c9955a|fogon mesa taburete caldero barril
la hoguera|are|#dcb072|hoguera banco tambor lena estera
el mirador|mad|#c98f58|banco sillon lampara planta estera
el almacén|tie|#bf935f|caja caja barril maleta jaula`, `la sabana;roca;sabana;#c48a3a
la gran acacia|hie|#c9bd62|arbol hojas termitero roca hamaca
los pastos|hie|#d6c566|termitero hojas arbusto hojas roca
las rocas|pie|#c9ae8c|roca roca termitero arbusto hojas
la pista|tie|#d3a263|carro caja maleta roca charco
el poblado|are|#e0b77c|tienda hoguera vasija estera tambor`, `la charca;roca;sabana;#5f8f6a
la orilla|are|#e6cd97|estanque charco barca roca hojas
los juncos|hie|#a3bf6a|bambu charco barca hojas bambu
el observatorio|mad|#c59660|banco caja lampara taburete antena
el barrizal|tie|#a87a52|charco charco termitero roca lena
el palmeral|hie|#b0c16b|palmera palmera hamaca arbusto estera`], `Amara|f|la guía|vendieron la ruta que solo ella conocía
Baraka|m|el conductor|el todoterreno no se averió solo
Cynthia|f|la millonaria|el collar era de su hermana
Dayo|m|el rastreador|las huellas llevaban a su tienda
Esther|f|la piloto|aterrizó donde no debía
Femi|m|el cocinero|lo iban a despedir sin pagarle
Gerald|m|el explorador|se atribuyó el mérito de un muerto
Halima|f|la veterinaria|le faltaban tres dardos dormideros
Imani|f|la guardabosques|encontró trampas nuevas
Jabari|m|el músico|le rajaron el tambor
Lindiwe|f|la fotógrafa|su mejor foto salía en otra revista
Moses|m|el guarda nocturno|cobraba por mirar hacia otro lado
Nia|f|la bióloga|denunció a los furtivos y nadie hizo nada
Oliver|m|el cineasta|preparó una muerte ante la cámara
Penélope|f|la ornitóloga|falsificó el estudio que la hizo famosa`);

A('zoco', 'Marrakech, puerta del desierto', 'Todo tiene un precio, y el silencio más', [`el zoco;piedra;arcos;#b5533c
las especias|ros|#e0995f|puesto vasija caja puesto cojin
las alfombras|tie|#d3a06a|alfombra alfombra cojin puesto cofre
los faroles|ros|#c98257|farolillo farolillo puesto taburete vasija
el cuero|tie|#c08a55|puesto maniqui barril taburete caja
la plaza|are|#e9c78f|fuente banco palmera carro tambor`, `el riad;piedra;arcos;#2f7f86
el patio|hid|#a9d0cf|fuente palmera banco columna planta
la azotea|ros|#e3a679|cojin planta sofa farolillo alfombra
el salón|hid|#d98f6c|sofa mesa cojin farolillo alfombra
la alcoba|moq|#a8507a|cama cofre espejo farolillo alfombra
los baños|hid|#9fc9d6|estanque charco toalla vasija banco`, `el oasis;roca;desierto;#c98b3f
el palmeral|hie|#b9c272|palmera palmera estera estanque arbusto
las dunas|are|#f0cf8e|roca estera cactus roca tienda
el campamento|are|#e6be7e|tienda hoguera cojin alfombra tambor
el pozo|are|#dcb67b|pozo vasija charco palmera caja
el corral|tie|#cf9f63|abrevadero paja barril paca lena`], `Amina|f|la tejedora|deshicieron su alfombra hilo a hilo
Bilal|m|el guía|entregaba viajeros a los ladrones
Chakib|m|el alfarero|escondía algo en la arcilla
Dunia|f|la bailarina|le robaron las monedas del cinturón
Elías|m|el cuentacuentos|nadie quiso oír el último capítulo
Fátima|f|la dueña del riad|escondía a un fugitivo en la azotea
Ghali|m|el camellero|lo perdió todo en una apuesta amañada
Hayat|f|la perfumista|fabricaba veneno por encargo
Idris|m|el farolero|apagó la luz un minuto justo
Jalila|f|la herborista|le faltaba una hierba prohibida
Latifa|f|la joyera|el rubí volvió convertido en vidrio
Mustafá|m|el vendedor de alfombras|pasaba mensajes escondidos en las alfombras
Nadir|m|el aguador|el pozo tenía otro dueño
Omaima|f|la calígrafa|escribió una deuda con tinta que se borra
Pascal|m|el anticuario|compraba lo que otros robaban`);

A('mexico', 'Noche de Muertos', 'Esta noche vuelven todos, también los testigos', [`la plaza;muro;fiesta;#c2487a
el quiosco|hid|#e6a35f|tambor silla silla farolillo flores
los puestos|ado|#d9b184|puesto caja puesto barril taburete
la ofrenda|hid|#e8b04e|altar candelabro flores alfombra candelabro
la cantina|dam|#e0b58c|mostrador taburete mesa barril silla
la fuente|ado|#cbb79c|fuente banco arbol farola flores`, `la hacienda;muro;fiesta;#d08a2e
el patio|hid|#e9c07a|pozo cactus banco planta vasija
la cocina|ros|#d98b5f|fogon caldero mesa silla vasija
el salón|ros|#cf8468|sofa piano espejo alfombra lampara
el dormitorio|mad|#c98f62|cama armario cofre alfombra reloj
las cuadras|tie|#c49a63|abrevadero paja barril carro yunque`, `el cementerio;piedra;noche;#5b4a86
el camino de flores|hie|#8aa863|flores flores farolillo banco candelabro
la capilla|mar|#d9cde0|altar candelabro banco columna estatua
la arboleda|hie|#789c66|arbol arbol hojas farolillo roca
las lápidas|pie|#b3aabf|estatua columna candelabro flores roca
el mirador|pie|#c7b8a4|banco farola cactus estera cactus`], `Abelardo|m|el mariachi|le habían matado a un hermano
Blanca|f|la florista|no le pagaron ni una flor
Casimiro|m|el panadero|encontró una prueba dentro de la masa
Dolores|f|la actriz|su papel de muerta era demasiado real
Efraín|m|el charro|se cayó del caballo ante todo el pueblo
Fabiola|f|la pintora|taparon su mural de una noche para otra
Gonzalo|m|el sepulturero|cavó un hoyo que nadie encargó
Herlinda|f|la cocinera|le robaron la receta del mole
Itzel|f|la tejedora|el rebozo guardaba un nombre
Jacobo|m|el velero|las velas se apagaron todas a la vez
Lourdes|f|la alcaldesa|había comprado las elecciones
Macario|m|el titiritero|sabía quién mató a su padre
Nayeli|f|la curandera|avisó tres veces y no la oyeron
Oralia|f|la boticaria|confundió dos frascos
Poncio|m|el notario|firmó por alguien que ya no estaba`);
