//variable
export var x:string ="welcome";

//function
export function show():void
{
    console.log("This is show function...")
}
//class
export class C1
{
    a:number
    b:number
    constructor(a:number,b:number)
    {
        this.a=a;
        this.b=b;
    }
    add=()=>
    {
        return (this.a+this.b)
    }
}