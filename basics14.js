// this keyword useage
class Rectangle
{
    constructor(width,height)
    {
        this.width=width  // this keyword is used for declaring instance variable, through out accessablility we write it on inside the constructor
        this.height=height
    }
    findarea()
    {
        let area=this.height*this.width
        console.log("area of the rectangle"+area)
    }
    
}

let r=new Rectangle(10,20)
r.findarea()