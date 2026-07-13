const sobre = document.getElementById("sobre");
const musica = document.getElementById("musica");

let abierto = false;

// Abrir y cerrar el sobre
function abrirCarta() {

    if (!abierto) {

        sobre.classList.add("abierto");

        // Reproducir música
        musica.play().catch((e) => {
            console.log("No se pudo reproducir la música", e);
        });

        abierto = true;

    } else {

        sobre.classList.remove("abierto");

        abierto = false;

    }

}

// Crear pétalos de rosa
function crearPetalo() {

    const petalo = document.createElement("div");

    petalo.className = "petalo";
    petalo.innerHTML = "🌹";

    petalo.style.left = Math.random() * 100 + "vw";
    petalo.style.fontSize = (18 + Math.random() * 12) + "px";
    petalo.style.animationDuration = (6 + Math.random() * 4) + "s";
    petalo.style.opacity = Math.random() * 0.4 + 0.6;

    document.getElementById("petalos").appendChild(petalo);

    setTimeout(() => {
        petalo.remove();
    }, 10000);

}

// Crear un pétalo cada 350 ms
setInterval(crearPetalo, 350);