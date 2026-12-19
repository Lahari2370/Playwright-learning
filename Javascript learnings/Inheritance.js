class parent 
{
    a=100;
    m1()
    {
        console.log("this is m1 method");
    }
}
class child extends parent
{
    b=200;
    m2()
    {
    console.log("this is m2 method");
    }
}

c=new child();
console.log(c.a);
c.m1();
console.log(c.b);
c.m2();