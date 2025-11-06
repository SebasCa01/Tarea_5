/*if, else*/
function validaremail() {
    const email = document.getElementById("inputemail").value
    let mensaje

    // Expresión regular básica para validar emails
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (email === "") {
        mensaje = "Por favor, ingrese un correo electrónico."
    } else if (!patron.test(email)) {
        mensaje = "El correo no es válido. Ejemplo: usuario@gmail.com"
    } else {
        mensaje = "Correo válido"
    }

    document.getElementById("resultadoemail").innerText = mensaje
}

/*switch*/
function validarmes() {
    const mes = document.getElementById("inputmes").value
    let numeromes

    switch (mes) {
        case "1":
            numeromes = "Enero"
            break
        case "2":
            numeromes = "Febrero"
            break
        case "3":
            numeromes = "Marzo"
            break
        case "4":
            numeromes = "Abril"
            break
        case "5":
            numeromes = "Mayo"
            break
        case "6":
            numeromes = "Junio"
            break
        case "7":
            numeromes = "Julio"
            break
        case "8":
            numeromes = "Agosto"
            break
        case "9":
            numeromes = "Septiembre"
            break
        case "10":
            numeromes = "Octubre"
            break
        case "11":
            numeromes = "Noviembre"
            break
        case "12":
            numeromes = "Diciembre"
            break
        default:
            alert("debe digitar un numero del 1 al 12")
            break
    }

    document.getElementById("resultadomes").innerText = numeromes
}

/*try catch*/
function validartexto() {
    const texto = document.getElementById("inputtipodato").value
    let mensaje

    try {
        if (texto === "") {
            throw "Por favor, ingrese algún texto.";
        }

        // Si contiene números
        const patron = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/; // solo letras y espacios
        if (!patron.test(texto)) {
            throw "Solo se permiten letras, no números ni símbolos.";
        }

        // Si todo está bien
        mensaje = "Texto válido";
    } 
    catch (error) {
        mensaje = error;
    }

    document.getElementById("resultadotexto").innerText = mensaje
}

/*for, while, do while*/
function listanumeros() {
    let mensaje = ""

    mensaje += "uso del for: "
    for (let i = 1; i <= 10; i++) {
        mensaje += i + (i < 10 ? ", " : "")
    }
    mensaje += "\n"

    mensaje += "uso del while: "
    let j = 10
    while (j >= 1) {
        mensaje += j + (j > 1 ? ", " : "")
        j--
    }
    mensaje += "\n"

    mensaje += "uso del do while: "
    let k = 10
    do {
        mensaje += k + (k < 20 ? ", " : "")
        k++
    } while (k <= 20)

    document.getElementById("resultadonumeros").innerText = mensaje
}


/*Asignación y comparación, Operadores aritmeticos, operadores logicos*/
function ejemplosOperadores() {
    let mensaje = "";

    // Asignación y comparación
    let a = 7, b = 3;
    mensaje += "Asignación y comparación:\n";
    mensaje += `a = ${a}, b = ${b}\n`;
    mensaje += `a == b → ${a == b}\n`;
    mensaje += `a === b → ${a === b}\n`;
    mensaje += `a > b → ${a > b}\n\n`;

    // Operadores aritméticos
    mensaje += "Operadores aritméticos:\n";
    mensaje += `a + b = ${a + b}\n`;
    mensaje += `a - b = ${a - b}\n`;
    mensaje += `a * b = ${a * b}\n`;
    mensaje += `a / b = ${a / b}\n`;
    mensaje += `a % b = ${a % b}\n\n`;

    // Operadores lógicos
    let x = true, y = false;
    mensaje += "Operadores lógicos:\n";
    mensaje += `x && y → ${x && y}\n`;
    mensaje += `x || y → ${x || y}\n`;
    mensaje += `!x → ${!x}\n`;

    document.getElementById("resultadoOperadores").innerText = mensaje;
}

/*Objeto Math y Number*/
function numeroelevado() {
    const num = document.getElementById("inputnumeroelevado").value;
    let mensaje;

    if (num === "") {
        mensaje = "Por favor, ingrese un número.";
    } else {
        const numero = Number(num);
        const resultado = Math.pow(numero, 2); 
        mensaje = `El número ${numero} elevado al cuadrado es ${resultado}`;
    }

    document.getElementById("resultadomath").innerText = mensaje;
}

/*Objeto date*/ 
function obtenerfecha() {
    const hoy = new Date();

    const dia = hoy.getDate();
    const mes = hoy.getMonth() + 1;
    const anio = hoy.getFullYear();

    const fechaFormateada = dia + "/" + mes + "/" + anio;

    document.getElementById("resultadofecha").innerText = "La fecha de hoy es: " + fechaFormateada;
}

/*Cadenas literales y Objeto String*/
function mostrarCadenas() {
    let mensaje = "";

    const cadenaLiteral = "Hola mundo";
    mensaje += "Cadena literal:\n";
    mensaje += cadenaLiteral + "\n";
    mensaje += "Tipo: " + typeof cadenaLiteral + "\n\n";

    const objetoString = new String("Hola mundo");
    mensaje += "Objeto String:\n";
    mensaje += objetoString + "\n";
    mensaje += "Tipo: " + typeof objetoString + "\n";

    document.getElementById("resultadocadena").innerText = mensaje;
}

/*Arreglo normal y tipada*/
function mostrarArreglos() {
    let mensaje = "";

    const arregloNormal = ["Manzana", "Sandía", "Pera", "Fresas", "Melocotón"];
    mensaje += "Arreglo normal:\n";
    mensaje += arregloNormal.join(", ") + "\n\n";

    // Arreglo tipado (por ejemplo, Int16Array = enteros de 16 bits)
    const arregloTipado = new Int16Array([10, 20, 30, 40, 50]);
    mensaje += "Arreglo tipado:\n";
    mensaje += arregloTipado.join(", ");

    document.getElementById("resultadoarreglos").innerText = mensaje;
}

/*DOM*/

function mostrarElementos() {

  const porId = document.getElementById("miDiv").textContent;

  const porEtiqueta = document.getElementsByTagName("p")[0].textContent;

  const porClase = document.getElementsByClassName("caja")[1].textContent;

  const porSelector = document.querySelector(".especial").textContent;

  const coleccion = document.getElementsByClassName("caja");
  let textoColeccion = "";
  for (let i = 0; i < coleccion.length; i++) {
    textoColeccion += `Elemento ${i + 1}: ${coleccion[i].tagName}<br>`;
  }

  document.getElementById("resultadoElementos").innerHTML = `
    <strong>Por ID:</strong> ${porId}<br>
    <strong>Por etiqueta:</strong> ${porEtiqueta}<br>
    <strong>Por clase:</strong> ${porClase}<br>
    <strong>Por selector CSS:</strong> ${porSelector}<br>
    <strong>Por colección:</strong><br>${textoColeccion}
  `;
}