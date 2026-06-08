function greet(name,callback) //callback is a function
{
    console.log("hello" +name)
    callback();
}
function bye()
{
    console.log("bye")
}
greet("Liza",bye)

