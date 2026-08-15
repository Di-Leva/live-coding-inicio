// Vamos a construir la interactividad paso a paso durante la clase.
console.log("Un mensaje!");

console.log("Dos mensajes!");

const botonSaludo = document.querySelector("#boton-saludo");
const mensajeBienvenida = document.querySelector("#mensaje");
const miNombre = "Simón Servente";

const botonTema = document.querySelector("#boton-tema");


console.log(botonSaludo);

botonSaludo.addEventListener("click", function(){
    console.log("Hiciste click SALUDO");
    mensajeBienvenida.textContent = "Hola " + miNombre;
});

botonTema.addEventListener("click", function(){
    console.log("Hiciste click TEMA");
    document.body.classList.toggle("tema-oscuro")
});