var marks=Array(6)// empty array

var marks=new Array(2,40,35,10,27,100)// data storing array

var marks=[20,40,35,10,27,100] // data storing array

console.log(marks[2])

marks[3]=14
console.log(marks)
console.log(marks.length)//length of array

marks.push(65)// to add an element at the end of the array
console.log(marks)

marks.pop()//deletes an element at the end of the array
console.log(marks)

marks.unshift(12)//to add an element at the begining of the array
console.log(marks)

marks.shift()//to remove an element from the begining of the array
console.log(marks)

console.log(marks.indexOf(100))// to find the index of the element of an array

console.log(marks.includes(100))// if an element is present in or not in an array present returns true else false

submarks=marks.slice(2,5)// 5th index will be excluded
console.log(submarks)

var sum=0
for(let i=0;i<marks.length;i++){
    console.log(marks[i])
    sum=sum+marks[i]
}
console.log("sum is ="+sum)

let total=marks.reduce((sum,mark)=>sum+mark,0)// 0 initial value of the sum is the variable,mark is the each element of marks
console.log("sum using reduce method="+total) // sum using reduce method

let average=marks.reduce((avg,m)=>avg+m/marks.length,0)
console.log("Average using reduce method="+average)// average using reduce method

let evenscores=[]
let  scores=[12,13,14,16]
for(let i=0;i<scores.length;i++)
{
    if(scores[i]%2==0)
    {
        evenscores.push(scores[i])
    }
}
console.log(evenscores)

// filter

let newfilterevenscores= scores.filter(score=>score%2==0)//each element of scores is score, scores is the array
console.log(newfilterevenscores)

//map method
let mappedarray=newfilterevenscores.map(score=>score*3)// each element multipled by 3 and give an array
console.log(mappedarray)

let totalvalue=mappedarray.reduce((sum,val)=>sum+val,0)
console.log(totalvalue)

//single line code

var scores1=[12,13,14,16]
let sumvalue=scores1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(sumvalue)

//sort method is used to sort the arrays in asc order
//strings

let fruits=["banana","mango","apple","grapes"]
console.log(fruits.sort())

//reverse method is used to sort the arrays in dsc order
console.log(fruits.reverse())

var scores2=[12,3,19,16,14]// may not work prop for numeric arrays it will not work but for string this sort and reverse work
console.log(scores2.sort())

console.log(scores2.sort((a,b)=>a-b))// difference method asc method
console.log(scores2.sort((a,b)=>b-a))//desc order
