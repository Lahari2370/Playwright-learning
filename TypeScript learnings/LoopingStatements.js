"use strict";
//while loop
//1,2,3...10
var i = 0;
while (i <= 10) {
    console.log(i);
    i++;
}
//2,4,6,8,10
var a = 2;
while (a <= 10) {
    console.log(a);
    a += 2;
}
//10,9,8,7...1
var b = 10;
while (b > 0) {
    console.log(b);
    b--;
}
//Do-while loop
//1,2,3,4.....10
var z = 1;
do {
    console.log(z);
    z++;
} while (z <= 10);
//10,9,8,....1
var e = 10;
do {
    console.log(e);
    e--;
} while (e > 0);
//for loop
//1,2,3,4...10
for (var p = 1; p <= 10; p++) {
    console.log("Numbers are ", p);
}
//10,9,8,....1
for (var q = 10; q > 0; q--) {
    console.log(q);
}
//2,4,6,8,10
for (var r = 2; r <= 10; r += 2) {
    console.log(r);
}
//break
for (var s = 1; s <= 10; s++) {
    if (s == 5) {
        break;
    }
    console.log(s);
}
//continue
for (var s = 1; s <= 10; s++) {
    if (s == 5) {
        continue;
    }
    console.log(s);
}
