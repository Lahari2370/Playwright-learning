class Bank
{
    roi()
    {
        return 0;
    }

}
class AXIS extends Bank
{
    roi()
    {
        return 12.5;
    }
}
class SBI extends Bank
{
    roi()
    {
        return 34.6;
    }
}

let s=new SBI();
console.log(s.roi());

let a=new AXIS();
console.log(a.roi());