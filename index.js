console.log("button");
const button = document.querySelector("#button");
button.onclick = () => {
  console.log("Botón Pulsado");
};
micontenedor.innerHTML = "<p>texto desde JS</p>";

micontenedor.classList.add("divContenido");

const botonlimpiar = document.querySelector ("")
botonlimpiar.onclick = () => {
  micontenedor.innerHTML = "<p>Contenido</p>";
  micontenedor.classList.remove("divContenido");
};
