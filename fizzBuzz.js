/* Si divisible por 3 → "Fizz"
Si divisible por 5 → "Buzz"
Si ambos → "FizzBuzz" */

let numbers = [ 2, 3, 5, 8, 12, 15, 20, 23, 25, 28, 30, 40, 45, 48, 50]

for (let i = 0; i < numbers.length; i++) {
   if (numbers[i] %3 && numbers[i] %5 === 0) {
    console.log(numbers[i],': FizzBuzz')
   }else if (numbers[i] %3=== 0 ) {
    console.log(numbers[i],': Fizz')
   }else if (numbers[i] %5 === 0) {
    console.log(numbers[i],': Buzz')
   }
   
}
  console.log(" \n  fin del programa") 