const array = [2, 7, 1, 4, 10, 20, 17, 45]
let mayor = 0;

for (let i = 0; i < array.length; i++) {    
   for (let j = 1; j < array.length; j++) {
  if (array[i]<array[j]) {
              mayor=array[j];
      }else{
           mayor=array[i];
        } 
    }
}
console.log("el mayor es:", mayor);
    