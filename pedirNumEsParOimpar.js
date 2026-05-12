const prompt = require('prompt-sync')();

let num = parseInt(prompt("Ingresa un numero para saber si es par o impar ", "\n") );

if(isNaN(num)){ 
        console.log("El valor ingresado no es un numero, hasta pronto", "👋")
        return
}
if(num % 2 === 0){
   return  console.log("El numero es par", "✅")
}else{
   return console.log("El numero es impar", "❌")
   
}