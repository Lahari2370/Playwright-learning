class Employee {

    id!: number;
    name!: string;
    salary!: number;
    //Initialize the variables using constructor
    constructor(eid:number,ename:string,esalary:number)
    {
        this.id=eid;
        this.name=ename;
        this.salary=esalary;
    }
    //initialize variables using method
setdata(eid:number,ename:string,esalary:number):void
{
    this.id=eid;
    this.name=ename;
    this.salary=esalary;
}
    display(): void {
        console.log(this.id)
        console.log(this.name)
        console.log(this.salary)
    }
}
//Initialize variable using object variable
var emp=new Employee(106,"tata",87392);
// emp.id=101
// emp.name="titi"
// emp.salary=20000;
//emp.setdata(105,"set",78268)
emp.display()