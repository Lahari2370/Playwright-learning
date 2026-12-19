class student{

constructor()
{
    let sname,smarks;
}

setname(name)
{
    this.sname=name;
}
getname()
{
    return this.sname;
}

setmarks(marks)
{
    this.smarks=marks;
}
getmarks()
{
    return this.smarks;
}
}
let stu=new student();
stu.setname("john");
stu.setmarks(45);

console.log(stu.getmarks(),stu.getname());