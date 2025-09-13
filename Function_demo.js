function add(a,b)
{
   return a+b
}
let sum=add(2,3)
console.log(sum)
//function do not have name that we call as Anynomous function

let SumofIntegers= function(c,d)
{
    return c+d
          
}
//we can write anonymous function without  writing function instead by writing =>

let sumOfNumbers=(c,d)=>
{
    return c+d
}
//can also write like this

let sumofNum=(c,d)=>c+d
console.log(SumofNum(2,3))


