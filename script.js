
const texto = document.getElementById("texto");
const boton = document.getElementById("boton");


boton.addEventListener("click", () => {
 
  texto.textContent = "¡El texto ha cambiado!";
  

  texto.style.color = "green";
  
 
  console.log("El texto fue cambiado exitosamente.");
});
