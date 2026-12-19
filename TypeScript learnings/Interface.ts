interface employee{

eid:number;
ename:string;
    esalary:number;

    display:()=>void

}
var emp:employee={
    eid:201,
    ename:"TS",
    esalary:28682,

    display():void
    {
        console.log(this.eid+"  "+this.ename+"  "+this.esalary)
    }
}
console.log(emp.eid)
console.log(emp.esalary)
console.log(emp.ename)
console.log(emp.display())


interface I1
{
    x:number
    y:number
    sum():number;
}
interface I2 extends I1
{
    a:number
    b:number
    sub():number;

}
class c1 implements I2
{
    x!:number;
    y!:number;
    a!:number;
    b!:number;
    sum():number
    {
        return(this.x + this.y)
    }
    sub()
    {
        return(this.a - this.b)
    }

}
var c=new c1();
c.a=100;
c.b=200;
c.x=10;
c.y=20;
console.log(c.sum());
console.log(c.sub());