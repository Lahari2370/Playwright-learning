class Test
{
    static a=10;
    b=20;

    static m1()
    {
        console.log("this is static m1 method");
    }
    m2()
    {
        console.log("this is non-static m2 method");
    }
}
//accessing the static variables and methods directly using class name
console.log(Test.a);
Test.m1();

// console.log(Test.b);
// Test.m2();

//accessing the non-static variables and methods using object
let test=new Test();
console.log(test.b);
test.m2();
