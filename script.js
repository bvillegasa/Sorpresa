// Fecha de inicio: 3 de octubre a las 7:00 PM (19:00)
// Objetivo: 3 de diciembre a las 7:00 PM (exactamente 2 meses después)
const fechaInicio = new Date(2025, 9, 3, 19, 0, 0); // Octubre es el mes 9 (0-indexed)

// Elementos del cronómetro
const elementosMeses = document.getElementById('meses');
const elementosDias = document.getElementById('dias');
const elementosHoras = document.getElementById('horas');
const elementosMinutos = document.getElementById('minutos');
const elementosSegundos = document.getElementById('segundos');

// Función para actualizar el cronómetro
function actualizarCronometro() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;
    
    // Convertir a días, horas, minutos, segundos
    const totalDías = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const meses = Math.floor(totalDías / 30.44); // Promedio de días por mes
    const diasRestantes = totalDías - Math.floor(meses * 30.44) - 1; // Restar 1 para ajustar
    
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    // Actualizar los elementos
    elementosMeses.textContent = Math.max(0, meses).toString().padStart(2, '0');
    elementosDias.textContent = Math.max(0, diasRestantes).toString().padStart(2, '0');
    elementosHoras.textContent = Math.max(0, horas).toString().padStart(2, '0');
    elementosMinutos.textContent = Math.max(0, minutos).toString().padStart(2, '0');
    elementosSegundos.textContent = Math.max(0, segundos).toString().padStart(2, '0');
}

// Actualizar cronómetro cada minuto
actualizarCronometro();
setInterval(actualizarCronometro, 1000);

// ========== EFECTOS CAYENDO (ROSAS, CORAZONES, ARAÑAS) ==========
const efectosContainer = document.getElementById('efectos-container');
const efectosContainer2 = document.getElementById('efectos-container-2');
const efectos = ['🌹', '❤️', '🕷️'];

function crearEfectoEn(container) {
    if (!container) return;
    const efecto = document.createElement('div');
    efecto.className = 'efecto';
    efecto.textContent = efectos[Math.floor(Math.random() * efectos.length)];

    const posicionX = Math.random() * 100;
    efecto.style.left = posicionX + '%';
    efecto.style.animationDuration = (3 + Math.random() * 4) + 's';
    efecto.style.opacity = '1';

    container.appendChild(efecto);

    // Eliminar el efecto después de que termine la animación
    setTimeout(() => {
        efecto.remove();
    }, 7000);
}

// Crear efectos en ambas ventanas cada 300ms (mismo ritmo)
setInterval(() => crearEfectoEn(efectosContainer), 300);
setInterval(() => crearEfectoEn(efectosContainer2), 300);

// Imágenes dispersas eliminadas (no se generan)

// ========== SCROLL SUAVE ENTRE VENTANAS ==========
document.addEventListener('wheel', (e) => {
    const ventana1 = document.getElementById('ventana1');
    const ventana2 = document.getElementById('ventana2');
    const modalBloqueado = document.getElementById('modal-bloqueado');
    
    // Si el modal está visible, bloquear scroll
    if (modalBloqueado && modalBloqueado.style.display !== 'none') {
        e.preventDefault();
        return;
    }
    
    if (e.deltaY > 0) {
        ventana2.scrollIntoView({ behavior: 'smooth' });
    } else {
        ventana1.scrollIntoView({ behavior: 'smooth' });
    }
}, { passive: true });

// ========== MÚSICA AL ABRIR LA SEGUNDA VENTANA ==========
const audio = document.getElementById('musica');
const btnMusic = document.getElementById('play-music');

function updateButtonPlaying(isPlaying) {
    if (!btnMusic) return;
    if (isPlaying) {
        btnMusic.textContent = '⏸';
        btnMusic.classList.remove('paused');
    } else {
        btnMusic.textContent = '🎵';
        btnMusic.classList.add('paused');
    }
}

function playAudio() {
    if (!audio) return;
    audio.play().then(() => {
        updateButtonPlaying(true);
    }).catch(() => {
        // Autoplay fue bloqueado, mostrar el botón para que el usuario inicie
        updateButtonPlaying(false);
    });
}

function pauseAudio() {
    if (!audio) return;
    audio.pause();
    updateButtonPlaying(false);
}

if (btnMusic) {
    btnMusic.addEventListener('click', () => {
        if (!audio) return;
        if (audio.paused) {
            audio.play().then(() => updateButtonPlaying(true)).catch(() => updateButtonPlaying(false));
        } else {
            audio.pause();
            updateButtonPlaying(false);
        }
    });
}

// ========== BLOQUEO DE SEGUNDA VENTANA HASTA LAS 7 PM ==========
function verificarYBloquearVentana2() {
    const ahora = new Date();
    const ventana2 = document.getElementById('ventana2');
    const modalBloqueado = document.getElementById('modal-bloqueado');
    const btnContinuar = document.getElementById('btn-continuar');
    const tiempoRestante = document.getElementById('tiempo-restante');
    
    // Si es después de las 7 PM (19:00)
    if (ahora.getHours() >= 19) {
        // Desbloquear
        if (modalBloqueado) modalBloqueado.style.display = 'none';
        if (ventana2) ventana2.style.display = 'block';
        if (btnContinuar) btnContinuar.style.display = 'inline-block';
    } else {
        // Bloquear - mostrar modal
        if (modalBloqueado) modalBloqueado.style.display = 'flex';
        if (ventana2) ventana2.style.display = 'none';
        if (btnContinuar) btnContinuar.style.display = 'none';
        
        // Calcular tiempo restante hasta las 7 PM
        const proximasCinco = new Date();
        proximasCinco.setHours(19, 0, 0, 0);
        
        // Si ya pasó las 7 PM hoy, apuntar a mañana
        if (ahora > proximasCinco) {
            proximasCinco.setDate(proximasCinco.getDate() + 1);
        }
        
        const diferencia = proximasCinco - ahora;
        const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
        const segundos = Math.floor((diferencia / 1000) % 60);
        
        if (tiempoRestante) {
            tiempoRestante.textContent = `${horas}h ${minutos}m ${segundos}s`;
        }
    }
}

// Verificar cada segundo
verificarYBloquearVentana2();
setInterval(verificarYBloquearVentana2, 1000);

// Evento del botón Continuar
const btnContinuarGlobal = document.getElementById('btn-continuar');
if (btnContinuarGlobal) {
    btnContinuarGlobal.addEventListener('click', () => {
        const ventana2 = document.getElementById('ventana2');
        if (ventana2) ventana2.scrollIntoView({ behavior: 'smooth' });
    });
}

// Usar IntersectionObserver para reproducir/pausar cuando la primera o segunda ventana estén visibles
const ventana1El = document.getElementById('ventana1');
const ventana2El = document.getElementById('ventana2');
if (ventana1El || ventana2El) {
    const visibleSections = new Set();
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const id = entry.target.id;
            if (entry.isIntersecting) {
                visibleSections.add(id);
            } else {
                visibleSections.delete(id);
            }
        });

        // Si al menos una sección está visible, reproducir; si no, pausar
        if (visibleSections.size > 0) {
            playAudio();
        } else {
            pauseAudio();
        }
    }, { threshold: 0.5 });

    if (ventana1El) observer.observe(ventana1El);
    if (ventana2El) observer.observe(ventana2El);
}

// ========== SOPORTE PARA TECLAS DE NAVEGACIÓN ==========
document.addEventListener('keydown', (e) => {
    const ventana1 = document.getElementById('ventana1');
    const ventana2 = document.getElementById('ventana2');
    
    if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        ventana2.scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        ventana1.scrollIntoView({ behavior: 'smooth' });
    }
});

// ========== OCULTAR BARRA DE SCROLL ==========
document.documentElement.style.scrollbarWidth = 'none';
document.documentElement.style.msOverflowStyle = 'none';

if (document.documentElement.style.webkit) {
    const style = document.createElement('style');
    style.textContent = '::-webkit-scrollbar { display: none; }';
    document.head.appendChild(style);
}
