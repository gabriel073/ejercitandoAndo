let numPares=[];
for(let num=1; num <= 100; num++){
    if(num % 2 === 0){
        numPares.push(num)
    }
}

console.log("Cantidad de numeros pares:", numPares.length);