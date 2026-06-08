let person={
    firstname:"tim",
    lastname:"jo",
    age:24,
    fullname:function()
    {
        console.log(this.firstname+this.lastname)
    }
}
console.log(person.fullname())
console.log(person.lastname)
console.log(person['lastname'])
console.log(person.firstname)
person.firstname="tim dane"
console.log(person.firstname)
person.gender="male"
console.log(person)

delete person.gender
console.log(person)

console.log('gender' in person )
console.log('firstname' in person)

for(let key in person)
    {
    console.log(person[key])
}
console.log(person.fullname())


