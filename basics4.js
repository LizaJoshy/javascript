function add(a,b) // older method of writing a function, parametrized function
{
    return a+b
}
let sum=add(3,4) //function call has to be there
console.log(sum)

//Anonymous method, modern way of method it doesnt have any name

let sumofintegers=function(c,d) // variable storing
{
    return c+d
}
console.log(sumofintegers(2,3))

//Arrow functions

let sumofnumbers=(c,d)=>c+d // c+d what should be done
console.log(sumofnumbers(2,3))

