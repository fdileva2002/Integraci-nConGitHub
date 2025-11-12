const jokes = [
  "—¿Qué le dice un 0 a un 8? —¡Bonito cinturón!",
  "Programador: '¡Funciona!' Jefe: '¿Y probaste con datos reales?' Programador: '...'",
  "—¿Cuál es el colmo de un jardinero? —Que siempre lo dejen plantado.",
  "Mi memoria es tan mala que a veces me olvido que tengo mala memoria.",
  "—¿Qué hace una abeja en el gimnasio? —¡Zum-ba!",
  "—¿Qué hace un pez? —Nada.",
  "—¿Cuál es el animal más antiguo? —La cebra, porque está en blanco y negro.",
  "—¿Qué le dice una impresora a otra? —¿Esa hoja es tuya o es una impresión mía?",
  "—¿Qué hace una vaca cuando sale el sol? —Sombra.",
  "—¿Qué hace un semáforo en el gimnasio? —Cambia de color."
];

let idx = 0;

const elText = document.getElementById("jokeText");
const elCounter = document.getElementById("jokeCounter");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");

function render() {
  elText.textContent = jokes[idx];
  elCounter.textContent = `${idx + 1} / ${jokes.length}`;
}

btnNext.addEventListener("click", () => {
  idx = (idx + 1) % jokes.length;
  render();
});
btnPrev.addEventListener("click", () => {
  idx = (idx - 1 + jokes.length) % jokes.length;
  render();
});

render();
