export

let num: number = 0
let sqrtnum: number = 0
let isPrime: boolean = true
let primeoutput: number[] = [];

//for(let i=2; i<=100; i++) {
for(let i=2; i<=100; i++) {
    num =i
    sqrtnum = Math.sqrt(num)
    //console.log("Square root of " + num + " is " + sqrtnum)
   
    for(let j=2; j<=sqrtnum; j++) {
        //console.log("Checking if " + num + " is divisible by " + j)
        isPrime = true
        if(num % j === 0) {
        isPrime = false
        break
        }   
    }
    if(isPrime) {
        console.log(num);
        primeoutput.push(num);
    }else {
        //console.log(num + " is not a prime number");
    }
}
console.log("Prime numbers between 1 and 100 are: " + primeoutput.join(", "));