//polymorphism
class Marks
{
constructor(marks)
{
    this.marks=marks
}
display()
{
    
    console.log(this.marks)
}
}

class John extends Marks
{
    display()
    {
        this.marks=50;
        console.log(this.marks)
    }
}
let m=new Marks(100)
m.display()
let j=new John
j.display()