//declaring the array
let arr=new Array(20,30,40,50);
//let arr=[20,30,40,50];

//accessing the array
console.log(arr);
console.log(arr[2]);

//modifying the array
arr[0]=10;
console.log(arr);

//different var store in array
let cars=["volve","bmw","opel",24,true];
console.log(cars);
console.log(cars.length);

//objects created through array
let person1=
{
    name:"john",
    age:34
}
let person2=
{
    name:"tanu",
    age:90
}
let details=[person1,person2];
console.log(details);
console.log(details[0]);
console.log(details.length);

//looping through array elements
//using for loop
for(let i=0;i<=cars.length-1;i++)
{
    console.log(cars[i]);
}
//using for of loop
for(val of cars)
{
    console.log(val);
}
//recognise array using type of
console.log(typeof cars);
console.log(Array.isArray(cars));



