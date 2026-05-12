const prompt = require('prompt-sync')()

const user = 'admin';
const pass = '1234';

let userIngr = '';
let passIngr = '';

do{
userIngr = prompt('Ingrese su usuario, para Loguearse: ');
passIngr = prompt('Ingrese su password, para Loguearse: ');

if (userIngr != user || passIngr != pass) {
    console.log('Datos ingresados Incorrectos ...!');
}else{
    console.log('User Logued...!')
    return;
}
}while (userIngr != user || passIngr != pass) 