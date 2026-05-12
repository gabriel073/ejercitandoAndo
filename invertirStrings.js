"use strict";
let strings= "metamorfosis";


//invert=  strings.split("").reverse().join("");


let invertido = "";
for (let i = strings.length - 1; i >= 0; i--) {
    invertido += strings[i];
}


console.log("String Original: ", strings)
console.log("Strings Invertidos: ", invertido)