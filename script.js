// =======================
// Funciones de cifrado
// =======================

// --- Cifrado César ---
function cifradoCesar(texto, shift) {
  const abc = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  let resultado = "";

  texto = texto.toUpperCase();

  for (let letra of texto) {
    if (abc.includes(letra)) {
      let pos = (abc.indexOf(letra) + shift) % abc.length;
      resultado += abc[pos];
    } else {
      resultado += letra;
    }
  }
  return resultado;
}

// --- Cifrado Vigenere ---
function cifrarVigenere(texto, clave) {
    let resultado = "";
    clave = clave.toUpperCase();
    let j = 0;

    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i].toUpperCase();
        if (letra.match(/[A-Z]/)) {
            let textoCode = letra.charCodeAt(0) - 65;
            let claveCode = clave[j % clave.length].charCodeAt(0) - 65;
            let cifrado = (textoCode + claveCode) % 26;
            resultado += String.fromCharCode(cifrado + 65);
            j++;
        } else {
            resultado += texto[i]; // respeta espacios, números, etc.
        }
    }
    return resultado;
}


// --- Cifrado Numeral ---
function cifradoNumeral(texto) {
  const abc = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  let resultado = [];

  texto = texto.toUpperCase();

  for (let letra of texto) {
    if (abc.includes(letra)) {
      resultado.push(abc.indexOf(letra) + 1);
    } else {
      resultado.push(letra);
    }
  }
  return resultado.join(" ");
}

// --- Cifrado Atbash ---
function cifradoAtbash(texto) {
  const abc = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  let resultado = "";

  texto = texto.toUpperCase();

  for (let letra of texto) {
    if (abc.includes(letra)) {
      let pos = abc.length - 1 - abc.indexOf(letra);
      resultado += abc[pos];
    } else {
      resultado += letra;
    }
  }
  return resultado;
}

// --- Cifrado Morse ---
function cifradoMorse(texto) {
  const morse = {
    A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".",
    F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
    K: "-.-", L: ".-..", M: "--", N: "-.", Ñ: "--.--", 
    O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...",
    T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
    Y: "-.--", Z: "--..", " ": "/"
  };

  texto = texto.toUpperCase();
  return texto.split("").map(l => morse[l] || l).join(" ");
}

// --- Cifrado Binario ---
function cifradoBinario(texto) {
  return texto.split("").map(l => l.charCodeAt(0).toString(2)).join(" ");
}

// =======================
// Conexión con HTML
// =======================
document.getElementById("BotonCifrar").addEventListener("click", () => {
  let texto = document.getElementById("1Frase").value;

  // Cesar
  let shift = parseInt(document.getElementById("Shifts").value) || 3;
  document.getElementById("Cesar").value = cifradoCesar(texto, shift);

  // Vigenere (clave fija por ahora: "CLAVE")
  let frase = document.getElementById("1Frase").value;
  let clave = document.getElementById("ClaveVigenere").value;
  document.getElementById("Vigenere").value = cifrarVigenere(frase, clave);
  // Numeral
  document.getElementById("Numeral").value = cifradoNumeral(texto);

  // Atbash
  document.getElementById("Atbash").value = cifradoAtbash(texto);

  // Morse
  document.getElementById("Morse").value = cifradoMorse(texto);

  // Binario
  document.getElementById("binario").value = cifradoBinario(texto);
});

// =======================
// Función copiar al portapapeles
// =======================
function copiarTexto(idCampo) {
  let campo = document.getElementById(idCampo);
  campo.select();
  campo.setSelectionRange(0, 99999); // soporte móviles
  navigator.clipboard.writeText(campo.value);

  alert("✅ Copiado: " + campo.value);
}
