let num=4;
isPrime=true;

for(let i=2;i<=Math.sqrt(num);i++)
{
    if(num%i===0)
    {
        isPrime=false;
        break;
    }
}
console.log(isPrime?"Prime" : "NotPrime")