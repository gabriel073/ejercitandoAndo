// 🔵 Ejercicio 1 — Letra más repetida

const texto = 'Escarapela';
let contador = 0;
let yaContadas='';

let strMinusc= texto.toLocaleLowerCase();

for (let i = 0; i < strMinusc.length; i++) {
       if (yaContadas.includes(strMinusc[i])) {
        continue;
    }
    let contador = 0;

for (let j = 0; j < strMinusc.length; j++) {
      if (strMinusc[i]==strMinusc[j]) {
        contador ++;
      
     }
     
    }
    yaContadas = yaContadas + strMinusc[i];

}
let max = 0;
let letraMax = "";
 if (contador > max) {
   max = contador;
   letraMax = strMinusc[i];

    }
    console.log('la letra mas repetida es: ',strMinusc[k], maxIndex)
