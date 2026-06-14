import { useState, useEffect, useRef } from "react";
import { intervalToDuration } from "date-fns";
import WALLPAPER from "./assets/background/frieren_back.mp4";
import WALLPAPER_2 from "./assets/background/fondo.png";
import chestOpen from "./assets/sub_rooms/biblio/cofre_abierto.jpeg";
import chestClose from "./assets/sub_rooms/biblio/cofre_cerrado.png";
import bookOpenKey from "./assets/sub_rooms/biblio/libro_llave.jpeg";
import bookOpenPaper from "./assets/sub_rooms/biblio/libro_papel.jpeg";
import bibliotecaImg from "./assets/rooms/1biblio_back.png";
import sala_tesoroImg from "./assets/rooms/sala_tesoro.png";
import estanteriaPaper from "./assets/sub_rooms/biblio/estante_papel.jpeg";
import estanteriaKey from "./assets/sub_rooms/biblio/estante_llave.jpeg";
import cueva_cofre from "./assets/sub_rooms/nieve/cueva_cofre_hielo.jpeg";
import cueva_sinhielo from "./assets/sub_rooms/nieve/cueva_cofre_sinhielo.jpeg";
import cueva_abierto from "./assets/sub_rooms/nieve/cueva_cofreabierto.jpeg";
import cabaña_en_nieve from "./assets/sub_rooms/nieve/cabaña_nevada.jpeg";
import cabaña from "./assets/sub_rooms/nieve/cabaña.jpeg";
import cabaña_item from "./assets/sub_rooms/nieve/cabaña_2.png";
import nieveImg from "./assets/rooms/1nieve.png";
import mazmorraImg from "./assets/rooms/1maz_back.jpeg";
import mazmorra_oculto from "./assets/sub_rooms/mazmorra/Maz_CofreOculto.jpeg";
import mazmorra_revelado from "./assets/sub_rooms/mazmorra/Maz_CofreEstelar.jpeg";
import mazmorra_abierto from "./assets/sub_rooms/mazmorra/maz_cofreabierto.jpeg";
import cofre_cerrado1 from "./assets/sub_rooms/oraculo/cofre-llave1.jpeg";
import cofre_cerrado2 from "./assets/sub_rooms/oraculo/cofre-llave2.jpeg";
import cofre_cerrado_esp1 from "./assets/sub_rooms/oraculo/cofre_cerrado_esp1.jpeg";
import cofre_cerrado_esp2 from "./assets/sub_rooms/oraculo/cofre_cerrado_esp2.jpeg";
import cofre1 from "./assets/sub_rooms/oraculo/cofre1.jpeg";
import cofre2 from "./assets/sub_rooms/oraculo/cofre2.png";
import cofre3 from "./assets/sub_rooms/oraculo/cofre3.png";
import cofre4 from "./assets/sub_rooms/oraculo/cofre4.png";
import cofre5 from "./assets/sub_rooms/oraculo/cofre5.png";
import cofre_cerrado_1 from "./assets/sub_rooms/oraculo/cofre_cerrado1.jpeg";
import cofre_cerrado_2 from "./assets/sub_rooms/oraculo/cofre_cerrado2.jpeg";
import cofre_cerrado_3 from "./assets/sub_rooms/oraculo/cofre_cerrado3.jpeg";
import cofre_cerrado_4 from "./assets/sub_rooms/oraculo/cofre_cerrado4.jpeg";
import quest_biblio1 from "./assets/quest/biblio/quest_1.png";
import quest_biblio2 from "./assets/quest/biblio/quest_2.png";
import quest_biblio3 from "./assets/quest/biblio/quest_3.png";
import quest_biblio4 from "./assets/quest/biblio/quest_4.jpeg";
import quest_biblio5 from "./assets/quest/biblio/quest_5.png";
import quest_biblio6 from "./assets/quest/biblio/quest_6.png";
import quest_maz1 from "./assets/quest/mazmorra/quest_1.png";
import quest_maz2 from "./assets/quest/mazmorra/quest_2.png";
import quest_maz3 from "./assets/quest/mazmorra/quest_3.png";
import quest_nieve1 from "./assets/quest/nieve/quest_1.png";
import quest_nieve2 from "./assets/quest/nieve/quest_2.png";
import quest_nieve3 from "./assets/quest/nieve/quest_3.png";
import quest_nieve4 from "./assets/quest/nieve/quest_4.png";
import quest_tesoro1 from "./assets/quest/oraculo/quest_1.png";
import quest_tesoro2 from "./assets/quest/oraculo/quest_2.png";
import quest_tesoro3 from "./assets/quest/oraculo/quest_3.png";
import quest_tesoro4 from "./assets/quest/oraculo/quest_4.png";
import quest_tesoro5 from "./assets/quest/oraculo/quest_5.png";
import quest_tesoro6 from "./assets/quest/oraculo/quest_6.png";
import quest_tesoro7 from "./assets/quest/oraculo/quest_7.png";
import quest_tesoro8 from "./assets/quest/oraculo/quest_8.png";
import "./App.css";
import "./assets/components/contador.css";
import Contador from "./assets/components/Contador";

import BGM_SPLASH from "./assets/music/inicio/frieren_intro.mp3";   // Música de inicio
import BGM_GAME from "./assets/music/biblio/biblio_ost.mp3";       // Música de las salas
import SFX_HOVER from "./assets/music/inicio/btn_hover.wav";     // Sonido pasar el mouse
import SFX_CLICK from "./assets/music/inicio/btn_select.wav";     // Sonido click

import SFX_SUCCESS from "./assets/music/inicio/btn_success.wav"; // Sonido de acierto
import SFX_ERROR from "./assets/music/inicio/btn_wrong.mp3";     // Sonido de error

import BGM_GAMEOVER from "./assets/music/inicio/gameover.mp3"; // Música triste/tensa de fin de juego
import WALLPAPER_GAMEOVER from "./assets/background/bg_gameover.jpeg"; // Imagen o video de fondo oscuro
// ══════════════════════════════════════════════════════
//  TEXTO DE LA CARTA
// ══════════════════════════════════════════════════════
const LETTER_TEXT = `Este viaje ha llegado a su fin, has logrado recolectar todos los fragmentos de la carta y descubrirás la verdad oculta tras esta aventura.

Se logra ver lo que está representado en la carta, uniendo cada fragmento que has encontrado el mensaje final toma forma… Para dejar paso párrafos destacando lo importante que es este momento.

Lo que es el compartir nuevamente un momento así junto a vos Rocío, lo que es vivir y pasar por momentos inolvidables o incluso cosas que quedaran en forma de un recuerdo bonito o de puro orgullo. Estos días llegamos otra vez más a algo así y que es muy significativo, como siempre, el poder estar acá presente para vos.

Pasando los días a tu lado, reflejado en todo lo que hemos visto a lo largo de estos años y pudiendo hasta apoyar nuestra mente en un anime o incluso experiencia como lo fue Frieren, lo bonito que es poder apreciar lo que es acompañarte desde que nos hemos conocido. Lo magnífico, único y todo lo que significa compartir momentos juntos es algo que puedo explicarlo solo dándote esos piropos que te gusta, mis boludeces que te hacen reír, mis miradas que te encantan, la forma en que te hablo que te hace ponerte tonti… Cada gesto que sale solo de verte, escucharte o sentirte.

Puedo lograr ver los significativos y cruciales que pueden ser estos días para vos por eso me gustaría poder darle el lugar que merece, el poder apoyarte y estar a tu lado de la forma que sea… Es lo que más deseo siempre. Sabes bien que cada palabra y gesto va desde el corazón para vos para motivarte y también darle un pequeño respiro a tu mente, como si un beso mío se plantara en tu cien y te pudiera simplemente hacerte suspirar para sacar tus miedos, nervios hasta lo ansiosa que estás por qué todo vaya cerrándose como debe.

Confió y creo muy fuerte en el esfuerzo que pusiste y pones cada día aparte del ámbito que estás transcurriendo, ese de querer ser profesora… Desde estar en una academia hasta poder clases aún más allá. Es un gustazo poder verte desarrollarte así y con una convicción muy fuerte que hace que el retroceder sea casi como una anécdota, te veo realmente muy bien para lo que se acercan estos días y eso me da paz, ganas de seguir dándote este respaldo que te mereces.

Esto es para darte todo el apoyo y ánimo posible, lo ilusionante que es estar y el verte a vos, simplemente notar como seguís este objetivo con entusiasmó.

Me das alegría como te he dicho, emoción y hasta un orgullo que no cabe ni en mi pecho… Ni en mi cabeza… Ni hasta en ese corazón mío que decís que es enorme con todo ese amor que te tengo. Acá estoy y estaré siempre para vos Rocío, como le pasa a Frieren que vive mil momentos y aun así en su mente, en esos recuerdos y vivencias de las más importantes aparece una misma figura, aquel Héroe Himmel que le está mostrando aun sin estar físicamente lo bonito que es conocer a alguien hasta lo más profundo.

Te Amo y así será mientras nuestros caminos sigan queriendo seguir compartiendo un mismo rumbo o aunque sea… Deseen cruzarse para seguir disfrutando de esto que compartimos ❤

— De parte, de tu Pastelito. Nicolás.`;

const TOTAL_FRAGMENTS = 9;

// ══════════════════════════════════════════════════════
//  DATOS
// ══════════════════════════════════════════════════════
const UNLOCK_REQUIREMENTS = {
  camara_final: ["biblioteca", "mazmorra", "jardin"],
};

const ROOMS = [
  {
    id: "biblioteca",
    name: "Biblioteca Arcana",
    wallpaper: { bibliotecaImg },
    bg: "linear-gradient(135deg, #0a0e1a 0%, #111827 50%, #0d1520 100%)",
    bgAccent: "rgba(59,130,246,0.06)",
    objects: [
      {
        id: "libro_rojo", label: "Libro Encadenado", icon: "", x: 49, y: 32, type: "interact",
        wallpaperClosed: bookOpenPaper, wallpaperOpen: bookOpenKey,
        question: { text: "¿Cuál es el nombre completo de la protagonista?", options: ["Frieren la Inmortal", "Frieren", "Frieren, Maga del Norte", "Frieren la Viajera"], correct: 1, item: { id: "key1", label: "Llave de Bronce", icon: "🗝️" } },
        explanation: {
          text: "Solo Frieren. En el universo de la serie, la gran mayoría de los personajes no tienen apellidos. Como curiosidad, su nombre es una palabra en alemán que significa 'congelar' o 'tener frío', lo que se refleja bastante en su personalidad inicial.",
          image: quest_biblio2
        }
      },
      {
        id: "frag_libro_rojo", label: "Trozo de Carta (Libro)", icon: "",
        x: 50, y: 50, type: "fragment", fragmentIndex: 1, hiddenUntil: "libro_rojo",
        question: { text: "¿Cuál es el objetivo principal de Frieren in la historia?", options: ["Volverse la maga más poderosa", "Llegar al extremo norte y hablar con Himmel", "Derrotar al Rey Demonio", "Encontrar el grimorio perdido"], correct: 1 },
        explanation: {
          text: "Duró 10 años. Aunque para un ser humano es una década entera de vivencias, para la perspectiva de una elfa como Frieren fue un parpadeo, un detalle que detona todo el trasfondo emocional de la serie tras la muerte de Himmel.",
          image: quest_biblio1
        }
      },
      {
        id: "estanteria_libros", label: "Estantería de Libros", icon: "", x: 71, y: 21, type: "interact",
        wallpaperClosed: estanteriaPaper, wallpaperOpen: estanteriaKey,
        question: { text: "¿Cuántos años duró aproximadamente la aventura de Frieren con el héroe Himmel?", options: ["5 años", "10 años", "15 años", "20 años"], correct: 1, item: { id: "key3", label: "Llave Esmeralda", icon: "🗝️" } },
        explanation: {
          text: "Su meta actual es llegar a Aureole (la tierra donde descansan las almas), ubicada en el norte, para poder hablar una última vez con Himmel. Frieren se dio cuenta muy tarde de que quería conectar con los humanos, por lo que este viaje es su camino para entenderlos mejor y redimirse de su desapego del pasado.",
          image: quest_biblio3
        }
      },
      {
        id: "frag_estanteria_libros", label: "Trozo de Carta (Estantería)", icon: "",
        x: 50, y: 50, type: "fragment", fragmentIndex: 2, hiddenUntil: "estanteria_libros",
        question: { text: "¿Qué tipo de criatura es Frieren?", options: ["Humana", "Media elfa", "Elfa pura", "Hada"], correct: 2 },
        explanation: {
          text: "Es una elfa. En este mundo, los elfos son una raza extremadamente longeva (pueden vivir miles de años) y casi extinta debido a los ataques del Rey Demonio. Su larga vida hace que perciban el paso del tiempo de una manera completamente distinta a las razas mortales.",
          image: quest_biblio4
        }
      },
      {
        id: "Farol_llameante", label: "Luz Llameante", icon: "", x: 82, y: 69,
        question: { text: "¿Cuál es el nombre del sacerdote que acompañó a Himmel, Frieren y Aisen en su aventura?", options: ["Stark", "Eisen", "Heiter", "Lugner"], correct: 2, item: { id: "llama1", label: "Luz Llameante", icon: "🎇" } },
        explanation: {
          text: "Heiter. Aunque era un sacerdote ejemplar en el combate, Himmel y el resto del grupo se burlaban cariñosamente de él llamándolo el 'sacerdote degenerado' debido a su afición por el alcohol y las resacas.",
          image: quest_biblio5
        }
      },
      {
        id: "cofre_biblio", label: "Cofre Encadenado", icon: "",
        x: 55, y: 81, subX: 51, subY: 57, type: "chest",
        requiresItem: "key1", revealsObject: "frag_biblio",
        wallpaperClosed: chestClose, wallpaperOpen: chestOpen
      },
      {
        id: "frag_biblio", label: "Trozo de Carta (Cofre)", icon: "",
        x: 51, y: 49, type: "fragment", fragmentIndex: 3, hiddenUntil: "cofre_biblio",
        question: { text: "¿Qué relación tiene Fern con Frieren?", options: ["Es su hermana", "Es su aprendiz", "Es su hija adoptiva", "Es su rival"], correct: 1 },
        explanation: {
          text: "Fern es la discípula (aprendiz de magia) y compañera de viaje de Frieren. Fue adoptada originalmente por Heiter, quien antes de morir le pidió a Frieren que la entrenara. A pesar de ser la alumna, Fern termina siendo muchas veces la 'adulta responsable' que cuida, peina y administra el dinero de una Frieren despistada.",
          image: quest_biblio6
        }
      },
    ],
    exits: ["mazmorra", "jardin"],
  },
  {
    id: "mazmorra",
    name: "Mazmorra Abandonada",
    wallpaper: { mazmorraImg },
    bg: "linear-gradient(135deg, #0f0a1a 0%, #1a0f2e 50%, #0d0a18 100%)",
    bgAccent: "rgba(139,92,246,0.06)",
    objects: [
      {
        id: "maz_interior", label: "Mazmorra Profunda", icon: "", x: 45, y: 45, type: "interact",
        wallpaperClosed: mazmorra_oculto, wallpaperOpen: mazmorra_oculto,
      },
      {
        id: "cabana_estante", label: "Estante Antiguo", icon: "", x: 71, y: 67, hiddenUntil: "maz_interior",
        question: { text: "¿Qué habilidad especial tiene el hechizo 'Zoltraak' originalmente?", options: ["Es un hechizo de curación", "Era un hechizo ofensivo demoníaco adoptado por humanos", "Es un hechizo de ilusión", "Es una barrera defensiva"], correct: 1, item: { id: "compass1", label: "Compás Dorado", icon: "🧭" } },
        explanation: {
          text: "Conocida como 'Magia de Asesinato' y fue creada por el demonio Qual. Su propiedad especial era aterradora: atravesaba absolutamente cualquier barrera o defensa mágica conocida por la humanidad en ese momento, matando al objetivo al instante. Décadas más tarde, los humanos estudiaron el hechizo, desarrollaron defensas específicas contra él y lo adaptaron como la base de la 'Magia Ofensiva Ordinaria' que se enseña a todos los magos modernos.",
          image: quest_maz1
        }
      },
      {
        id: "", label: "Cristal Mágico", icon: "", x: 59, y: 93, hiddenUntil: "maz_interior",
        question: { text: "¿Qué clase de examen debe pasar Frieren para llegar al norte?", options: ["El examen de Primera Clase de mago", "El torneo de los Siete Sabios", "La prueba del Consejo de Magia", "El ritual del solsticio"], correct: 0, item: { id: "key4", label: "Llave mágica", icon: "🔑" } },
        explanation: {
          text: "El Examen de Mago de Primera Clase. Las tierras del norte (las Mesetas del Norte) son zonas extremadamente peligrosas donde todavía quedan muchos remanentes activos del ejército del Rey Demonio. Por seguridad, la Asociación Continental de Magia tiene prohibido el paso a cualquier grupo de viajeros que no vaya acompañado de, al menos, un mago con este rango de élite.",
          image: quest_maz2
        }
      },
      {
        id: "cofre_oculto", label: "Estala de Luz", icon: "", x: 22, y: 42, type: "chest",
        wallpaperClosed: mazmorra_oculto, wallpaperOpen: mazmorra_revelado, hiddenUntil: "maz_interior",
        requiresItem: "dust1", revealsObject: "cofre_revelado",
      },
      {
        id: "cofre_revelado", label: "Cofre Estelar", icon: "", x: 22, y: 50, type: "chest", hiddenUntil: "cofre_oculto",
        requiresItem: "key4", revealsObject: "frag_maz", wallpaperClosed: mazmorra_revelado, wallpaperOpen: mazmorra_abierto,
      },
      {
        id: "frag_maz", label: "Trozo de Carta", icon: "", x: 24, y: 58, type: "fragment", fragmentIndex: 4, hiddenUntil: "cofre_revelado",
        question: { text: "¿Cómo se llama la maga que supervisó la ultima prueba del examen de Primera Clase?", options: ["Sense", "Serie", "Genau", "Denken"], correct: 1 },
        explanation: {
          text: "Serie. Es una elfa de la era mítica, fundadora de la Asociación Continental de Magia y una de las magas más poderosas de la historia. Originalmente, la tercera prueba iba a ser distinta, pero Serie decidió intervenir y supervisarla en persona mediante una entrevista directa porque demasiados candidatos habían logrado superar la rigurosa segunda fase.",
          image: quest_maz3
        }
      },
    ],
    exits: ["biblioteca", "camara_final"],
  },
  {
    id: "jardin",
    name: "Jardín Congelado",
    wallpaper: { nieveImg },
    bg: "linear-gradient(135deg, #081018 0%, #0d1f2d 50%, #081820 100%)",
    bgAccent: "rgba(20,184,166,0.06)",
    objects: [
      {
        id: "casa_nevada", label: "Casa Nevada", icon: "", x: 12, y: 55, type: "interact",
        wallpaperClosed: cabaña_en_nieve, wallpaperOpen: cabaña_en_nieve,
      },
      {
        id: "cabana_nevada", label: "Cabaña Nevada", icon: "", x: 65, y: 38, type: "subroom", hiddenUntil: "casa_nevada", requiresItem: "key3",
        wallpaperClosed: cabaña_en_nieve, wallpaperOpen: cabaña,
        interior: [
          {
            id: "estante_cabana", label: "Estante de la Cabaña", icon: "", x: 26, y: 40,
            question: {
              text: "¿Qué coleccionaba Frieren durante sus viajes antes de conocer a Fern?", options: ["Grimoires antiguos", "Hechizos inútiles pero curiosos", "Armas de héroes caídos", "Fragmentos de magia demoníaca"], correct: 1, item: { id: "key2", label: "Llave helada", icon: "🔑" }
            },
            explanation: {
              text: "Coleccionaba hechizos mágicos raros, extraños o aparentemente inútiles. A diferencia de otros magos que buscan el poder absoluto para la guerra, a Frieren le apasiona la magia por el simple placer de descubrirla.",
              image: quest_nieve1
            }
          },
          {
            id: "cabana_cristal", label: "Cristal Magico", icon: "", x: 83.5, y: 75,
            question: {
              text: "¿Quién entrenó a Stark en combate?", options: ["Himmel", "Frieren", "Eisen", "Genau"], correct: 2, item: { id: "crystal1", label: "Cristal Mágico", icon: "🔮" }
            },
            explanation: {
              text: "Fue entrenado por Eisen, el guerrero enano que formó parte del grupo original del héroe Himmel. Eisen adoptó a Stark tras ver su potencial y lo crió como su discípulo, enseñándole técnicas brutales de combate con hacha.",
              image: quest_nieve2
            }
          },
          {
            id: "cabana_mesita", label: "Mesita con Cajón", icon: "", x: 15, y: 68, type: "drawer", wallpaperClosed: cabaña, wallpaperOpen: cabaña_item,
            drawerItem: {
              id: "cabana_cajon_obj", label: "Polvo Mágico Oculto", icon: "", x: 18, y: 72,
              question: { text: "¿Qué le prometió Frieren a Heiter antes de que este muriera?", options: ["Llevar sus cenizas al norte", "Cuidar y entrenar a Fern", "Terminar su grimorio", "Visitar su tumba cada año"], correct: 1, item: { id: "dust1", label: "Esencia Magica", icon: "✨" } },
              explanation: {
                text: "Le prometió hacerse cargo de Fern, convirtiéndola en su discípula de magia y llevándola consigo en su viaje. Heiter ideó un ingenioso plan (haciendo que Frieren descifrara un grimorio supuestamente clave durante años) para que la pequeña Fern creciera, entrenara y demostrara su talento. Así logró que Frieren viera el potencial de la niña y aceptara cuidarla cuando él ya no estuviera.",
                image: quest_nieve3
              }
            }
          },
        ]
      },
      {
        id: "cueva_misteriosa", label: "Cueva Misteriosa", icon: "", x: 51, y: 70, type: "chest", wallpaperClosed: cueva_cofre, wallpaperOpen: cueva_sinhielo,
        requiresItem: "llama1", revealsObject: "cofre_cerrado",
      },
      {
        id: "cofre_cerrado", label: "Cofre cerrado", icon: "", type: "chest", wallpaperClosed: cueva_sinhielo, wallpaperOpen: cueva_abierto,
        x: 53, y: 69, hiddenUntil: "cueva_misteriosa", requiresItem: "key2", revealsObject: "frag_cueva",
      },
      {
        id: "frag_cueva", label: "Cofre Abierto", icon: "", type: "fragment", wallpaperClosed: cueva_sinhielo, wallpaperOpen: cueva_abierto,
        x: 47, y: 55, fragmentIndex: 5, hiddenUntil: "cofre_cerrado",
        question: { text: "¿Cómo se llama el guerrero que acompaña a Fern en el viaje con Frieren?", options: ["Sein", "Stark", "Kraft", "Eisen"], correct: 1 },
        explanation: {
          text: "Se llama Stark. Es el guerrero del nuevo grupo y el encargado de proteger a las dos magas en la vanguardia. A pesar de tener una fuerza física descomunal y una resistencia sobrehumana heredada de Eisen, Stark es un chico propenso al pánico, asustadizo y muy emocional, lo que crea una dinámica brillante y llena de química con Fern.",
          image: quest_nieve4
        }
      },
    ],
    exits: ["biblioteca", "camara_final"],
  },
  {
    id: "camara_final",
    name: "Cámara del Oráculo",
    wallpaper: { sala_tesoroImg },
    bg: "linear-gradient(135deg, #130a08 0%, #2d1206 50%, #1a0d08 100%)",
    bgAccent: "rgba(251,146,60,0.07)",
    objects: [
      {
        id: "cofre_tesoro", label: "Cofre especial", icon: "", x: 20, y: 85, subX: 47, subY: 57, type: "chest",
        requiresItem: "compass1", revealsObject: ["llave_zafiro", "llave_dorada1"], wallpaperClosed: cofre_cerrado_esp1, wallpaperOpen: cofre_cerrado1
      },
      {
        id: "llave_zafiro", label: "Llave Zafiro", icon: "", x: 55, y: 55, hiddenUntil: "cofre_tesoro",
        question: { text: "¿Quién es la maestra/o original de Frieren?", options: ["Himmel", "Flamme", "Serie", "Eisen"], correct: 1, item: { id: "key5", label: "Llave Zafiro", icon: "🔑" } },
        explanation: {
          text: "Su maestra fue Flamme, una figura legendaria conocida como la 'fundadora de la magia humana'. Flamme acogió a Frieren después de que el ejército del Rey Demonio destruyera su aldea elfa. Fue ella quien moldeó la perspectiva de Frieren hacia la magia y le enseñó la estrategia definitiva para combatir a los demonios.",
          image: quest_tesoro1
        }
      },
      {
        id: "llave_dorada1", label: "Llave Dorada", icon: "", x: 47, y: 47, hiddenUntil: "cofre_tesoro",
        question: { text: "¿Qué le enseñó Flamme a Frieren sobre ocultar el poder mágico?", options: ["Que era una señal de debilidad", "Que era esencial para sobrevivir entre humanos y demonios", "Que solo los elfos podían hacerlo", "Que era la base de toda magia ofensiva"], correct: 1, item: { id: "key6", label: "Llave Dorada", icon: "🔑" } },
        explanation: {
          text: "Le enseñó a suprimir y ocultar su magia de forma permanente, simulando tener solo una fracción de su poder real. Los demonios son criaturas orgullosas que juzgan la fuerza de su oponente basándose únicamente en el volumen de energía que pueden ver. Al camuflar su poder constantemente durante siglos, Frieren hace que los demonios bajen la guardia, permitiéndole tomarlos por sorpresa y derrotarlos con facilidad.",
          image: quest_tesoro2
        }
      },
      {
        id: "cofre_tesoro2", label: "Cofre especial+", icon: "", x: 20, y: 60, subX: 44.5, subY: 57, type: "chest",
        requiresItem: "crystal1", revealsObject: ["llave_rubi", "llave_dorada2"], wallpaperClosed: cofre_cerrado_esp2, wallpaperOpen: cofre_cerrado2
      },
      {
        id: "llave_rubi", label: "Llave Rubí", icon: "", x: 45, y: 55, hiddenUntil: "cofre_tesoro2",
        question: { text: "¿Cuántos años vivió Frieren antes de la historia principal, aproximadamente?", options: ["100 años", "500 años", "Más de 1000 años", "200 años"], correct: 2, item: { id: "key7", label: "Llave Rubí", icon: "🔑" } },
        explanation: {
          text: "Vivió más de 1,000 años. Pasó gran parte de ese milenio recluida en un bosque profundo, entrenando y recopilando magia en solitario tras la muerte de Flamme, hasta que el héroe Himmel la buscó y la convenció de unirse a su grupo para derrotar al Rey Demonio.",
          image: quest_tesoro3
        }
      },
      {
        id: "llave_dorada2", label: "Llave dorada especial", icon: "", x: 55, y: 58, hiddenUntil: "cofre_tesoro2",
        question: { text: "¿Qué representa temáticamente el viaje de Frieren hacia el norte?", options: ["La búsqueda del poder absoluto", "El duelo, la memoria y aprender a valorar el tiempo con los demás", "La guerra entre elfos y demonios", "La unificación de los reinos humanos"], correct: 1, item: { id: "key8", label: "Llave Dorada Especial", icon: "🔑" } },
        explanation: {
          text: "Representa el duelo, la redención y el despertar de la empatía. El viaje actual de Frieren sigue exactamente la misma ruta que hizo con el grupo del héroe hace décadas. Temáticamente, es una metáfora de cómo procesamos los recuerdos y el arrepentimiento: ahora ella presta atención a los detalles, las personas y los sentimientos que en su momento ignoró debido a su fría e inmortal percepción del tiempo.",
          image: quest_tesoro4
        }
      },
      { id: "cofre_final_a", label: "Cofre del Altar", icon: "", x: 76, y: 40, subX: 43, subY: 30, wallpaperClosed: cofre_cerrado_1, wallpaperOpen: cofre1, type: "chest", requiresItem: "key5", revealsObject: "frag_final_a" },
      {
        id: "frag_final_a", label: "Trozo de Carta", icon: "", x: 57, y: 25, subX: 42, subY: 30, type: "fragment", fragmentIndex: 5, hiddenUntil: "cofre_final_a", question: { text: "¿Qué dice Frieren que es lo más peligroso de los demonios, más allá de su poder mágico?", options: ["Su capacidad de regenerarse infinitamente", "Que logran imitar el lenguaje y emociones humanas para lograr engañar a cualquiera", "Que pueden copiar cualquier hechizo al verlo una vez", "Su inmortalidad natural"], correct: 1 },
        explanation: {
          text: "Lo más peligroso es su uso del lenguaje humano. Frieren explica que los demonios son depredadores solitarios y despiadados que no tienen empatía, emociones reales ni estructura social. El único propósito por el cual usan el habla humana es para engañar, manipular y apelar a la lástima de las personas para que bajen la guardia antes de matarlas.",
          image: quest_tesoro5
        }
      },
      { id: "cofre_final_b", label: "Cofre Dorado", icon: "", x: 68, y: 82, subX: 42, subY: 30, wallpaperClosed: cofre_cerrado_2, wallpaperOpen: cofre2, type: "chest", requiresItem: "key6", revealsObject: "frag_final_b" },
      {
        id: "frag_final_b", label: "Trozo de Carta", icon: "", x: 50, y: 25, subX: 42, subY: 30, type: "fragment", fragmentIndex: 6, hiddenUntil: "cofre_final_b", question: { text: "¿Cuál es la opinión de Serie sobre Frieren?", options: ["La admira profundamente", "La considera una maga mediocre que malgastó su potencial", "La teme por su poder", "La ve como su sucesora ideal"], correct: 1 },
        explanation: {
          text: "Serie ve a Frieren como una maga mediocre, perezosa y sin ambición. Para Serie, la magia es un arma de poder absoluto y guerra, por lo que le enfurece que Frieren, teniendo una vida eterna y un talento colosal, prefiera tratar la magia como un simple pasatiempo y dedicarse a buscar hechizos 'inútiles'.",
          image: quest_tesoro6
        }
      },
      { id: "cofre_final_c", label: "Cofre del Oráculo", icon: "", x: 51, y: 42, subX: 49, subY: 30, wallpaperClosed: cofre_cerrado_3, wallpaperOpen: cofre3, type: "chest", requiresItem: "key7", revealsObject: "frag_final_c" },
      {
        id: "frag_final_c", label: "Trozo de Carta", icon: "", x: 55, y: 26, subX: 42, subY: 30, type: "fragment", fragmentIndex: 7, hiddenUntil: "cofre_final_c", question: { text: "¿Qué ciudad es famosa por ser la sede del examen de Primera Clase de mago?", options: ["Äußerst", "Granat", "Heimat", "Lütte"], correct: 0 },
        explanation: {
          text: "La ciudad de Äußerst (ubicada en las regiones centrales del norte). Es conocida como la ciudad santa de la magia y es donde se encuentra la sede principal de la Asociación Continental de Magia fundada por Serie.",
          image: quest_tesoro7
        }
      },
      { id: "cofre_final_d", label: "Cofre del Astrónomo", icon: "", x: 35, y: 64, subX: 46, subY: 30, wallpaperClosed: cofre_cerrado_4, wallpaperOpen: cofre4, type: "chest", requiresItem: "key8", revealsObject: "frag_final_d" },
      {
        id: "frag_final_d", label: "Trozo de Carta", icon: "", x: 60, y: 25, subX: 42, subY: 30, type: "fragment", fragmentIndex: 8, hiddenUntil: "cofre_final_d", question: { text: "¿Cuál es el hechizo favorito de Frieren?", options: ["Zoltraak", "Un hechizo para hacer campo de flores", "Barrera de Magia", "Un hechizo de ilusión para confundir demonios"], correct: 1 },
        explanation: {
          text: "Es el hechizo para crear un hermoso campo de flores. Fue el primer hechizo que le enseñó Flamme y tiene un valor sentimental enorme: fue gracias a este truco 'inútil' que un joven Himmel quedó maravillado con la magia de Frieren en su primer encuentro, inspirándolo a buscarla años después para salvar al mundo.",
          image: quest_tesoro8
        }
      },
    ],
    exits: ["mazmorra", "jardin"],
  },
];

function isRoomUnlocked(roomId, solvedObjects) {
  const required = UNLOCK_REQUIREMENTS[roomId];
  if (!required) return true;
  return required.every(reqRoomId => {
    const room = ROOMS.find(r => r.id === reqRoomId);
    return room.objects.filter(o => !o.type).every(obj => solvedObjects.has(obj.id));
  });
}

const ALL_QUESTION_COUNT = ROOMS.reduce(
  (acc, r) => acc + r.objects.filter(o => !o.type).length, 0
);

// ══════════════════════════════════════════════════════
//  SPLASH SCREEN
// ══════════════════════════════════════════════════════
function SplashScreen({ onStart, fading }) {
  // 🔁 Referencia para mantener la misma instancia del audio de hover
  const hoverAudioRef = useRef(null);

  // 1. Cuando el mouse ENTRA al botón: Activa el loop
  const iniciarHover = () => {
    if (!hoverAudioRef.current) {
      hoverAudioRef.current = new Audio(SFX_HOVER);
      hoverAudioRef.current.volume = 0.3;
      hoverAudioRef.current.loop = true; // 👈 Activa el bucle continuo
    }
    hoverAudioRef.current.play().catch(() => { });
  };

  // 2. Cuando el mouse SALE del botón: Corta el sonido por completo
  const detenerHover = () => {
    if (hoverAudioRef.current) {
      hoverAudioRef.current.pause();        // 🛑 Pausa el audio
      hoverAudioRef.current.currentTime = 0; // ⏱️ Lo resetea al inicio para la próxima vez
    }
  };

  // 3. Cuando se hace click
  const reproducirClick = () => {
    detenerHover(); // Cortamos el loop del hover inmediatamente al clickear
    const audio = new Audio(SFX_CLICK);
    audio.volume = 0.5;
    audio.play().catch(() => { });
  };

  return (
    <div className={`splash${fading ? " fading" : ""}`}>
      <video className="splash__wallpaper" src={WALLPAPER}
        onError={e => { e.target.style.display = "none"; }} loop autoPlay muted />
      <div className="splash__overlay" />
      <div className="splash__particles">
        {[...Array(18)].map((_, i) => (
          <div key={i} className="splash__particle" style={{
            left: `${(i * 17 + 7) % 100}%`,
            top: `${(i * 23 + 11) % 100}%`,
            "--duration": `${2 + (i % 3)}s`,
            "--delay": `${(i * 0.4) % 4}s`,
          }} />
        ))}
      </div>
      <div className="splash__content">
        <p className="splash__eyebrow">Una aventura de conocimiento</p>
        <h1 className="splash__title">FRIEREN'S</h1>
        <h2 className="splash__subtitle">QUEST</h2>
        <p className="splash__description">
          Explorá habitaciones olvidadas, descubrí objetos ocultos<br />
          y respondé los enigmas del Oráculo.
        </p>

        {/* 🕹️ ACTUALIZAMOS LOS EVENTOS DEL BOTÓN */}
        <button
          className="splash__btn"
          onMouseEnter={iniciarHover}
          onMouseLeave={detenerHover}
          onClick={() => {
            reproducirClick();
            onStart();
          }}
        >
          Comenzar
        </button>

        <Contador />
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
//  MODAL DE PREGUNTA (CON CARD - COMPLETAMENTE SIN TIMEOUTS)
// ══════════════════════════════════════════════════════
function QuestionModal({ object, onAnswer, onClose, alreadySolved }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const letters = ["A", "B", "C", "D"];
  const q = object.question;

  // 🛠️ FIX: Mapeo correcto de explicaciones (Buscando tanto en raíz de objeto como en question)
  const explanation = object.explanation || q?.explanation;
  const isObjExplanation = typeof explanation === "object" && explanation !== null;
  const explanationText = isObjExplanation ? explanation.text : explanation;
  const explanationImage = isObjExplanation ? explanation.image : null;

  const handleSelect = (idx) => {
    if (answered || alreadySolved) return;
    setSelected(idx);
    setAnswered(true);
    // ❌ SE QUITARON TODOS LOS TIMEOUTS AUTOMÁTICOS DE AQUÍ. La vista se congela mostrando el feedback.
  };

  const getOptionClass = (idx) => {
    if (!answered) return "modal__option";
    if (idx === q.correct) return "modal__option modal__option--correct";
    if (idx === selected) return "modal__option modal__option--wrong";
    return "modal__option modal__option--dimmed";
  };

  const isCorrect = selected === q.correct;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal__header">
          <div className="modal__object-info">
            <span className="modal__object-icon">{object.icon || "❓"}</span>
            <div>
              <div className="modal__object-eyebrow">
                {object.type === "fragment" ? "Desafío de la Carta" : "Objeto descubierto"}
              </div>
              <div className="modal__object-name">{object.label}</div>
            </div>
          </div>
          {(!answered || !isCorrect) && (
            <button className="modal__close" onClick={onClose}>✕</button>
          )}
        </div>

        {alreadySolved ? (
          <div className="modal__solved">✓ Ya resolviste este enigma</div>
        ) : (
          <>
            {/* Si ya se presionó una opción, cambiamos a modo Revisión/Card sin usar timers */}
            {answered ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "15px" }}>

                {/* 1. Imagen educativa (Solo si acertó y existe en tus salas) */}
                {isCorrect && explanationImage && (
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <img
                      src={explanationImage}
                      alt="Referencia Educativa"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "190px",
                        borderRadius: "10px",
                        objectFit: "contain",
                        boxShadow: "0 4px 14px rgba(0,0,0,0.4)",
                        border: "1px solid rgba(255,255,255,0.12)"
                      }}
                    />
                  </div>
                )}

                {/* 2. Banner de Recompensa o Estado de Error */}
                <div className={`modal__feedback ${isCorrect ? "modal__feedback--correct" : "modal__feedback--wrong"}`} style={{ margin: 0, textAlign: "center" }}>
                  {isCorrect ? (
                    q.item ? `¡Correcto! Obtuviste: ${q.item.icon} ${q.item.label}` : "¡Correcto! Conseguiste un Trozo de Carta 📄"
                  ) : (
                    "Incorrecto. Podés intentarlo de nuevo más tarde."
                  )}
                </div>

                {/* 3. Texto explicativo histórico/contextual */}
                {isCorrect && explanationText && (
                  <p className="modal__question" style={{ fontSize: "1.05rem", lineHeight: "1.5", margin: 0, textAlign: "center", padding: "0 5px" }}>
                    {explanationText}
                  </p>
                )}

                {/* 4. Botón Manual Obligatorio para procesar y cerrar la pantalla */}
                <button
                  className={`modal__option ${isCorrect ? "modal__option--correct" : "modal__option--wrong"}`}
                  style={{ width: "auto", alignSelf: "center", padding: "10px 45px", fontWeight: "bold", marginTop: "5px" }}
                  onClick={() => onAnswer(isCorrect, q.item, object.id)}
                >
                  {isCorrect ? "Continuar Aventura ➡" : "Cerrar e Intentar Luego ✕"}
                </button>
              </div>
            ) : (
              /* Vista Interactiva de Opciones (Estado inicial sin responder) */
              <>
                <p className="modal__question">{q.text}</p>
                <div className="modal__options">
                  {q.options.map((opt, idx) => (
                    <button key={idx} className={getOptionClass(idx)}
                      onClick={() => handleSelect(idx)} disabled={answered}>
                      <span className="modal__option-letter">{letters[idx]}</span>
                      <span className="modal__option-text">{opt}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
//  MODAL DE AVISO
// ══════════════════════════════════════════════════════
function HintModal({ message, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal--hint" onClick={e => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__object-info">
            <span className="modal__object-icon">🔒</span>
            <div><div className="modal__object-eyebrow">Bloqueado</div></div>
          </div>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>
        <p className="modal__question" style={{ marginBottom: 0, whiteSpace: "pre-line" }}>{message}</p>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
//  MODAL DE CARTA COMPLETA
// ══════════════════════════════════════════════════════
function LetterModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal--letter" onClick={e => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__object-info">
            <span className="modal__object-icon">📜</span>
            <div><div className="modal__object-eyebrow">Carta completa — Mensaje para la aventurera</div></div>
          </div>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>
        <div className="letter__body">{LETTER_TEXT}</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
//  OBJETO INTERACTUABLE
// ══════════════════════════════════════════════════════
function SceneObject({ obj, onClick, solved, isOpen, isVisible, hasActiveItem }) {
  const [hovered, setHovered] = useState(false);

  if (obj.type === "fragment" && !isVisible) return null;

  const isChest = obj.type === "chest";
  const isFragment = obj.type === "fragment";
  const isDone = solved || isOpen;

  const haloClass = isDone ? "scene-object__halo--solved"
    : hovered ? "scene-object__halo--hover"
      : "scene-object__halo--idle";

  const iconClass = isDone ? "scene-object__icon--solved"
    : hovered ? "scene-object__icon--hover"
      : "scene-object__icon";

  const haloStyle = hovered && !isDone ? {
    background: isFragment
      ? "radial-gradient(circle, rgba(255,220,100,0.45) 0%, transparent 70%)"
      : isChest && hasActiveItem
        ? "radial-gradient(circle, rgba(100,200,255,0.45) 0%, transparent 70%)"
        : "radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)",
  } : {};

  return (
    <div
      className="scene-object"
      style={{ left: `${obj.x}%`, top: `${obj.y}%` }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="scene-object__hitbox">
        <div className={`scene-object__halo ${haloClass}`} style={haloStyle} />
        {!isDone && <div className="scene-object__pulse" />}
        {isChest && !isOpen && hasActiveItem && <div className="scene-object__item-indicator" />}
        {isFragment && <div className="scene-object__fragment-glow" />}
        <span className={`scene-object__icon ${iconClass}`}>
          {isOpen ? "✓" : isDone ? "✓" : obj.icon || ""}
        </span>
      </div>
      {hovered && (
        <div className="scene-object__tooltip">
          {isOpen ? "Abierto" : solved ? "Resuelto" : obj.label}
          {isChest && !isOpen && hasActiveItem && " — ¡Usá el ítem!"}
          {isChest && !isOpen && !hasActiveItem && " — Inspeccionar"}
          {isFragment && " — Obtener fragmento de carta"}
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════
//  SUB-ROOM: Interior de la Cabaña
// ══════════════════════════════════════════════════════
function SubRoom({ subroomObj, solvedObjects, onObjectClick, openedDrawers, onBack }) {
  const drawerObj = subroomObj.interior.find(o => o.type === "drawer");
  const drawerIsOpen = drawerObj ? openedDrawers.has(drawerObj.id) : false;

  const currentWallpaper = drawerIsOpen && drawerObj?.wallpaperOpen
    ? drawerObj.wallpaperOpen
    : subroomObj.wallpaperOpen;

  return (
    <div
      className="room"
      style={{
        backgroundImage: `url(${currentWallpaper})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="room__wallpaper-overlay" style={{ background: "rgba(0,0,0,0.35)" }} />

      <button
        className="room__exit-btn"
        style={{ position: "absolute", top: "75px", left: "15px", zIndex: 10 }}
        onClick={onBack}
      >
        ⬅ Salir de la Cabaña
      </button>

      <div style={{
        position: "absolute", top: "80px", left: "50%", transform: "translateX(-50%)",
        fontFamily: "'Cinzel', serif", fontSize: "0.7rem", letterSpacing: "0.2em",
        color: "rgba(201,168,76,0.8)", textTransform: "uppercase", zIndex: 10,
        background: "rgba(0,0,0,0.5)", padding: "4px 16px", borderRadius: 99,
        border: "1px solid rgba(201,168,76,0.2)",
      }}>
        Interior de la Cabaña
      </div>

      {subroomObj.interior.map(obj => {
        if (obj.type === "drawer") {
          const cajonObj = obj.drawerItem;
          const cajonSolved = solvedObjects.has(cajonObj.id);
          return (
            <div key={obj.id}>
              <SceneObject
                obj={{ ...obj, label: drawerIsOpen ? `${obj.label} (abierto)` : obj.label }}
                solved={drawerIsOpen} isOpen={false} isVisible={true} hasActiveItem={false}
                onClick={() => !drawerIsOpen && onObjectClick({ __type: "drawer_open", drawerId: obj.id })}
              />
              {drawerIsOpen && !cajonSolved && (
                <SceneObject
                  obj={cajonObj} solved={false} isOpen={false} isVisible={true} hasActiveItem={false}
                  onClick={() => onObjectClick(cajonObj)}
                />
              )}
              {drawerIsOpen && cajonSolved && (
                <SceneObject
                  obj={{ ...cajonObj, label: `${cajonObj.label} (tomado)` }}
                  solved={true} isOpen={false} isVisible={true} hasActiveItem={false} onClick={() => { }}
                />
              )}
            </div>
          );
        }
        return (
          <SceneObject
            key={obj.id} obj={obj} solved={solvedObjects.has(obj.id)} isOpen={false} isVisible={true} hasActiveItem={false}
            onClick={() => onObjectClick(obj)}
          />
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════
//  HUD
// ══════════════════════════════════════════════════════
function HUD({ inventory, lives, currentRoom, allCount,
  letterFragments, onOpenLetter, selectedItem, onSelectItem }) {
  const [invOpen, setInvOpen] = useState(false);
  const complete = letterFragments.length >= TOTAL_FRAGMENTS;

  return (
    <div className="hud">
      <div className="hud__location">
        <div className="hud__label">Ubicación</div>
        <div className="hud__room-name">{currentRoom.name}</div>
      </div>

      <div className="hud__center">
        <div className="hud__progress">
          <div className="hud__progress-label">Objetos</div>
          <div className="hud__dots">
            {[...Array(allCount)].map((_, i) => (
              <div key={i} className={`hud__dot${i < inventory.length ? " hud__dot--filled" : ""}`} />
            ))}
          </div>
        </div>
        <div className="hud__fragments">
          <div className="hud__progress-label">Carta</div>
          <div className="hud__fragment-row">
            <span className="hud__fragment-icon">📄</span>
            <span className={`hud__fragment-count${complete ? " hud__fragment-count--complete" : ""}`}>
              {letterFragments.length}/{TOTAL_FRAGMENTS}
            </span>
            {complete && (
              <button className="hud__read-btn" onClick={onOpenLetter}>Leer carta ✨</button>
            )}
          </div>
        </div>
      </div>

      <div className="hud__right">
        <div className="hud__lives">
          {[...Array(3)].map((_, i) => (
            <span key={i} className={`hud__heart${i < lives ? " hud__heart--alive" : ""}`}>❤</span>
          ))}
        </div>
        <button
          className={`hud__inv-btn${invOpen ? " hud__inv-btn--open" : ""}`}
          onClick={() => setInvOpen(v => !v)}
        >
          Inventario - {inventory.length}
        </button>
      </div>

      {invOpen && (
        <div className="inventory-panel">
          <div className="inventory-panel__title">Inventario</div>
          {selectedItem && (
            <div className="inventory-panel__hint">
              <strong>{selectedItem.icon} {selectedItem.label}</strong> seleccionado<br />
              <small>Entrá a un cofre 📦 para usar el objeto · Volvé a clickearlo para deseleccionar</small>
            </div>
          )}
          {inventory.length === 0
            ? <p className="inventory-panel__empty">Vacío — respondé preguntas para obtener ítems</p>
            : (
              <div className="inventory-panel__grid">
                {inventory.map(item => (
                  <div
                    key={item.id}
                    className={`inventory-panel__item${selectedItem?.id === item.id ? " inventory-panel__item--selected" : ""}`}
                    title={item.label}
                    onClick={() => onSelectItem(prev => prev?.id === item.id ? null : item)}
                  >
                    <span className="inventory-panel__item-icon">{item.icon}</span>
                  </div>
                ))}
              </div>
            )
          }
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════
//  SALA & SUBESCENARIOS
// ══════════════════════════════════════════════════════
function Room({ room, solvedObjects, onObjectClick, onExit,
  transitioning, openedChests, selectedItem,
  activeSubScene, onBackFromSubScene, letterFragments }) {

  if (activeSubScene) {
    const chestObj = room.objects.find(o => o.id === activeSubScene);
    const isChest = chestObj.type === "chest";

    let revealedObjects = [];
    if (isChest && chestObj.revealsObject) {
      const idsArray = Array.isArray(chestObj.revealsObject)
        ? chestObj.revealsObject
        : [chestObj.revealsObject];
      revealedObjects = room.objects.filter(o => idsArray.includes(o.id));
    }

    let fragmentObj = revealedObjects.find(o => o.type === "fragment")
      || room.objects.find(o => o.type === "fragment" && o.hiddenUntil === activeSubScene);

    const isCollected = fragmentObj ? letterFragments.includes(fragmentObj.id) : false;

    const isOpen = isChest
      ? openedChests.has(activeSubScene)
      : (
        (fragmentObj && letterFragments.includes(fragmentObj.id)) ||
        (fragmentObj?.hiddenUntil && openedChests.has(fragmentObj.hiddenUntil))
      );
    const hasActiveItem = isChest ? !!(selectedItem && selectedItem.id === chestObj.requiresItem) : false;
    const isItemSolved = solvedObjects.has(activeSubScene);

    let subsceneWallpaper = isOpen ? chestObj.wallpaperOpen : chestObj.wallpaperClosed;
    if (chestObj.id === "maz_interior") {
      if (openedChests.has("cofre_revelado")) {
        subsceneWallpaper = mazmorra_abierto;
      } else if (openedChests.has("cofre_oculto")) {
        subsceneWallpaper = mazmorra_revelado;
      }
    }

    return (
      <div
        className={`room ${transitioning ? "room--transitioning" : ""}`}
        style={{
          backgroundImage: subsceneWallpaper ? `url(${subsceneWallpaper})` : room.bg,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        {!subsceneWallpaper && <div className="room__wallpaper-overlay" style={{ backgroundColor: "rgba(0,0,0,0.7)" }} />}

        <button
          className="room__exit-btn"
          style={{ position: "absolute", top: "75px", left: "15px", zIndex: 10 }}
          onClick={onBackFromSubScene}
        >
          ⬅ Volver a la Habitación
        </button>

        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {isChest ? (
            !isOpen ? (
              <SceneObject
                obj={{
                  ...chestObj,
                  x: chestObj.subX !== undefined ? chestObj.subX : 51,
                  y: chestObj.subY !== undefined ? chestObj.subY : 55,
                  label: `${chestObj.label} (Cerrado)`
                }}
                solved={false} isOpen={false} isVisible={true} hasActiveItem={hasActiveItem}
                onClick={() => onObjectClick(chestObj)}
              />
            ) : (
              revealedObjects.map(revObj => {
                const isFrag = revObj.type === "fragment";
                const isFragCollected = isFrag && letterFragments.includes(revObj.id);

                if (isFrag && isFragCollected) return null;

                return (
                  <SceneObject
                    key={revObj.id}
                    obj={isFrag ? { ...revObj, label: "Tomar Trozo de Carta" } : revObj}
                    solved={solvedObjects.has(revObj.id) || openedChests.has(revObj.id)}
                    isOpen={openedChests.has(revObj.id)}
                    isVisible={true}
                    hasActiveItem={revObj.type === "chest" ? !!(selectedItem && selectedItem.id === revObj.requiresItem) : false}
                    onClick={() => onObjectClick(revObj)}
                  />
                );
              })
            )
          ) : (
            (() => {
              const hiddenObjs = room.objects.filter(o => {
                if (o.type === "fragment") return false;

                let currentParent = o.hiddenUntil;
                let isChildOfSubScene = false;
                let isAvailable = true;

                while (currentParent) {
                  if (currentParent === activeSubScene) {
                    isChildOfSubScene = true;
                    break;
                  }
                  if (!openedChests.has(currentParent)) {
                    isAvailable = false;
                  }
                  const parentObj = room.objects.find(p => p.id === currentParent);
                  currentParent = parentObj?.hiddenUntil;
                }

                if (!isChildOfSubScene || !isAvailable) return false;

                if (o.type === "chest" && openedChests.has(o.id) && o.revealsObject) {
                  return false;
                }

                return true;
              });

              const activeFragment = room.objects.find(o =>
                o.type === "fragment" &&
                !letterFragments.includes(o.id) &&
                (o.hiddenUntil === activeSubScene || openedChests.has(o.hiddenUntil))
              );

              return (
                <>
                  {activeFragment && (
                    <SceneObject
                      obj={{ ...activeFragment, label: "Tomar Trozo de Carta" }}
                      solved={false} isOpen={false} isVisible={true} hasActiveItem={false}
                      onClick={() => onObjectClick(activeFragment)}
                    />
                  )}

                  {hiddenObjs.map(hObj => (
                    <SceneObject
                      key={hObj.id} obj={hObj} solved={solvedObjects.has(hObj.id)} isOpen={openedChests.has(hObj.id)} isVisible={true}
                      hasActiveItem={hObj.type === "chest" ? !!(selectedItem && selectedItem.id === hObj.requiresItem) : false}
                      onClick={() => onObjectClick(hObj)}
                    />
                  ))}

                  {!activeFragment && hiddenObjs.length === 0 && !isItemSolved && (
                    <SceneObject
                      obj={{ ...chestObj, x: 50, y: 50, label: `Examinar ${chestObj.label}` }}
                      solved={false} isOpen={false} isVisible={true} hasActiveItem={false}
                      onClick={() => onObjectClick(chestObj)}
                    />
                  )}
                </>
              );
            })()
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`room${transitioning ? " room--transitioning" : ""}`}
      style={{
        backgroundImage: room.wallpaper ? `url(${Object.values(room.wallpaper)[0]})` : room.bg,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {room.wallpaper && <div className="room__wallpaper-overlay" />}
      <div className="room__ambient"
        style={{ background: `radial-gradient(ellipse at 50% 40%, ${room.bgAccent} 0%, transparent 65%)` }} />
      <div className="room__floor-shadow" />

      {room.objects.map(obj => {
        if (obj.type === "fragment") return null;
        if (obj.type === "subroom") return null;
        if (obj.hiddenUntil) return null;

        const isOpen = obj.type === "chest" && openedChests.has(obj.id);
        const hasActiveItem = obj.type === "chest" && !!(selectedItem && selectedItem.id === obj.requiresItem);

        return (
          <SceneObject
            key={obj.id} obj={obj} solved={solvedObjects.has(obj.id)} isOpen={isOpen} isVisible={true} hasActiveItem={hasActiveItem}
            onClick={() => onObjectClick(obj)}
          />
        );
      })}

      <div className="room__exits">
        {room.exits.map(exitId => {
          const target = ROOMS.find(r => r.id === exitId);
          const unlocked = isRoomUnlocked(exitId, solvedObjects);
          return (
            <button
              key={exitId}
              className={`room__exit-btn${!unlocked ? " room__exit-btn--locked" : ""}`}
              onClick={() => unlocked && onExit(exitId)}
              title={!unlocked ? "Completá todas las salas para acceder" : ""}
            >
              {unlocked ? `→ ${target?.name}` : `🔒 ${target?.name}`}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function GameOverScreen({ onRestart, fading }) {
  const hoverAudioRef = useRef(null);

  const iniciarHover = () => {
    if (!hoverAudioRef.current) {
      hoverAudioRef.current = new Audio(SFX_HOVER);
      hoverAudioRef.current.volume = 0.3;
      hoverAudioRef.current.loop = true;
    }
    hoverAudioRef.current.play().catch(() => { });
  };

  const detenerHover = () => {
    if (hoverAudioRef.current) {
      hoverAudioRef.current.pause();
      hoverAudioRef.current.currentTime = 0;
    }
  };

  const reproducirClick = () => {
    detenerHover();
    const audio = new Audio(SFX_CLICK);
    audio.volume = 0.4;
    audio.play().catch(() => { });
  };

  return (
    <div className={`gameover${fading ? " fading" : ""}`}>
      {/* Podés cambiar <img> por <video> si tu fondo de game over es animado */}
      <img className="gameover__wallpaper" src={WALLPAPER_GAMEOVER} alt="Game Over" />
      <div className="gameover__overlay" />

      <div className="gameover__content">
        <h1 className="gameover__title">FIN DEL CAMINO</h1>
        <p className="gameover__description">
          La aventura a terminado dado tus respuestas y tus energías se han agotado.<br />
          ¿Te atrevés a desafiar al destino una vez más?
        </p>

        <button
          className="gameover__btn"
          onMouseEnter={iniciarHover}
          onMouseLeave={detenerHover}
          onClick={() => {
            reproducirClick();
            onRestart();
          }}
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
//  APP PRINCIPAL
// ══════════════════════════════════════════════════════
export default function App() {
  const [phase, setPhase] = useState("splash");
  const [currentRoomId, setCurrentRoomId] = useState("biblioteca");
  const [solvedObjects, setSolvedObjects] = useState(new Set());
  const [inventory, setInventory] = useState([]);
  const [lives, setLives] = useState(3);
  const [activeObject, setActiveObject] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [openedChests, setOpenedChests] = useState(new Set());
  const [letterFragments, setLetterFragments] = useState([]);
  const [hintMessage, setHintMessage] = useState(null);
  const [showLetter, setShowLetter] = useState(false);
  const [activeSubScene, setActiveSubScene] = useState(null);
  const [activeSubRoom, setActiveSubRoom] = useState(null);
  const [openedDrawers, setOpenedDrawers] = useState(new Set());
  const [gameoverFading, setGameoverFading] = useState(false);

  const bgmRef = useRef(null);
  const currentRoom = ROOMS.find(r => r.id === currentRoomId);
  const activeSubRoomObj = activeSubRoom
    ? currentRoom?.objects.find(o => o.id === activeSubRoom)
    : null;

  const fadeOutBGM = (duration, callback) => {
    if (!bgmRef.current) {
      setTimeout(callback, duration);
      return;
    }

    const startVolume = bgmRef.current.volume; // Guardamos el volumen actual (ej: 0.1)
    const steps = 20; // Cuántos pasos intermedios hará para bajar
    const stepTime = duration / steps;
    const volumeStep = startVolume / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      if (bgmRef.current) {
        // Reducimos el volumen asegurando que no baje de 0
        bgmRef.current.volume = Math.max(0, bgmRef.current.volume - volumeStep);
      }

      if (currentStep >= steps) {
        clearInterval(interval);
        if (bgmRef.current) {
          bgmRef.current.pause();
          bgmRef.current.volume = startVolume; // ⏱️ Restauramos el volumen original para el próximo track
        }
        callback(); // 🚀 Ejecutamos el cambio de pantalla aquí
      }
    }, stepTime);
  };

  const handleStart = () => {
    setTransitioning(true); // Inicia animación CSS de desaparición del Splash

    // Espera 1500ms desvaneciendo la música antes de mandar a las salas
    fadeOutBGM(1500, () => {
      setPhase("game");
      setTransitioning(false);
    });
  };

  // 💀 ACTUALIZADO: Volver a Intentar (GameOver -> Splash) con delay de audio y video
  const handleRestart = () => {
    setGameoverFading(true); // Inicia animación CSS de desaparición del Game Over

    // Espera 1500ms desvaneciendo la música triste antes de mandar al Splash
    fadeOutBGM(1500, () => {
      setLives(3);
      setSolvedObjects(new Set());
      setInventory([]);
      setLetterFragments([]);
      setActiveObject(null);
      setActiveSubScene(null);
      setGameoverFading(false); // Reseteamos el estado de fading
      setPhase("splash"); // Cambia de fase, el useEffect cargará automáticamente BGM_SPLASH
    });
  };

  useEffect(() => {
    // Inicialización en el primer render
    if (!bgmRef.current) {
      bgmRef.current = new Audio(BGM_SPLASH);
      bgmRef.current.loop = true;
      bgmRef.current.volume = 0.1;
    }

    const intentarReproducir = () => {
      bgmRef.current.play().catch(() => { });
    };

    // 🏠 FASE: SPLASH (Pantalla de Inicio)
    if (phase === "splash") {
      bgmRef.current.pause();
      bgmRef.current.src = BGM_SPLASH;
      bgmRef.current.load();

      intentarReproducir();
      // Escucha por si el navegador bloquea el autoplay al reiniciar
      window.addEventListener("click", intentarReproducir, { once: true });
    }

    // 🎮 FASE: GAME (Salas de juego)
    if (phase === "game") {
      bgmRef.current.pause();
      bgmRef.current.src = BGM_GAME;
      bgmRef.current.load();
      bgmRef.current.play().catch(e => console.log("Error audio juego:", e));
    }

    // 💀 FASE: GAMEOVER (Pantalla de Derrota)
    if (phase === "gameover") {
      bgmRef.current.pause();
      bgmRef.current.src = BGM_GAMEOVER;
      bgmRef.current.load();
      bgmRef.current.play().catch(e => console.log("Error audio gameover:", e));
    }

    return () => {
      window.removeEventListener("click", intentarReproducir);
    };
  }, [phase]); // Se ejecuta estrictamente cuando cambia la fase del juego

  useEffect(() => {
    if (lives === 0 && phase === "game") {
      setPhase("gameover");
    }
  }, [lives, phase]);

  const handleSubRoomObjectClick = (obj) => {
    if (obj.__type === "drawer_open") {
      setOpenedDrawers(prev => new Set([...prev, obj.drawerId]));
      return;
    }
    setActiveObject(obj);
  };

  const handleObjectClick = (obj) => {
    if (obj.type === "chest" && activeSubScene && activeSubScene !== obj.id) {
      const currentSubSceneObj = currentRoom?.objects.find(o => o.id === activeSubScene);
      if (currentSubSceneObj?.type === "interact") {
        if (openedChests.has(obj.id)) return;

        if (!selectedItem) {
          setHintMessage("Necesitás un ítem para abrir esto.\nAbrí el inventario 🎒 y seleccioná un ítem primero.");
          return;
        }
        if (selectedItem.id !== obj.requiresItem) {
          const allItems = ROOMS.flatMap(r => r.objects).flatMap(o => o.question?.item ? [o.question.item] : []);
          const needed = allItems.find(i => i.id === obj.requiresItem);
          setHintMessage(`El ${selectedItem.label} no encaja aquí.${needed ? `\nEste cofre necesita: ${needed.icon} ${needed.label}.` : ""}`);
          return;
        }
        setOpenedChests(prev => new Set([...prev, obj.id]));
        setInventory(prev => prev.filter(i => i.id !== selectedItem.id));
        setSelectedItem(null);
        return;
      }
    }

    if (obj.type === "subroom") {
      if (openedChests.has(obj.id)) {
        setActiveSubRoom(obj.id);
        return;
      }
      if (!obj.requiresItem) {
        setOpenedChests(prev => new Set([...prev, obj.id]));
        setActiveSubRoom(obj.id);
        return;
      }
      if (!selectedItem) {
        setHintMessage("Necesitás una llave para entrar.\nAbrí el inventario 🎒 y seleccioná una llave.");
        return;
      }
      if (selectedItem.id !== obj.requiresItem) {
        setHintMessage(`El ${selectedItem.label} no abre esta puerta.\nBuscá la llave correcta.`);
        return;
      }
      setOpenedChests(prev => new Set([...prev, obj.id]));
      setInventory(prev => prev.filter(i => i.id !== selectedItem.id));
      setSelectedItem(null);
      setActiveSubRoom(obj.id);
      return;
    }

    if ((obj.type === "chest" || obj.type === "interact") && activeSubScene !== obj.id) {
      setActiveSubScene(obj.id);
      return;
    }

    if (obj.type === "chest" && activeSubScene === obj.id) {
      if (openedChests.has(obj.id)) return;

      if (!selectedItem) {
        setHintMessage("Necesitás un ítem para abrir esto.\nAbrí el inventario 🎒 y seleccioná un ítem primero.");
        return;
      }
      if (selectedItem.id !== obj.requiresItem) {
        const allItems = ROOMS.flatMap(r => r.objects).flatMap(o => o.question?.item ? [o.question.item] : []);
        const needed = allItems.find(i => i.id === obj.requiresItem);
        setHintMessage(`El ${selectedItem.label} no encaja aquí.${needed ? `\nEste cofre necesita: ${needed.icon} ${needed.label}.` : ""}`);
        return;
      }
      setOpenedChests(prev => new Set([...prev, obj.id]));
      setInventory(prev => prev.filter(i => i.id !== selectedItem.id));
      setSelectedItem(null);
      if (obj.revealsObject) {
        const revealedObj = currentRoom.objects.find(o => o.id === obj.revealsObject);
        if (revealedObj?.type === "chest") {
          setTimeout(() => setActiveSubScene(obj.revealsObject), 400);
        }
      }
      return;
    }

    if (obj.type === "interact" && activeSubScene === obj.id) {
      if (solvedObjects.has(obj.id)) return;
      setActiveObject(obj);
      return;
    }

    if (obj.type === "fragment") {
      if (letterFragments.includes(obj.id)) return;
      setActiveObject(obj);
      return;
    }

    setActiveObject(obj);
  };

  // ── Respuesta a preguntas ──────────────────────────
  const handleAnswer = (correct, item, objId) => {
    if (correct) {
      // 🔔 SONIDO DE ÉXITO: Suena apenas se valida que la respuesta es correcta
      const audioSuccess = new Audio(SFX_SUCCESS);
      audioSuccess.volume = 0.4; // Volumen medio
      audioSuccess.play().catch(() => { });

      if (activeObject?.type === "fragment") {
        if (!letterFragments.includes(objId)) {
          setLetterFragments(prev => [...prev, objId]);
        }
        const currentSubSceneObj = currentRoom?.objects.find(o => o.id === activeSubScene);
        if (currentSubSceneObj?.type !== "interact" && currentSubSceneObj?.type !== "chest") {
          setActiveSubScene(null);
        }
      } else {
        setSolvedObjects(prev => new Set([...prev, objId]));
        if (item) setInventory(prev => [...prev, item]);
      }
    } else {
      // 💥 SONIDO DE ERROR: Suena en simultáneo cuando el jugador pierde una vida
      const audioError = new Audio(SFX_ERROR);
      audioError.volume = 0.4;
      audioError.play().catch(() => { });

      setLives(l => Math.max(0, l - 1));
    }

    setActiveObject(null);
  };

  const handleExit = (roomId) => {
    setTransitioning(true);
    setTimeout(() => {
      setCurrentRoomId(roomId);
      setActiveSubScene(null);
      setActiveSubRoom(null);
      setTransitioning(false);
    }, 500);
  };

  return (
    <>
      {(phase === "splash" || phase === "fading") && (
        <SplashScreen onStart={handleStart} fading={phase === "fading"} />
      )}

      {phase === "gameover" && (
        <GameOverScreen onRestart={handleRestart} fading={gameoverFading} />
      )}

      {phase === "game" && (
        <>
          <HUD
            inventory={inventory} lives={lives} currentRoom={currentRoom} allCount={ALL_QUESTION_COUNT}
            letterFragments={letterFragments} onOpenLetter={() => setShowLetter(true)} selectedItem={selectedItem} onSelectItem={setSelectedItem}
          />

          {activeSubRoom && activeSubRoomObj ? (
            <SubRoom
              subroomObj={activeSubRoomObj} solvedObjects={solvedObjects} onObjectClick={handleSubRoomObjectClick} openedDrawers={openedDrawers}
              onBack={() => {
                setActiveSubRoom(null);
                setActiveSubScene("casa_nevada");
              }}
            />
          ) : (
            <Room
              room={currentRoom} solvedObjects={solvedObjects} onObjectClick={handleObjectClick} onExit={handleExit}
              transitioning={transitioning} openedChests={openedChests} selectedItem={selectedItem} activeSubScene={activeSubScene}
              onBackFromSubScene={() => setActiveSubScene(null)} letterFragments={letterFragments}
            />
          )}

          {activeObject && (
            <QuestionModal
              object={activeObject} onAnswer={handleAnswer} onClose={() => setActiveObject(null)}
              alreadySolved={solvedObjects.has(activeObject.id) || letterFragments.includes(activeObject.id)}
            />
          )}

          {hintMessage && (
            <HintModal message={hintMessage} onClose={() => setHintMessage(null)} />
          )}

          {showLetter && (
            <LetterModal onClose={() => setShowLetter(false)} />
          )}
        </>
      )}
    </>
  );
}