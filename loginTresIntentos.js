/* Ejercicio 3 — Mini sistema de intentos (nivel real)

👉 Este es MUY bueno (tipo login mejorado)

Consigna:

Simular un login pero con máximo 3 intentos

👉 Reglas:

Si falla:
→ “Intento 1/3”, “Intento 2/3”…
Si llega a 3:
→ “Cuenta bloqueada”
Si acierta:
→ “Bienvenido”
🧠 Pistas:
Necesitás un contador de intentos
Usar while o do...while
Cortar cuando:
acierta
o llega a 3
🚀 Por qué estos ejercicios

Te hacen entrenar:

🧠 pensamiento secuencial
🔁 loops reales
⚖️ comparaciones
🧩 lógica tipo backend

👉 Exactamente lo que te piden en entrevistas junior.

🎯 Cómo practicarlos (importante)

Hacé cada uno así:

Pensalo en español
Escribí pasos
Recién después código 
    
1- crear variable contador.
2- crear loop que mientras contador sea menor o igual a 3 siga. 
3- crear ingresar usuario y contraseña si alguno no es correcta salir y sumar en 1 al contador. 
4- si es correcto mostrar bienvenido.
5- si llega a 3 los intentos erroneos mostrar cuenta blockeada y salir de  programa. 
6- 
*/
const prompt = require('prompt-sync')();
let contador=0;
let usuario='admin';
let password='1234';

do{
    if (contador === 3) {       
      console.log('demasiados intentos Fallidos, Usuario Blockeado')
      return;
    }

let usuarioIng= prompt('ingresa usuario: ')
let pass= prompt('Ingresa password: ')
    if (usuarioIng !=  usuario || pass != password) {
        contador ++;
        console.log('Intento Fallido..', contador)
    }else{
          console.log('Ingresastre al Sistema, Bienvenido....😁')
          return
    }
  }while (contador <= 3);
