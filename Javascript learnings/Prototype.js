function student()
{
   this.sname="lahari";
   this.sid=89;
}
student.prototype.gender="female";
let stu1=new student();
console.log(stu1.sname,stu1.sid,stu1.gender);

let stu2=new student();
console.log(stu2.sname,stu2.sid,stu2.gender);

class Animal{
    constructor(name,color)
    {
        this.aname=name;
        this.acolor=color;
    }
    display()
    {
        console.log("this is animal details"+this.aname,this.acolor,this.age);
    }
}
Animal.prototype.getdetails=function()
                            {
                            this.display();
                            }
Animal.prototype.age=18;
let a=new Animal("dog","black");
a.getdetails();
