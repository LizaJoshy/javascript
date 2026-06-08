module.exports=class Person
{
    constructor(firstname,lastname)
    {
        this.firstname=firstname
        this.lastname=lastname
    }

    fullname()
    {
        console.log(this.firstname+this.lastname)
    }

    age=25
    get location()
    {
        return 'canada'
    }
}
/*
let person=new Person()
console.log(person.age)
console.log(person.location)

let personone=new Person("tim", "joseph")
console.log(personone.fullname())

let persontwo=new Person("chris","Johns")
console.log(persontwo.fullname())
*/