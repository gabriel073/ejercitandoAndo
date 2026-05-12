const prompt = require('prompt-sync')();

    const user = 'admin';
    const pass = '1234';
    let passIngr='';
    let userIngr ='';


do{  
        userIngr = prompt("Ingrese su User, para loguearse:  ");
         passIngr =prompt("Ahora Ingrese su Password, para loguearse:  ");
    if (userIngr != user  || passIngr != pass) {    
 console.log('Datos ingresados Incorrectos...!')

}else{
     console.log('User Logued !!!')
     return;
}

}while (userIngr != user || passIngr != pass) 

