iconos = document.getElementsByClassName("zoomIcon");

console.log(iconos);


for (let index = 0; index < iconos.length; index++) {
    iconos[index].addEventListener('click', function() {
        let mapContainer = document.getElementById('map');
        
        if (!mapContainer.classList.contains('zoomed')) {
            mapContainer.classList.add('zoomed');
        } else {
            mapContainer.classList.remove('zoomed');
        }

        for (let i = 0; i < iconos.length; i++) {
            iconos[i].style.display = "none";
        }
    });
}


