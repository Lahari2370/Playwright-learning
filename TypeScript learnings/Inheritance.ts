class student
{
    name!:string
    constructor(name:string) {
        this.name=name;
    }
}
class studentA extends student
{
    id!:number
    constructor(name:string,id:number) {
        super(name);
        this.id=id;
    }
    show():void
    {
        console.log(this.name)
        console.log(this.id)
    }
}
var a=new studentA("Type",101)
a.show();