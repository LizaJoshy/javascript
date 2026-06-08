let day="tuesday"
console.log(day.length) 

let subday=day.slice(0,4)// excludes 4
console.log(subday)

console.log(day[1])

let splitday=day.split("s")// dividing one array into 2 arrays
console.log(splitday[0])
console.log(splitday[1])
console.log(splitday)// 2 of them come

let date="23"
let nextdate="27" // string values
let diff=parseInt(nextdate)-parseInt(date)
console.log(diff)

let newQuote=day+" is funday"
console.log(newQuote)
let val=newQuote.indexOf("day")
console.log(val)// tuesday

let value=newQuote.indexOf("day",5)// from 5th position check
console.log(value)

let count=0//how many days
while(val!==-1)
{
    console.log(val)
    count++;
    val=newQuote.indexOf("day",val+1)
}
console.log(count)
console.log(val)