document.getElementById("tablaForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const numero = parseInt(document.getElementById("numero").value);
  const resultadoDiv = document.getElementById("resultado");

  resultadoDiv.innerHTML = ""; 

  if (numero < 1 || numero > 10 || isNaN(numero)) {
    resultadoDiv.innerHTML = "<p style='color:red;'>Error: Ingrese un número válido entre 1 y 10.</p>";
    return;
  }

  let suma = 0;
  let tablaHTML = "<h3>Tabla del " + numero + "</h3>";

  for (let i = 1; i <= 10; i++) {
    let producto = numero * i;
    suma += producto;
    tablaHTML += "<p>" + numero + " x " + i + " = " + producto + "</p>";
  }

  tablaHTML += "<h4>La suma total es: " + suma + "</h4>";
  resultadoDiv.innerHTML = tablaHTML;
});
