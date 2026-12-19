let fruits=["mango","apple","banana","promo","papaya"];
console.log(fruits);

//tostring-returns the array elements in string format
console.log(fruits.toString());

//join--joining the elements with any char
console.log(fruits.join(" "));

//pop-remove the last element from the array
console.log(fruits.pop());
console.log(fruits);

//push-add element to the first index
console.log(fruits.push("dragon"));
console.log(fruits);

//shift-returns 1st element and shift all the elements to lower index
console.log(fruits.shift());
console.log(fruits);

//unshift-adds at the first and shift all the elements to upper index
console.log(fruits.unshift("papaya"));
console.log(fruits);

//sort-sort in asc or desc order
console.log(fruits.sort());

//concat-merge/join 2 or more arrays
let arr1=[12,23,45,67];
let arr2=[98,87,65,54];
let arr3=[29,37,46,67];
console.log(arr1.concat(arr2));
console.log(arr1.concat(arr2,arr3));

//delete-delete the element but remains the structure
delete fruits[1];
console.log(fruits);

//reverse-reverse the elements in array
fruits.reverse();
console.log(fruits);

//slice-returns the portion from the array
console.log(fruits.slice(1));