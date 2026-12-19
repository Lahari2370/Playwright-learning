class Animal
{
    constructor(color)
    {
         this.color=color;
    }
    getcolor()
    {
        console.log("this is dog..."+this.color);
    }
}
class Dog extends Animal{

    constructor(color,food)
    {
        super(color);
        this.food=food;
    }
    getfood()
    {
        console.log("eating..."+this.food);
    }
    display()
    {
      this.getcolor();
        this.getfood();
    }
}
let d=new Dog("black","burger");
d.display();