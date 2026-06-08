//async and await operations
//syntax
/*async function myfunction()
{
    const result=await somePromise();
    console.log(result)
}*/

//with await
const demo=async()=>
{
    let a=await "Hello,welcome to obsqura"
    console.log(a)
}
console.log(1)
demo()
console.log(2)

async function fetchdata()
{
    try
    {
let response=await fakeapicall()
console.log("datarecieved",response)
    }
    catch(error)
    {
        console.error("Error occured",error.message)
    }


}
function fakeapicall()
{
    return new Promise((_,reject)=>
    {
        setTimeout(()=>
        {
            reject(new Error("Failed to fetch data"))
        },1000)
    })
}
fetchdata()