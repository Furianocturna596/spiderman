new Glide('.glide', {
    type: 'carousel',
    startAt: 0,
    perView: 3,
    focusAt: 'center', // Esto es clave para el efecto de escala en el CSS
    gap: 40,
    breakpoints: {
        800: { perView: 2 },
        500: { perView: 1 }
    }
}).mount();