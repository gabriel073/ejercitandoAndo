let texto = "programacion";
 /*
// let contador=0;
  
for (let i = 0; i < texto.length; i++) {
    let letra = texto[i];     
 
    // el includes devuelve un booleano
    if ("aeiou".includes(letra)) {
      contador++;
    }

}
console.log("cantidad de vocales en texto:", contador)
*/

// Version contador con Objeto

let contador = {
  a: 0,
  e: 0,
  i: 0,
  o: 0,
  u: 0
};

for (let i = 0; i < texto.length; i++) {
  let letra = texto[i];

  if (contador[letra] !== undefined) {
    contador[letra]++;
  }
}

console.log("cantidad de vocales que aparece en texto: ", contador);