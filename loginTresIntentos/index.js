/*
Crear una simulacion de sistema login con el limite de 3 intentos al usuario
 */
const prompt = require('prompt-sync')()
let contador = 0;
let user = 'admin';
let pass = '1234';

do {

    if (contador ===3) {
        console.log('Demasiados intentos fallidos, Usuario Blockeado!')
        return
    }

    let userIng = prompt('Ingrese su usuario: ')
    let passIng = prompt('Ingrese su password: ')

    if (userIng != user || passIng != pass) {
        contador++;
        console.log('Intento fallido...', contador)
    }else{
        console.log('Ingresaste al Sistema, Bienvenido/a ....')
        return
    }
    
} while (contador <= 3);