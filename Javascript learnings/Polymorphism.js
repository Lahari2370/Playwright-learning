class shape
{
    draw()
    {
    return "this is shape";
    }
}
class circle extends shape
{
    draw()
    {
    return "this is circle";
    }
}
class triangle extends shape
{
    draw()
    {
    return "this is triangle";
    }
}
let s=new shape();
console.log(s.draw());

let c=new circle();
console.log(c.draw());

let t=new triangle();
console.log(t.draw());
