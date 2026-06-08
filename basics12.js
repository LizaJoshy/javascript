//Abstraction
class Vehicle
{
    getwheels()
    {

    } //since function is abstract, we cannot create an object of the vehicle class
    
}

class Car extends Vehicle
{
    getwheels()
    {
        console.log('car has 4 wheels')
    }
}
let v=new Vehicle()
v.getwheels()
let c= new Car()
c.getwheels()