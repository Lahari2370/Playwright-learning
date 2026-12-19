//tuple
var value:[number,string,number]=[100,"lahari",50000]

//Reading values from the tuple
console.log("Original Tuple")
console.log(value[0]);
console.log(value[1]);
console.log(value[2]);


//Add values into the tuple -push()

value.push(101,"ara",60000);
console.log("After adding values:"+value)

//removing values
value.pop();
console.log("After removing:"+value)

//updating value in tuple
value[1]="TypeScript"
console.log("After updating:"+value)

//Tuple arrays
var student:[number,string][]=[[101,"java"],[102,"type"],[103,"script"]]
console.log(student[0]);
console.log(student[1]);
console.log(student[2]);
