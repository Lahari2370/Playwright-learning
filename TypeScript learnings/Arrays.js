"use strict";
//declaration and initialization
//Single-type
var fruits1 = ["mango", "apple", "banana"];
//or
var fruits2 = ["mango", "apple", "orange"];
//or
var fruits3;
fruits3 = ["orange", "apple", "banana"];
//Multi-type
var values = ["apple", 100, "orange", 150];
//or
var values1 = ["apple", 100, "papaya", 200];
console.log(fruits1);
console.log(fruits2);
console.log(fruits3);
console.log(values);
console.log(values1);
//accessing array elements by using index elements
console.log(fruits3[2]);
console.log(fruits3[4]);
//reading elements using the for loop
for (var i = 0; i <= fruits3.length; i++) {
    console.log(fruits3[i]);
}
//for of loop
for (var j in fruits3) {
    console.log(fruits3[j]);
}
