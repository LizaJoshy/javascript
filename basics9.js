//Encapsulation

class Employee
{
    constructor(empid,empname,empsalary)
    {
        this.empid=empid
        this.empname=empname
        this.empsalary=empsalary
    }
    getempid()
    {
        return empid
    }
    setempid(empid)
    {
        this.empid=empid
    }
    getempname()
    {
        return empname
    }
    setempname(empname)
    {
        this.empname= empname
    }
        getempsalary()
    {
        return empsalary
    }
    setempsalary(empsalary)
    {
        this.empsalary=empsalary
    }

}

let employee=new Employee(1,"John",25000)
console.log(employee.empid)
console.log(employee.empname)
console.log(employee.empsalary)
employee.setempid(2)
console.log(employee)