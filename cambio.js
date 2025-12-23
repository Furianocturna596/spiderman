(function() {
    const iconos = document.getElementsByClassName("zoomIcon");
    const titulolugar = document.getElementById("titulolugar");
    const parrafolugar = document.getElementById("parrafolugar");
    const imagenlugar = document.getElementById("imagenlugar");
    const mapContainer = document.getElementById('map');
    const volverBtn = document.getElementById("volverMapa");

    const imagenes = [{
            imagen: 'img/edificio-2.jpg',
            titulo: 'Manhattan',
            parrafo: 'La ciudad de Manhattan es el corazón vibrante del mundo de Spider-Man. Desde las alturas de la Torre Avengers hasta los callejones del Bronx, Nueva York cobra vida con una fidelidad impresionante.',
        },
        {
            imagen: 'img/edificio-3.jpg',
            titulo: 'Edificios en Queens',
            parrafo: 'Queens se abre al jugador como una nueva zona para explorar. Es el hogar de la casa de la tía May en Forest Hills, conectando al héroe con sus raíces más profundas.',
        },
        {
            imagen: 'img/edificio-1.jpg',
            titulo: 'Edificios Icónicos',
            parrafo: 'Manhattan está repleto de edificios emblemáticos que mezclan el mundo real con el universo Marvel, como el Empire State y la Torre de los Avengers.',
        },
        {
            imagen: 'img/mar.jpg',
            titulo: 'Mares y Ríos',
            parrafo: 'El río Hudson y el East River dividen los distritos, ofreciendo vistas increíbles mientras te balanceas por la costa de una ciudad rodeada de agua.',
        },
        {
            imagen: 'img/calle-y.jpg',
            titulo: 'Calles de Nueva York',
            parrafo: 'Times Square y Broadway son el corazón latente de la ciudad, llenas de luces, pantallas gigantes y el tráfico constante que define la aventura neoyorquina.',
        }
    ];

    // Usamos Array.from para poder usar forEach, que es más limpio
    Array.from(iconos).forEach((icono, i) => {
        icono.addEventListener('click', function() {
            // Efecto Glitch al cambiar
            imagenlugar.classList.add('glitch-active');

            titulolugar.innerHTML = imagenes[i].titulo;
            parrafolugar.innerHTML = imagenes[i].parrafo;
            imagenlugar.src = imagenes[i].imagen;

            mapContainer.classList.add('zoomed');
            imagenlugar.style.display = "block"; // Aseguramos que se vea

            // Ocultar todos los iconos
            Array.from(iconos).forEach(icon => icon.style.display = "none");

            volverBtn.style.display = "flex";

            // Quitamos la clase glitch después de la animación
            setTimeout(() => {
                imagenlugar.classList.remove('glitch-active');
            }, 500);
        });
    });

    volverBtn.addEventListener("click", () => {
        mapContainer.classList.remove("zoomed");
        imagenlugar.style.display = "none";

        Array.from(iconos).forEach(icon => icon.style.display = "block");
        volverBtn.style.display = "none";
    });
})();