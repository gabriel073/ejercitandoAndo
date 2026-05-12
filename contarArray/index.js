
const arr = [10, 20, 30, 40];

const contarArray=(arr)=>{

let sumaTotal= 0;

for (let i = 0; i < arr.length; i++) {
       sumaTotal=sumaTotal + arr[i];    
}

return sumaTotal;
}

console.log('La suma total es:', contarArray(arr));
