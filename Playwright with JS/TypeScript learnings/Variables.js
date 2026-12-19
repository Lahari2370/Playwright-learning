"use strict";
var y = 200;
function greet() {
    if (true) {
        var x = 100;
        let z = 300;
        console.log(x);
        console.log(z);
    }
    console.log(x);
    // console.log(z);//error--->let
}
//console.log(x);//error-->var
console.log(y); //ok
//var
var l = 10;
console.log(l);
var l = 20;
console.log(l);
var l = "Lahari";
console.log(l);
