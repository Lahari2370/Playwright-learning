class student
{
    setdetails(name,id,gra)

{
   this.sname=name;
   this.sid=id;
   this.grade=gra; 
}
display()
{
    console.log(this.sname,this.sid,this.grade)
}
}
let stu=new student();
stu.setdetails("john",84,'B');
stu.display();



