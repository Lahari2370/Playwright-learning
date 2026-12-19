//if statement
let age=15;

if(age>=18)
{
    console.log("eligible to vote");
}

console.log("not eligible to vote");

//if else

let statuscode=200;

if(statuscode==200 && statuscode==400)
{
    console.log("response successfull");
}
else
{
    console.log("time out error");
}

//even or odd
num=19;
if(num%2==0)
{
    console.log("number is even")
}
else
{
    console.log("number is odd");
}

//largest of 3 numbers

let a=10,b=40,c=60;
if(a>b && a>c)
{
    console.log("a is greater")
}
else if(b>c && b>a)
{
    console.log("b is greater")
}
else
{
    console.log("c is greater")
}

//weekdays
let weekno=6;
if(weekno==1)
{
    console.log("Monday");
}
else if(weekno==2)
{
    console.log("Tuesday");
}
else if(weekno==3)
{
    console.log("Wednesday");
}
else if(weekno==4)
{
    console.log("Thursday");
}
else if(weekno==5)
{
    console.log("Friday");
}
else if(weekno==6)
{
    console.log("Saturday");
}
else if(weekno==7)
{
    console.log("Sunday");
}
else{
    console.log("non of the week");
}

//switch statement

let weekname="sunday";

switch(weekname)
{
    case "sunday":console.log("1"); break;
    case "monday":console.log("1"); break;
    case "tuesday":console.log("1"); break;
    case "wednesday":console.log("1"); break;
    case "thursday":console.log("1"); break;
    case "friday":console.log("1"); break;
    case "saturday":console.log("1"); break;
    default:console.log("non of the week");
}