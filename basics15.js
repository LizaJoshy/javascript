//closures and scopechain

function greet()
{
    let name="Liza"
    function displayname()
    {
        return "Hai"+" "+name
    }
    return displayname; //outer scope accessability closure functionality display
}

const g1=new greet()
console.log(g1)
console.log(g1())//since this is a function

let a=10//global scope
function outer() // closure 2nd prg
{
    const outerval="Hello" // outer scope
    function inner()
    {
        const val1="hi"// inner scope
        console.log(outerval)
        console.log(val1)
        console.log(a)// global
    }
    inner() //closure function
}
outer()