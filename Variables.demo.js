//variables are loosely typed it store any kind of data, decide in run time which type of data it is 
const Person=require('./Export_class')// again here we can create object

let person=new person("Chris","Edward")
console.log(person.fullName())

//let, const --variable
let a =4
console.log(a)
console.log(typeof(a))

let b=235.6
console.log(typeof(b))

let c="Ramya"
console.log(typeof(c))

let d=true
console.log(typeof(d))
console.log(!d)
//null and undefined --- if we assign null value to a variable then it is null data type , if we don;t define anything to a var then it is undefined

let f=a+b
console.log(f)

//we cannot redeclare variable with let key word but possible with var
// var --global-if we decalre in global or functional level
var greet="Evening"
if(1==1)
{
    var greet="Afternoon"//here greet variable belongs to the global level
}
function add(a,b){
    var greet="Morning"
    return a+b
}

//let global level/block level






