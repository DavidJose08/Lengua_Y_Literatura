// Variable global para controlar el intervalo de anuncios
let intervaloAnuncio;
const INTERVALO_ANUNCIOS = 25000; // 25 segundos

// Función para mostrar anuncios (definida aquí para ser accesible globalmente)
function mostrarAnuncio() {
    const anuncios = [
        { 
            pregunta: "¿Qué estructuras coloniales persistieron y fueron criticadas por el Realismo en el S. XIX?", 
            respuesta: "La desigualdad social, la esclavitud y la servidumbre." 
        },
        { 
            pregunta: "¿Cuál de los representantes era conocido por su sátira y defensa del pensamiento liberal?", 
            respuesta: "Juan Montalvo." 
        },
        { 
            pregunta: "¿Qué característica definía al Romanticismo en Ecuador más allá del amor?", 
            respuesta: "La exaltación de la libertad y la identidad nacional." 
        },
        { 
            pregunta: "¿Qué novela de Juan León Mera se considera la primera novela ecuatoriana?", 
            respuesta: "La Emancipada (1872)." 
        },
        { 
            pregunta: "¿Qué rol cumplía el paisaje ecuatoriano en la narrativa romántica?", 
            respuesta: "Valoración como símbolo de identidad." 
        },
        { 
            pregunta: "¿Qué autor buscó 'formar al ciudadano republicano' con obras orientadas a la educación moral y cívica?", 
            respuesta: "Vicente Rocafuerte." 
        },
        { 
            pregunta: "¿Qué movimiento europeo, que aportó elementos de mayor introspección, influenció al final del siglo?", 
            respuesta: "El Modernismo." 
        },
        { 
            pregunta: "¿Cuál era la principal preocupación del Realismo y Costumbrismo en la narrativa?", 
            respuesta: "Crítica social, injusticias y la vida de clases populares." 
        },
        { 
            pregunta: "¿Qué autora pionera en la narrativa femenina escribió cuentos de carácter moral e histórico?", 
            respuesta: "Dolores Sucre." 
        }
    ];

    const anuncioPopup = document.getElementById('anuncioPopup');
    const anuncioPregunta = document.getElementById('anuncioPregunta');
    const anuncioRespuesta = document.getElementById('anuncioRespuesta');
    
    // Solo muestra si el libro está abierto
    if (!document.getElementById('cuerpoLibro').classList.contains('libro-abierto')) {
        return; 
    }
    
    // Oculta el popup antes de mostrar uno nuevo
    anuncioPopup.style.display = 'none';

    let indiceAnuncioActual = -1;
    let nuevoIndice;
    
    do {
        nuevoIndice = Math.floor(Math.random() * anuncios.length);
    } while (nuevoIndice === indiceAnuncioActual && anuncios.length > 1);
    
    indiceAnuncioActual = nuevoIndice;
    const anuncio = anuncios[indiceAnuncioActual];

    anuncioPregunta.textContent = anuncio.pregunta;
    anuncioRespuesta.innerHTML = anuncio.respuesta;
    anuncioPopup.style.display = 'block';

    // Oculta el anuncio después de 8 segundos (AJUSTADO)
    setTimeout(() => {
        anuncioPopup.style.display = 'none';
    }, 8000); 
}

// ----------------------------------------------------
// ❗ NUEVA FUNCIÓN: CERRAR LIBRO
// ----------------------------------------------------
window.cerrarLibro = function() {
    const cuerpoLibro = document.getElementById('cuerpoLibro');
    const tapaLibro = document.getElementById('tapaLibro');
    const anuncioPopup = document.getElementById('anuncioPopup');
    
    // 1. Oculta el contenido del libro (pages hide via CSS)
    cuerpoLibro.classList.remove('libro-abierto');
    
    // 2. Detiene los anuncios y los cierra si están visibles
    clearInterval(intervaloAnuncio);
    anuncioPopup.style.display = 'none';
    
    // 3. Muestra la tapa (debe ser 'flex' para mantener el centrado del texto)
    // Se usa un timeout para que las páginas se desvanezcan primero.
    setTimeout(() => {
        tapaLibro.style.display = 'flex'; 
        
        // Cierra todos los anuncios laterales si están abiertos
        document.querySelectorAll('.solapa-lateral.abierta').forEach(solapa => {
            solapa.classList.remove('abierta');
        });

    }, 500); // 500ms antes del final de la transición CSS
    
    // 4. Deshabilita el scroll principal
    document.body.style.overflowY = 'hidden';
}

document.addEventListener('DOMContentLoaded', function() {

    // ----------------------------------------------------
    // 1. LÓGICA DE POP-UPS DE PREGUNTAS DINÁMICAS (AJUSTADO)
    // ----------------------------------------------------
    
    window.cerrarPopupManual = function() {
        document.getElementById('anuncioPopup').style.display = 'none';
        // Reinicia el contador para el siguiente pop-up
        clearInterval(intervaloAnuncio);
        intervaloAnuncio = setInterval(mostrarAnuncio, INTERVALO_ANUNCIOS);
    }


    // ----------------------------------------------------
    // 2. LÓGICA DEL MODAL DE INFORMACIÓN (CLIC EN IMAGEN)
    // ----------------------------------------------------

    const imagenesInteractivas = document.querySelectorAll('.imagen-interactiva');
    const infoModal = document.getElementById('infoModal');
    const modalTitulo = document.getElementById('modalTitulo');
    const modalTexto = document.getElementById('modalTexto');
    const modalFondoImagen = document.getElementById('modalFondoImagen');

    imagenesInteractivas.forEach(imgContainer => {
        imgContainer.addEventListener('click', function() {
            const info = this.getAttribute('data-info');
            const titulo = this.getAttribute('data-titulo');
            const imgSrc = this.querySelector('img').src; 

            modalTitulo.textContent = titulo;
            modalTexto.innerHTML = info; 
            modalFondoImagen.style.backgroundImage = `url('${imgSrc}')`;

            infoModal.style.display = 'block';
        });
    });

    window.cerrarInfoModal = function() {
        infoModal.style.display = 'none';
    };

    window.onclick = function(event) {
        if (event.target == infoModal) {
            cerrarInfoModal();
        }
    };


    // ----------------------------------------------------
    // 3. LÓGICA DE ANUNCIOS LATERALES (Solapas/Pestañas)
    // ----------------------------------------------------

    const solapas = document.querySelectorAll('.solapa-lateral');

    solapas.forEach(solapa => {
        const boton = solapa.querySelector('.solapa-boton');
        
        boton.addEventListener('click', (event) => {
            event.stopPropagation(); 
            
            // Cierra todas las otras solapas
            solapas.forEach(otherSolapa => {
                if (otherSolapa !== solapa) {
                    otherSolapa.classList.remove('abierta');
                }
            });

            // Abre o cierra la solapa actual
            solapa.classList.toggle('abierta');
        });
    });

    document.addEventListener('click', (event) => {
        solapas.forEach(solapa => {
            if (solapa.classList.contains('abierta') && !solapa.contains(event.target)) {
                solapa.classList.remove('abierta');
            }
        });
    });


    // ----------------------------------------------------
    // 4. LÓGICA DE APERTURA DE LIBRO REAL (AJUSTADO)
    // ----------------------------------------------------
    const cuerpoLibro = document.getElementById('cuerpoLibro');
    const tapaLibro = document.getElementById('tapaLibro');
    
    if (tapaLibro && cuerpoLibro) {
        tapaLibro.addEventListener('click', () => {
            cuerpoLibro.classList.add('libro-abierto');
            // Oculta la tapa al abrirse
            tapaLibro.style.display = 'none';
            
            // Permite el scroll después de abrir
            document.body.style.overflowY = 'auto';

            // Activa la secuencia de anuncios (10s para el primero, luego cada 25s)
            setTimeout(mostrarAnuncio, 10000); 
            intervaloAnuncio = setInterval(mostrarAnuncio, INTERVALO_ANUNCIOS); 
        });
    }
});