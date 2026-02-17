// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {

    // ----- 1. Año dinámico en el footer -----
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ----- 2. Interactividad: botón "Ver horario completo" -----
    const btnHorario = document.getElementById('btnHorario');
    const infoHorario = document.getElementById('infoHorario');

    btnHorario.addEventListener('click', function() {
        // Si ya mostramos el horario, lo ocultamos; si no, lo mostramos
        if (infoHorario.innerHTML === '') {
            const parrafo = document.createElement('p');
            parrafo.classList.add('alert', 'alert-info');
            parrafo.innerHTML = '<strong>Horario extendido:</strong> Viernes a Domingo de 5:00pm a 12:30pm. <br> ¡Te esperamos!';
            infoHorario.appendChild(parrafo);
            btnHorario.textContent = 'Ocultar horario';
        } else {
            infoHorario.innerHTML = '';
            btnHorario.textContent = 'Ver horario completo';
        }
    });

    // ----- 3. Promoción aleatoria del día -----
    const promocionDiv = document.getElementById('promocion');
    const promociones = [
        '🎊 2x1 en tacos de asada todos los viernes',
        '🌮 Compra 10 tacos y llévate 2 de regalo',
        '🥤 Refresco gratis en tu compra mayor a $150',
        '🔥 Vampiro + Quesadilla por solo $80'
    ];
    const indice = Math.floor(Math.random() * promociones.length);
    promocionDiv.textContent = '🎉 ' + promociones[indice];

});