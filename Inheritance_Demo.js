//super vor parent class
//the class which inherits the properties of other is known as Subclass (derived class, child class)
const Person=require('./Export_class')
class Pet extends Person{

    get Location()

    constructor(firstName,lastName){
        super(firstName,lastName)
    }

}