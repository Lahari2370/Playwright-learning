//2D-Array
//Single-type
var flowers:number[][]=[[10,20],[20,40],[50,60]]
console.log(flowers);

//multi-type
var array1:(string | number)[][]=[[10,"chikki"],[20,"bikki"]]
console.log(array1)

//Accessing 2D array elements
console.log(flowers[2][0])

//Reading data from the array using looping
for(var i:number=0;i<flowers.length;i++)
{
    for(var j:number=0;j<flowers[i].length;j++)
    {
        console.log(flowers[i][j])
    }
}

//reading data by for in loop
for(var d in array1)
{
    for(var u in array1)
    {
        console.log(array1[d][u])
    }
}