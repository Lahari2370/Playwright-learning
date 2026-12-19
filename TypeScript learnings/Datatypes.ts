//Number-
let x:number=20;
let y=30.5;
let z=0x37CF;
console.log(x+" "+y+" "+z);

//String
let sname:string="hello";
let sdept:string="QA"
console.log(sname+"Works in "+sdept)

//boolean
let a:boolean=true
console.log(a);

//void type
function greet():void
{
    console.log("Hi");
}

//null
var cno=null;
cno=400;
console.log(cno)

//undefined
var dname=undefined;
console.log(dname);

//any
var ename:any="lahari"
console.log(ename)
ename=100;
console.log(ename);

function add(p:any,q:any)
{
    console.log(p+q)
}
add(10,20)
add("Hi","Pappu")