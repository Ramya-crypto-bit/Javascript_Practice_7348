class person{
    age=25
    get location(){ //defining property using the getter method, // it is just a propery not method
        return "canada"
    }

    //constructor is a method which executes by default when you create object of the class
    constructor(firstName,lastName){// this firstName and this last name is different the scope of this values is within the constructor, so we have to use this
        this.firstName=firstName// here this belongs to current class object , i.e person , firstName is current class property, this can accessible by entire class
        this.lastName=lastName
    }
    //methods
    fullName(){
        console.log(this.firstName, this.lastName)

    }

}
// to create object for a class

let person=new person("Tim","Joseph")
let person1=new person("chris","Jones")// we call object is instance of the claa
console.log(person.age)
console.log(person.location)
console.log(person.fullName())
console.log(person1.age)// age does not change hence we call it  as class property nont instance property 
// all the instance property call under the constructor
//// we call object is instance of the class, the values are changing based on the instance created hence we call instance variables or instance properties
// by using class we can create number of person and it used as common entity
//to call this file in another class for that we need to make public or export the class directly 
// module.export and in another file call the class using required keyword, I am foing in variables_demo file
