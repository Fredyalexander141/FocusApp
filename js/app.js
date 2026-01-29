/************************
 * 1. SELECCIÓN DE ELEMENTOS
 ***************************/
const botonComenzar = document.querySelector(".btn");
const heroTituloh2 = document.querySelector(".hero h2");
const body = document.querySelector("body");
const timerDisplay = document.getElementById("timer");

const DURACION_POMODORO = 25 * 60;
const DURACION_BREAK = 5 * 60;

/************************
 * 2. ESTADO
 ***************************/
let enfoqueActivo = false;

let tiempoRestante = DURACION_POMODORO;
let intervaloTimer = null;
let timerActivo = false;
let timerPausado = false;
let esBreak = false;

const textoOriginalHero = heroTituloh2.textContent;
const fondoOriginalBody = getComputedStyle(body).backgroundColor;

/************************
 * 3. UI
 ***************************/
function activarEnfoque() {
    botonComenzar.textContent = "¡Enfoque Activado! 🔥";
    botonComenzar.style.backgroundColor = "#16a34a";
    heroTituloh2.textContent = "Modo enfoque activado 💪";
    body.style.backgroundColor = "#ecfeff";

    enfoqueActivo = true;
    localStorage.setItem("enfoque", "true");
}

function desactivarEnfoque() {
    botonComenzar.textContent = "Empieza ahora 🚀";
    botonComenzar.style.backgroundColor = "#2563eb";
    heroTituloh2.textContent = textoOriginalHero;
    body.style.backgroundColor = fondoOriginalBody;

    enfoqueActivo = false;
    localStorage.setItem("enfoque", "false");
}

/************************
 * 4. TIMER
 ***************************/
function formatearTiempo(segundos) {
    const minutos = Math.floor(segundos / 60);
    const seg = segundos % 60;
    return `${minutos}:${seg < 10 ? "0" + seg : seg}`;
}

function actualizarTimerUI() {
    timerDisplay.textContent = formatearTiempo(tiempoRestante);
}

function iniciarTimer() {
    if (timerActivo) return;

    timerActivo = true;

    intervaloTimer = setInterval(() => {
        tiempoRestante--;
        actualizarTimerUI();

        if (tiempoRestante <= 0) {
            clearInterval(intervaloTimer);

            if (!esBreak) {
                alert("🍅 Pomodoro terminado. ¡Hora de break!");
                esBreak = true;
                tiempoRestante = DURACION_BREAK;
            } else {
                alert("☕ Break terminado. ¡Volvemos al enfoque!");
                esBreak = false;
                tiempoRestante = DURACION_POMODORO;
            }

            actualizarTimerUI();
            iniciarTimer();
        }
    }, 1000);
}

function detenerTimer() {
    clearInterval(intervaloTimer);
    intervaloTimer = null;
    timerActivo = false;
}

function pausarTimer() {
    if (!timerActivo) return;
    clearInterval(intervaloTimer);
    intervaloTimer = null;
    timerActivo = false;
    timerPausado = true;
}

function resetTimer() {
    clearInterval(intervaloTimer);
    intervaloTimer = null;
    timerActivo = false;
    timerPausado = false;
    esBreak = false;
    tiempoRestante = DURACION_POMODORO;
    actualizarTimerUI();
}

/************************
 * 5. CONTROL PRINCIPAL
 ***************************/
function toggleEnfoque() {
    if (enfoqueActivo) {
        desactivarEnfoque();
        detenerTimer();
    } else {
        activarEnfoque();
        iniciarTimer();
    }
}

/************************
 * 6. EVENTOS
 ***************************/
botonComenzar.addEventListener("click", toggleEnfoque);
document.getElementById("startBtn").addEventListener("click", iniciarTimer);
document.getElementById("pauseBtn").addEventListener("click", pausarTimer);
document.getElementById("resetBtn").addEventListener("click", resetTimer);

/************************
 * 7. INICIALIZACIÓN
 ***************************/
function init() {
    actualizarTimerUI();

    const enfoqueGuardado = localStorage.getItem("enfoque");
    if (enfoqueGuardado === "true") {
        activarEnfoque();
        iniciarTimer();
    }
}

init();
