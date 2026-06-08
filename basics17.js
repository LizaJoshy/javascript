//promise - is an object used to represent the completion or failure of an asynchronous operation
//3 states - fulfilled, rejected, pending

/*let promise=new Promise(function(resolve,reject)//resolve - fulfilled when promise is completed and reject if promise is rejected with an error
{

})*/
//resolve - then

const promise=Promise.resolve('hello welcome to obsqura')
promise.then(message=>
    {
        console.log(message)
    }
)

//error
new Promise((resolve, reject) => 
    {
        throw new Error("Something went wrong")
    
})
.then(result=>
    {
console.log(result)
})
.catch(error=>
    {
console.error(error.message)
})


new Promise((resolve,reject)=>
{
    setTimeout(()=>
        resolve("dataloaded"),1000
    )
})
.then(result=>
{
    console.log("Success",result)
}
)
.catch(error=>
{
    console.log("error",error)
}
)
.finally(()=>
{
    console.log("operation completed")
})

