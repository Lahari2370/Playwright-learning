class student
{
    constructor(name,id,grade)
    {
        this.sname=name;
        this.sid=id;
        this.sgrade=grade;
    }

    display()
    {
        console.log(this.sname,this.sid,this.sgrade)
    }
}
let stu=new student("john",26,'c');
stu.display();

let stu1=new student("mark",29,'A');
stu1.display();
