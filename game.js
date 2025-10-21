// ===============================================
// --- 1. CONFIGURACIÓN INICIAL Y DATOS BASE ---
// ===============================================

// --- Elementos del DOM (Interfaz) ---
const bodyGame = document.getElementById('body-game'); // Para el modo oscuro
const pantallaMenu = document.getElementById('pantalla-menu');
const pantallaRuleta = document.getElementById('pantalla-ruleta');
const pantallaJuego = document.getElementById('pantalla-juego');
const pantallaRanking = document.getElementById('pantalla-ranking');
const pantallaGameOver = document.getElementById('pantalla-game-over');

const inputNombreJugador = document.getElementById('nombre-jugador');
const btnNuevaPartida = document.getElementById('btn-nueva-partida');
const btnVerRanking = document.getElementById('btn-ver-ranking');
const btnToggleDarkmode = document.getElementById('btn-toggle-darkmode'); // Para el modo oscuro

const ruletaTrack = document.getElementById('ruleta-track');
const btnIniciarAventura = document.getElementById('btn-iniciar-aventura');

const tablaRanking = document.getElementById('tabla-ranking').getElementsByTagName('tbody')[0];
const btnVolverMenu1 = document.getElementById('btn-volver-menu-1');
const btnVolverMenu2 = document.getElementById('btn-volver-menu-2');

const displayNombre = document.getElementById('display-nombre');
const displayDia = document.getElementById('display-dia');
const displayRango = document.getElementById('display-rango');
const displayNivel = document.getElementById('display-nivel');
const displayXp = document.getElementById('display-xp');
const displayOro = document.getElementById('display-oro');
const displayHpText = document.getElementById('display-hp-text');
const hpBarFill = document.getElementById('hp-bar-fill');
const displayStats = document.getElementById('display-stats');
const displayHabilidades = document.getElementById('display-habilidades');
const displayInventario = document.getElementById('display-inventario');

const areaHistoria = document.getElementById('area-historia');
const vistaHistoria = document.getElementById('vista-historia');
const tituloEscena = document.getElementById('titulo-escena');
const textoEscena = document.getElementById('texto-escena');
const opcionesEscena = document.getElementById('opciones-escena');
const vistaCombate = document.getElementById('vista-combate');
const enemigoNombre = document.getElementById('enemigo-nombre');
const enemigoHpText = document.getElementById('enemigo-hp-text');
const enemigoHpBarFill = document.getElementById('enemigo-hp-bar-fill');
const combateLog = document.getElementById('combate-log');
const btnAtacar = document.getElementById('btn-atacar');
const btnHuir = document.getElementById('btn-huir');

const modalLevelUp = document.getElementById('modal-level-up');
const opcionesHabilidad = document.getElementById('opciones-habilidad');

const gameOverTitulo = document.getElementById('game-over-titulo');
const runDias = document.getElementById('run-dias');
const runNivel = document.getElementById('run-nivel');
const runKills = document.getElementById('run-kills');


// --- Datos Base del Juego ---
const probabilidadesRuleta = {
    "Pueblerino": 30, "Soldado": 20, "Caballero": 15, "Guardian Real": 10,
    "Principe": 8, "Rey": 7, "Demonio": 4, "Angel": 3, "Rey Demonio": 2, "Deidad Suprema": 1
};

const rangosInfo = {
    "Pueblerino": { rareza: "comun", color: "rareza-comun" },
    "Soldado": { rareza: "poco-comun", color: "rareza-poco-comun" },
    "Caballero": { rareza: "poco-comun", color: "rareza-poco-comun" },
    "Guardian Real": { rareza: "raro", color: "rareza-raro" },
    "Principe": { rareza: "raro", color: "rareza-raro" },
    "Rey": { rareza: "raro", color: "rareza-raro" },
    "Demonio": { rareza: "epico", color: "rareza-epico" },
    "Angel": { rareza: "epico", color: "rareza-epico" },
    "Rey Demonio": { rareza: "legendario", color: "rareza-legendario" },
    "Deidad Suprema": { rareza: "mitico", color: "rareza-mitico" }
};

// [Fuerza, Defensa, Agilidad, Magia, Suerte, Inteligencia, HP_Base]
const statsBase = {
    "Pueblerino":     [5, 5, 5, 5, 10, 8, 50],
    "Soldado":        [10, 10, 8, 5, 5, 5, 70],
    "Caballero":      [15, 15, 10, 5, 5, 7, 80],
    "Guardian Real":  [20, 20, 15, 10, 5, 10, 100],
    "Principe":       [15, 15, 15, 15, 15, 15, 75],
    "Rey":            [20, 20, 20, 20, 10, 18, 90],
    "Demonio":        [30, 15, 20, 30, 0, 15, 85],
    "Angel":          [20, 30, 20, 30, 5, 15, 100],
    "Rey Demonio":    [50, 30, 30, 50, 0, 20, 120],
    "Deidad Suprema": [50, 50, 50, 50, 20, 20, 150]
};

// Base de datos de Habilidades
const baseHabilidades = [
    { id: "fuerza_bruta", nombre: "Fuerza Bruta", desc: "Ganas +5 de Fuerza." },
    { id: "piel_de_piedra", nombre: "Piel de Piedra", desc: "Ganas +5 de Defensa." },
    { id: "pies_ligeros", nombre: "Pies Ligeros", desc: "Ganas +5 de Agilidad." },
    { id: "mente_aguda", nombre: "Mente Aguda", desc: "Ganas +5 de Magia." },
    { id: "suerte_del_diablo", nombre: "Suerte del Diablo", desc: "Ganas +5 de Suerte." },
    { id: "erudito", nombre: "Erudito", desc: "Ganas +5 de Inteligencia." },
    { id: "vitalidad", nombre: "Vitalidad", desc: "Ganas +20 HP Máx." },
    { id: "vampirismo", nombre: "Vampirismo", desc: "Recuperas vida al atacar (Próximamente)." }
];

// Base de Datos de Enemigos
const enemigosBase = {
    "GOBLIN": {
        nombre: "Goblin",
        hp: 30,
        fuerza: 8,
        defensa: 5,
        agilidad: 10,
        xp: 25,
        oro: 10
    },
    "LOBO_FEROZ": {
        nombre: "Lobo Feroz",
        hp: 40,
        fuerza: 12,
        defensa: 6,
        agilidad: 15,
        xp: 35,
        oro: 5
    }
};

// Base de Datos de Items
const baseItems = {
    "ROPA_VIAJERO": { nombre: "Ropa de Viajero", desc: "Defensa +1", stats: { Defensa: 1 } },
    "ESPADA_CORTA": { nombre: "Espada Corta", desc: "Fuerza +3", stats: { Fuerza: 3 } },
    "ESCUDO_MADERA": { nombre: "Escudo de Madera", desc: "Defensa +3", stats: { Defensa: 3 } },
    "AMULETO_SUERTE": { nombre: "Amuleto de Suerte", desc: "Suerte +2", stats: { Suerte: 2 } }
};

// Base de datos de la Historia
const baseHistoria = {
    "INICIO": {
        titulo: "El Despertar",
        texto: "Te despiertas en una taberna oscura, sin recordar quién eres.\nEl posadero te mira con recelo.\n\n\"¿Vas a pagar tu cuenta o tendré que sacarte a patadas?\", gruñe.",
        opciones: [
            { texto: "Pagar la cuenta (Perder 10 Oro)", irA: "PAGAR_CUENTA" },
            {
                texto: "Intentar intimidarlo [Chequeo de Inteligencia]",
                check: { stat: "Inteligencia", dificultad: 12, irA_EXITO: "INTIMIDAR_EXITO", irA_FALLO: "INTIMIDAR_FALLO" }
            },
            { texto: "Salir corriendo", irA: "SALIR_CORRIENDO" }
        ]
    },
    "PAGAR_CUENTA": {
        titulo: "Un Cliente Honesto",
        texto: "Buscas en tus bolsillos y encuentras exactamente 10 monedas de oro. Las pones en la barra.\nEl posadero suaviza su mirada.\n\n\"Bien. Hay un viajero en la esquina que busca un guardaespaldas para un trabajo rápido. Parece que te vendría bien.\"",
        efecto: () => { juego.jugador.oro -= 10; },
        opciones: [ { texto: "Hablar con el viajero", irA: "HABLAR_VIAJERO" } ]
    },
    "INTIMIDAR_FALLO": {
        titulo: "Intento Fallido",
        texto: "Te levantas e intentas parecer amenazante.\nEl posadero, un hombre corpulento que dobla tu tamaño, saca un garrote enorme.\n\n\"¡Fuera de mi local, basura!\"\n\nTe golpea y te saca a la calle. ¡Recibes 5 de daño!",
        efecto: () => recibirDano(5),
        opciones: [ { texto: "Explorar las calles", irA: "CALLES_CIUDAD" } ]
    },
    "INTIMIDAR_EXITO": {
        titulo: "Persuasión Exitosa",
        texto: "Miras al posadero con calma y lo convences.\n\n\"Está bien\", suspira. \"Pero no tardes. Hay un viajero en la esquina que busca un guardaespaldas. Ve a hablar con él.\"",
        efecto: () => ganarXP(10),
        opciones: [ { texto: "Hablar con el viajero", irA: "HABLAR_VIAJERO" } ]
    },
    "SALIR_CORRIENDO": {
        titulo: "La Huida",
        texto: "Decides que no vale la pena. Sales corriendo por la puerta antes de que el posadero pueda reaccionar.\n¡Ganas 10 XP por tu astucia!",
        efecto: () => ganarXP(10),
        opciones: [ { texto: "Explorar las calles", irA: "CALLES_CIUDAD" } ]
    },
    "HABLAR_VIAJERO": {
        titulo: "El Encargo",
        texto: "El viajero te ofrece 50 de oro por escoltarlo al bosque cercano. Dice que hay rumores de goblins.",
        opcionesDinamicas: (opciones) => {
            const probVictoria = calcularProbabilidadVictoria("GOBLIN");
            opciones.push({
                texto: `Aceptar (Combatir Goblins) [Victoria: ${probVictoria}%]`,
                irA: "INICIO_COMBATE_GOBLIN"
            });
            opciones.push({ texto: "Rechazar el trabajo", irA: "CALLES_CIUDAD" });
            return opciones;
        }
    },
    "INICIO_COMBATE_GOBLIN": {
        titulo: "¡Emboscada!",
        texto: "¡Un grupo de Goblins os ataca!",
        combate: "GOBLIN",
        irA_VICTORIA: "VICTORIA_COMBATE_GOBLIN",
        irA_HUIDA: "HUIDA_COMBATE_GOBLIN"
    },
    "VICTORIA_COMBATE_GOBLIN": {
        titulo: "Victoria contra los Goblins",
        texto: "Logras derrotar a los Goblins. El viajero te mira impresionado.\n¡Ganas 25 XP y 10 Oro!",
        efecto: () => {
            ganarXP(25);
            juego.jugador.kills++;
            juego.jugador.oro += 10;
        },
        opciones: [ { texto: "Continuar al bosque", irA: "BOSQUE_PROFUNDO" } ]
    },
    "HUIDA_COMBATE_GOBLIN": {
        titulo: "Huida Desesperada",
        texto: "¡Logras escapar de los Goblins por los pelos!\nEl viajero te despide sin pagarte. Al menos sigues vivo.",
        opciones: [ { texto: "Volver a las calles", irA: "CALLES_CIUDAD" } ]
    },
    "CALLES_CIUDAD": {
        titulo: "Calles de la Ciudad",
        texto: "Estás en las calles. Ves una tienda y la puerta de la ciudad. Decides descansar en un callejón hasta el anochecer.",
        efecto: () => pasarDia(),
        opciones: [
            { texto: "Ir a la tienda (Próximamente)", irA: "TIENDA" },
            { texto: "Salir de la ciudad", irA: "PUERTAS_CIUDAD" }
        ]
    },
    "BOSQUE_PROFUNDO": {
        titulo: "Bosque Profundo",
        texto: "Has completado tu primera misión. El viajero te paga y se va.\nEstás solo en el bosque. Ves un cofre brillante. Pasa el día mientras lo investigas.",
        efecto: () => pasarDia(),
        opciones: [
            { texto: "Abrir el cofre", irA: "COFRE" }
        ]
    },
    "COFRE": {
        titulo: "¡Un Tesoro!",
        texto: "¡Encuentras una 'Espada Corta' y 100 XP!",
        efecto: () => {
            ganarXP(100);
            juego.jugador.inventario.push("ESPADA_CORTA");
            calcularStatsTotales(); // Recalcular stats al obtener item
        },
        opciones: [
            { texto: "Aventurarse más", irA: "BOSQUE_PELIGROSO" }
        ]
    },
    "BOSQUE_PELIGROSO": {
        titulo: "Más Adentro...",
        texto: "Te adentras más en el bosque. Es oscuro y peligroso.\nDe repente, caes en una trampa de pinchos.\n¡Recibes 40 de daño!",
        efecto: () => recibirDano(40),
        opciones: [
            { texto: "Intentar salir", irA: "SALIR_TRAMPA" }
        ]
    },
    "SALIR_TRAMPA": {
        titulo: "Sobreviviente",
        texto: "Logras salir de la trampa, malherido. Has aprendido la lección.\nDecides volver a la ciudad. Pasan 2 días.",
        efecto: () => { pasarDia(); pasarDia(); },
        opciones: [ { texto: "Volver a las calles", irA: "CALLES_CIUDAD" } ]
    },
    "TIENDA": {
        titulo: "Tienda (En Construcción)",
        texto: "El tendero te saluda.\n\"Aún estamos montando el negocio, vuelve más tarde.\"",
        opciones: [ { texto: "Volver a las calles", irA: "CALLES_CIUDAD" } ]
    },
    "PUERTAS_CIUDAD": {
        titulo: "Puertas de la Ciudad (En Construcción)",
        texto: "Los guardias te miran con sospecha.\n\"El camino está cerrado por ahora, aventurero.\"",
        opciones: [ { texto: "Volver a las calles", irA: "CALLES_CIUDAD" } ]
    }
};


// --- Estado del Juego (Global) ---
let juego = {
    jugador: null,
    ranking: [],
    escenaActual: null,
    juegoTerminado: false,
    combateActual: null,
    modoOscuro: false
};

// ===============================================
// --- 2. LÓGICA DE NAVEGACIÓN Y PANTALLAS ---
// ===============================================

function mostrarPantalla(nombrePantalla) {
    pantallaMenu.classList.remove('activa');
    pantallaRuleta.classList.remove('activa');
    pantallaJuego.classList.remove('activa');
    pantallaRanking.classList.remove('activa');
    pantallaGameOver.classList.remove('activa');

    if (nombrePantalla === 'menu') pantallaMenu.classList.add('activa');
    else if (nombrePantalla === 'ruleta') pantallaRuleta.classList.add('activa');
    else if (nombrePantalla === 'juego') pantallaJuego.classList.add('activa');
    else if (nombrePantalla === 'ranking') { renderizarRanking(); pantallaRanking.classList.add('activa'); }
    else if (nombrePantalla === 'gameover') pantallaGameOver.classList.add('activa');
}

function mostrarVista(vista) {
    if (vista === 'historia') {
        vistaHistoria.classList.remove('hidden');
        vistaCombate.classList.add('hidden');
        areaHistoria.scrollTop = 0; // Resetea el scroll
    } else if (vista === 'combate') {
        vistaHistoria.classList.add('hidden');
        vistaCombate.classList.remove('hidden');
        areaHistoria.scrollTop = 0; // Resetea el scroll
    }
}

// Lógica del Modo Oscuro
function toggleDarkMode() {
    juego.modoOscuro = !juego.modoOscuro;
    bodyGame.classList.toggle('dark-mode', juego.modoOscuro);
    localStorage.setItem('modoOscuroRPG', juego.modoOscuro); // Guardar preferencia
}

function aplicarModoOscuroGuardado() {
    const modoGuardado = localStorage.getItem('modoOscuroRPG') === 'true';
    juego.modoOscuro = modoGuardado;
    bodyGame.classList.toggle('dark-mode', juego.modoOscuro);
}

// ===============================================
// --- 3. LÓGICA DE RANKING (localStorage) ---
// ===============================================
function cargarRanking() { /* ... sin cambios ... */ }
function guardarRanking() { /* ... sin cambios ... */ }
function añadirRunAlRanking(run) { /* ... sin cambios ... */ }
function renderizarRanking() { /* ... sin cambios ... */ }

// ===============================================
// --- 4. LÓGICA PRINCIPAL DEL JUEGO ---
// ===============================================

// --- LÓGICA DE RULETA (CON ARREGLOS) ---
function iniciarGiroRuleta() {
    const nombre = inputNombreJugador.value.trim();
    if (nombre === "") {
        alert("Por favor, escribe un nombre para tu aventurero.");
        return;
    }

    btnIniciarAventura.classList.add('hidden');
    const rangoGanador = girarRuletaLogica();

    generarPistaRuleta(rangoGanador);
    mostrarPantalla('ruleta');

    const primerItem = ruletaTrack.querySelector('.ruleta-item');
    if (!primerItem) {
        console.error("¡Error! No se pudo generar la pista de la ruleta.");
        return;
    }
    const itemWidth = primerItem.offsetWidth;

    const offset = (itemWidth * 70)
                   + (itemWidth / 2)
                   - (window.innerWidth / 2)
                   + (Math.random() * (itemWidth - 20)) - 10;

    setTimeout(() => {
        ruletaTrack.style.transition = 'transform 5s cubic-bezier(0.23, 1, 0.32, 1)';
        ruletaTrack.style.transform = `translateX(-${offset}px)`;
    }, 100);

    setTimeout(() => {
        btnIniciarAventura.classList.remove('hidden');
        btnIniciarAventura.onclick = () => {
            comenzarNuevaPartida(nombre, rangoGanador);
        };
    }, 5500);
}

function generarPistaRuleta(rangoGanador) {
    ruletaTrack.innerHTML = '';
    let pista = [];
    for (let i = 0; i < 100; i++) {
        pista.push(girarRuletaLogica());
    }
    pista[70] = rangoGanador;

    pista.forEach(rango => {
        const itemDiv = document.createElement('div');
        itemDiv.className = `ruleta-item ${rangosInfo[rango].color}`;
        itemDiv.textContent = rango;
        ruletaTrack.appendChild(itemDiv);
    });
    ruletaTrack.style.transition = 'none';
    ruletaTrack.style.transform = 'translateX(0)';
}
// --- FIN LÓGICA RULETA ---


function comenzarNuevaPartida(nombre, rango) {
    juego.juegoTerminado = false;
    const statsBasePJ = asignarEstadisticasBase(rango);
    const hpBase = statsBasePJ.HP;

    juego.jugador = {
        nombre: nombre,
        rango: rango,
        statsBase: statsBasePJ,
        statsTotales: { ...statsBasePJ },
        hp: hpBase, maxHp: hpBase, dias: 1,
        nivel: 1, xp: 0, xpSiguienteNivel: 100,
        habilidades: [],
        inventario: ["ROPA_VIAJERO"],
        oro: 10, kills: 0
    };

    calcularStatsTotales();
    mostrarVista('historia');
    mostrarEscena("INICIO");
    mostrarPantalla('juego');
}

function girarRuletaLogica() {
    const ruletaPonderada = [];
    for (const rango in probabilidadesRuleta) {
        const peso = probabilidadesRuleta[rango];
        for (let i = 0; i < peso; i++) {
            ruletaPonderada.push(rango);
        }
    }
    const indiceAleatorio = Math.floor(Math.random() * ruletaPonderada.length);
    return ruletaPonderada[indiceAleatorio];
}

function asignarEstadisticasBase(rango) {
    const base = statsBase[rango];
    const hp = base[6] + Math.floor(Math.random() * 21);
    return {
        "Fuerza": base[0] + Math.floor(Math.random() * 6),
        "Defensa": base[1] + Math.floor(Math.random() * 6),
        "Agilidad": base[2] + Math.floor(Math.random() * 6),
        "Magia": base[3] + Math.floor(Math.random() * 6),
        "Suerte": base[4] + Math.floor(Math.random() * 6),
        "Inteligencia": base[5] + Math.floor(Math.random() * 6),
        "HP": hp
    };
}

// Calcular Stats Totales con Items
function calcularStatsTotales() {
    if (!juego.jugador) return; // Salir si el jugador no existe aún
    
    // Empezar reseteando a los stats base
    juego.jugador.statsTotales = { ...juego.jugador.statsBase };
    // Resetear HP máximo al base antes de recalcular
    juego.jugador.maxHp = juego.jugador.statsBase.HP; 

    // Añadir bonos de habilidades
    juego.jugador.habilidades.forEach(habilidad => {
        switch (habilidad.id) {
            case "fuerza_bruta": juego.jugador.statsTotales.Fuerza += 5; break;
            case "piel_de_piedra": juego.jugador.statsTotales.Defensa += 5; break;
            case "pies_ligeros": juego.jugador.statsTotales.Agilidad += 5; break;
            case "mente_aguda": juego.jugador.statsTotales.Magia += 5; break;
            case "suerte_del_diablo": juego.jugador.statsTotales.Suerte += 5; break;
            case "erudito": juego.jugador.statsTotales.Inteligencia += 5; break;
            case "vitalidad": juego.jugador.maxHp += 20; break;
        }
    });

    // Añadir bonos de items
    juego.jugador.inventario.forEach(itemId => {
        const item = baseItems[itemId];
        if (item && item.stats) {
            for (const stat in item.stats) {
                if (juego.jugador.statsTotales[stat] !== undefined) {
                    juego.jugador.statsTotales[stat] += item.stats[stat];
                } else if (stat === 'MaxHP') { // Manejar HP máximo
                    juego.jugador.maxHp += item.stats[stat];
                }
            }
        }
    });

    // Ajustar HP actual si el máximo cambió
    juego.jugador.hp = Math.min(juego.jugador.hp, juego.jugador.maxHp);
    
    // Si estamos en la pantalla de juego, actualizar la interfaz
    if (pantallaJuego.classList.contains('activa')) {
        actualizarInterfazJugador();
    }
}


// --- Motor de Historia ---
function mostrarEscena(idEscena, textoAdicional = "") {
    if (juego.juegoTerminado) return;

    mostrarVista('historia');
    const escena = baseHistoria[idEscena];
    if (!escena) {
        console.error(`Error: No se encontró la escena "${idEscena}"`);
        opcionesEscena.innerHTML = '<p style="color: red;">Error: La historia no puede continuar aquí.</p>';
        return;
    }
    juego.escenaActual = idEscena;

    tituloEscena.textContent = escena.titulo;
    textoEscena.textContent = textoAdicional + escena.texto;

    if (escena.efecto) { escena.efecto(); }
    if (juego.juegoTerminado) return;

    // Calcular stats y actualizar interfaz DESPUÉS de efectos (como ganar XP)
    calcularStatsTotales(); 
    // actualizarInterfazJugador(); // Ya se llama dentro de calcularStatsTotales si es necesario

    if (escena.combate) {
        iniciarCombate(escena.combate, escena.irA_VICTORIA, escena.irA_HUIDA);
        return;
    }

    opcionesEscena.innerHTML = '';
    let opciones = [];
    if (escena.opciones) {
        opciones = [...escena.opciones];
    }
    if (escena.opcionesDinamicas) {
        opciones = escena.opcionesDinamicas(opciones);
    }

    opciones.forEach(opcion => {
        const boton = document.createElement('button');
        boton.textContent = opcion.texto;
        boton.onclick = () => seleccionarOpcion(opcion);
        opcionesEscena.appendChild(boton);
    });
}


function seleccionarOpcion(opcion) {
    if (juego.juegoTerminado) return;
    if (opcion.check) {
        realizarChequeo(opcion.check);
    } else {
        mostrarEscena(opcion.irA);
    }
}

function realizarChequeo(check) {
    const statJugador = juego.jugador.statsTotales[check.stat]; // Usa totales
    const dificultad = check.dificultad;

    const tirada = Math.floor(Math.random() * 20) + 1;
    const bonusSuerte = Math.floor(juego.jugador.statsTotales.Suerte / 3); // Usa totales
    const totalTirada = tirada + statJugador + bonusSuerte;

    let textoResultado = `--- CHEQUEO DE ${check.stat.toUpperCase()} ---\n`;
    textoResultado += `Dificultad Requerida: ${dificultad}\n`;
    textoResultado += `Tu tirada (d20): ${tirada}\n`;
    textoResultado += `Tu Stat (${check.stat}): ${statJugador}\n`;
    textoResultado += `Bonus de Suerte: ${bonusSuerte}\n`;
    textoResultado += `TOTAL: ${totalTirada}\n\n`; // Arreglado

    if (totalTirada >= dificultad) {
        textoResultado += "¡ÉXITO!\n\n";
        mostrarEscena(check.irA_EXITO, textoResultado);
    } else {
        textoResultado += "¡FALLO!\n\n";
        mostrarEscena(check.irA_FALLO, textoResultado);
    }
}

// ===============================================
// --- 5. LÓGICA DE COMBATE (Usa statsTotales) ---
// ===============================================
function iniciarCombate(enemigoId, irA_VICTORIA, irA_HUIDA) { /* ... sin cambios ... */ }
function turnoCombate(accion) { /* ... sin cambios (ya usaba statsTotales correctamente) ... */ }
function terminarCombate(victoria) { /* ... sin cambios ... */ }
function actualizarHPEnemigo() { /* ... sin cambios ... */ }
function logCombate(mensaje) { /* ... sin cambios ... */ }
function calcularProbabilidadVictoria(enemigoId) { /* ... sin cambios (ya usaba statsTotales correctamente) ... */ }

// ===============================================
// --- 6. LÓGICA DE HP, XP, NIVEL ---
// ===============================================

function recibirDano(cantidad) {
    if (juego.juegoTerminado) return;
    juego.jugador.hp -= cantidad;
    if (juego.jugador.hp <= 0) {
        juego.jugador.hp = 0;
        actualizarInterfazJugador();
        terminarJuego(false);
    } else {
        actualizarInterfazJugador();
    }
}

function pasarDia() {
    juego.jugador.dias++;
    actualizarInterfazJugador();
}

function ganarXP(cantidad) {
    if (juego.juegoTerminado) return;
    juego.jugador.xp += cantidad;
    // Evitar llamar logCombate si no estamos en combate
    if (juego.combateActual) { logCombate(`¡Ganas ${cantidad} XP!`); }
    else { console.log(`Ganas ${cantidad} XP!`); }

    while (juego.jugador.xp >= juego.jugador.xpSiguienteNivel) {
        juego.jugador.xp -= juego.jugador.xpSiguienteNivel;
        subirDeNivel();
    }
    // No llamar a actualizarInterfaz aquí, se llama en subirDeNivel o al final de la función si no se sube.
    if (!modalLevelUp.classList.contains('modal-oculto')) { // Si se subió de nivel, la UI ya se actualiza al cerrar el modal
        // No hacer nada extra
    } else {
        actualizarInterfazJugador(); // Actualizar si solo se ganó XP sin subir nivel
    }
}


function subirDeNivel() {
    juego.jugador.nivel++;
    juego.jugador.xpSiguienteNivel = Math.floor(juego.jugador.xpSiguienteNivel * 1.5);
    const curacion = Math.floor(juego.jugador.maxHp * 0.25);
    juego.jugador.hp = Math.min(juego.jugador.maxHp, juego.jugador.hp + curacion);
    
    // Recalcular stats antes de mostrar habilidades (por si alguna habilidad afecta los stats base)
    calcularStatsTotales(); 
    mostrarSeleccionHabilidad();
}

function mostrarSeleccionHabilidad() {
    modalLevelUp.classList.remove('modal-oculto');
    opcionesHabilidad.innerHTML = '';
    const habilidadesDisponibles = baseHabilidades.filter(h => !juego.jugador.habilidades.find(hJugador => hJugador.id === h.id));
    const habilidadesAleatorias = habilidadesDisponibles.sort(() => 0.5 - Math.random()).slice(0, 3);

    if (habilidadesAleatorias.length === 0) {
        opcionesHabilidad.innerHTML = "<p>¡Ya has aprendido todas las habilidades!</p>";
        const btnCerrar = document.createElement('button');
        btnCerrar.textContent = "Cerrar";
        btnCerrar.onclick = () => {
             modalLevelUp.classList.add('modal-oculto');
             calcularStatsTotales(); // Asegurarse de actualizar la UI al cerrar
        };
        opcionesHabilidad.appendChild(btnCerrar);
    }

    habilidadesAleatorias.forEach(habilidad => {
        const boton = document.createElement('button');
        boton.innerHTML = `<strong>${habilidad.nombre}</strong><br><small>${habilidad.desc}</small>`;
        boton.onclick = () => elegirHabilidad(habilidad);
        opcionesHabilidad.appendChild(boton);
    });
}

function elegirHabilidad(habilidad) {
    juego.jugador.habilidades.push(habilidad);
    modalLevelUp.classList.add('modal-oculto');
    // Recalcular stats AHORA que se eligió habilidad (importante para Vitalidad)
    calcularStatsTotales(); 
}


// --- Actualización de Interfaz (Modificada) ---
function actualizarInterfazJugador() {
    if (!juego.jugador) return; // Salir si el jugador no existe
    const pj = juego.jugador;

    displayNombre.textContent = pj.nombre;
    displayDia.textContent = pj.dias;
    displayRango.textContent = pj.rango;
    displayNivel.textContent = pj.nivel;
    displayXp.textContent = `${pj.xp} / ${pj.xpSiguienteNivel}`;
    displayOro.textContent = pj.oro;

    displayHpText.textContent = `${pj.hp} / ${pj.maxHp}`;
    const porcentajeHp = pj.maxHp > 0 ? (pj.hp / pj.maxHp) * 100 : 0; // Evitar división por cero
    hpBarFill.style.width = `${porcentajeHp}%`;

    // Mostrar stats TOTALES
    displayStats.innerHTML = '';
    for (const stat in pj.statsTotales) {
        if (stat !== 'HP') {
            displayStats.innerHTML += `<li>${stat}: ${pj.statsTotales[stat]}</li>`;
        }
    }
    displayHabilidades.innerHTML = '';
    if (pj.habilidades.length === 0) { displayHabilidades.innerHTML = '<li>Ninguna</li>'; }
    else { pj.habilidades.forEach(h => { displayHabilidades.innerHTML += `<li>${h.nombre}</li>`; }); }

    // Mostrar items con su descripción/efecto
    displayInventario.innerHTML = '';
    if (pj.inventario.length === 0) { displayInventario.innerHTML = '<li>Vacío</li>'; }
    else {
        pj.inventario.forEach(itemId => {
            const item = baseItems[itemId];
            if (item) {
                displayInventario.innerHTML += `<li>${item.nombre} (${item.desc})</li>`;
            } else {
                displayInventario.innerHTML += `<li>${itemId} (???)</li>`; // Item desconocido
            }
        });
    }
}


// --- Fin de Juego ---
function terminarJuego(victoria) { /* ... sin cambios ... */ }


// ===============================================
// --- 7. INICIALIZACIÓN Y EVENT LISTENERS ---
// ===============================================

btnNuevaPartida.addEventListener('click', iniciarGiroRuleta);
btnVerRanking.addEventListener('click', () => mostrarPantalla('ranking'));
btnVolverMenu1.addEventListener('click', () => mostrarPantalla('menu'));
btnVolverMenu2.addEventListener('click', () => mostrarPantalla('menu'));
btnToggleDarkmode.addEventListener('click', toggleDarkMode); // Listener para modo oscuro

btnAtacar.addEventListener('click', () => turnoCombate('ATACAR'));
btnHuir.addEventListener('click', () => turnoCombate('HUIR'));

// Aplicar modo oscuro al cargar
aplicarModoOscuroGuardado();

cargarRanking();
mostrarPantalla('menu');