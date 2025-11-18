/*Problema 1 */
function verificarEdad(){
    const edad = parseInt(document.getElementById("edad").value);
    let resultado;
    if(isNaN(edad)){
         mostrarAlertas('warning', "Por favor, ingresar un valor numerico para la edad");
            return;
    }
    if (edad > 1 && edad < 4) {
        resultado = "El niño puede ingresar al parque infantil gratis.";
    }
    else if (edad >= 4 && edad <= 8) {
       resultado = "El niño pagara 2 Dolares para ingresar.";
    }
    else if (edad >= 9 && edad <= 16) {
        resultado = "El niño pagara 5 Dolares para ingresar.";
    }
    else if (edad >= 17 && edad <= 35) {
        resultado = "El adulto pagara 7 Dolares para ingresar.";
    }
    else if (edad > 35) {
        resultado = "El adulto pagara 10 Dolares para ingresar.";
    }

    mostrarAlertas('success', `${resultado}`);
}


/* Problema 2 */ 
function clasificarCodigo() {
    const codigo = document.getElementById("codigo").value.toString(); 
    let pares = 0;
    let digito;
    let categoria;


    if (codigo.length !== 3 || isNaN(codigo)) {
        mostrarAlertas("warning", "Por favor, ingresar un código numérico de tres dígitos");
        return;
    }

    for (let i = 0; i < codigo.length; i++) {
        digito = parseInt(codigo[i]);

        if (digito % 2 == 0) {
            pares++;
        }
    }

  
    if (pares === 3) {
        categoria = "Director General";
    } else if (pares === 2) {
        categoria = "Directivo";
    } else if (pares === 1) {
        categoria = "Staff";
    } else {
        categoria = "Seguridad";
    }

    mostrarAlertas("success", `La categoria de los dígitos ingresados es: ${categoria}`);
}


/* Problema 3 */
function calcularPendiente(){
    let x1 = parseFloat(document.getElementById("x1").value);
    let y1 = parseFloat(document.getElementById("y1").value);
    let x2 = parseFloat(document.getElementById("x2").value);
    let y2 = parseFloat(document.getElementById("y2").value);

    
    if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
        mostrarAlertas('warning', "Complete todos los campos con valores numéricos.");
        return;
    }

    if (x2 === x1) {
        mostrarAlertas('danger', "La pendiente es indefinida (división entre 0).");
        return;
    }


    let m = (y2 - y1) / (x2 - x1);
   mostrarAlertas('success', `La pendiente m de la recta que pasa por los puntos es: ${m.toFixed(2)}`);
}




/* Problema 4 */
function determinarClima(){
  temp = parseFloat(document.getElementById("temperatura").value);
  humedad = parseFloat(document.getElementById("humedad").value);
  resultado = document.getElementById("resultado");

  if(isNaN(temp)|| isNaN(humedad)){
     mostrarAlertas('warning', "Por favor, completar todos los campos correctamente con valores numericos");
            return;
    }

        if (temp < 10) {
        resultado.textContent = "Clima frío.";
    } 
    else if (temp >= 10 && temp <= 25 && humedad < 60) {
        resultado.textContent = "Clima templado y seco.";
    } 
    else if (temp >= 10 && temp <= 25 && humedad >= 60) {
        resultado.textContent = "Clima templado húmedo.";
    } 
    else if (temp >= 26 && temp <= 35) {
        resultado.textContent = "Clima cálido.";
    } 
    else if (temp > 35) {
        resultado.textContent = "Clima caluroso extremo, mantente hidratado.";
    } 
    else {
        resultado.textContent = "Valores fuera de rango, verifica los datos.";
    }


}



 function mostrarAlertas(tipo,texto){
        const mensaje = document.getElementById("mensaje");
        mensaje.className = `alert alert-${tipo}`;
        mensaje.textContent = texto;
    }