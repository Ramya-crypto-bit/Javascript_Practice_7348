//object is collection of properties
let person={//object can also have a function
    firstName:'Tim',
    lastName:'Joe',
    age: 24,
    fullName: function()
    {
        console.log(this.firstName+this.lastName)// this represents cueent object i.e person
    }


}

console.log(person.fullName())//function we need to put brackets
console.log(person.lastName)
console.log(person['lastName'])//a index we can declare in the both the ways

//reassigning the person first name 
person.firstName='Tim Dane'
console.log(person.firstName)
//if need to add one more property gender
person.gender='male'
console.log(person)
// if we want to delete the property of the object
delete person.gender
console.log(person)

//to check property exist in the object
console.log('gender' in person)
//to iterate the object

for(let key in person)//enhanced for loop 
{
    console.log(person[key])
}
//in object properties we can even include person
