//Named Function
function display()
{
    console.log("Named function")
}
display()

//Function with parameters and return type
function sum(x:number,y:number):number
{
    return x+y;
}
console.log(sum(10,20));

//Anonymous function
var greet=function()
{
    console.log("Anonymous Function")
}
greet()

//Anonymous function with parameters and return type
var add=function(a:string,b:string):string
{
    return a+b;
}
console.log(add("Type","Script"));

function greeting(name:string,age:string):string
{
    return name+" "+age
}
console.log(greeting("Hi","twelve"))
//console.log(greeting("Hi","twelve","thirteen"))
//console.log(greeting("Hi"))

//optional parameter
function greets(name:string,age?:string):string
{
    return name+" "+age
}
console.log(greets("Hi","twelve"))
//console.log(greets("Hi","twelve","thirteen"))
console.log(greets("Hi"))

//default parameter

function show(name:string,age:string="two"):string
{
    return name+" "+age
}
console.log(show("Hi","twelve"))
//console.log(show("Hi","twelve","thirteen"))
console.log(show("Hi"))

//Fat Arrow Function
var addition=(l:number,p:number):number=>
{
    return l+p
}
console.log(addition(60,80))

//Parameterless arrow function
var Print=()=>{

    console.log("Welcome to TS")
}
Print()
//for single statement no need for {} and return type
var Prints=()=>  console.log("no curly braces")
Prints()
var sub=(t:number,s:number) => t+s
console.log(sub(30,30))

//Rest parameters
function shows(name:string,...ages:string[])
{
    return name+" "+ages.join(",")
}
console.log(shows("Hi","twelve"))
console.log(shows("Hi","twelve","thirteen"));
console.log(shows("Hi"))
