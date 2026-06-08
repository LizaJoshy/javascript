const flag= false
if(flag){
    console.log("condition satisfied")
}
else{
    console.log("condition not satisfied")
}

let i=0
while(i<10){
    i++;
    console.log(i)
}

i=0
do{
i++;
console.log(i)
}
while(i<10);  // exit control statement

for(let j=1;j<=10;j++){
    console.log(j)
}

for(let k=1;k<=100;k++){
    if((k%2==0)&&(k%5==0)){
        console.log(k)
    }
}