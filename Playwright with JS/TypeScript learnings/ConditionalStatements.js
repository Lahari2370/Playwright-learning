"use strict";
//if-Statement
var person_age = 15;
if (person_age >= 18) {
    console.log("Eligible to vote");
}
else {
    console.log("Not eligible to vote");
}
//Multiple else-if
var a = 10;
var b = 20;
var c = 30;
if (a > b && a > c) {
    console.log("a is largest");
}
else if (b > a && b > c) {
    console.log("b is largest");
}
else {
    console.log("c is largest");
}
//ternary
var x = 100;
var y = 200;
x > y ? console.log("x is largest") : console.log("y is largest");
//else-if
var weekno = 10;
if (weekno == 1) {
    console.log("monday");
}
else if (weekno == 2) {
    console.log("tuesday");
}
else if (weekno == 3) {
    console.log("wednesday");
}
else if (weekno == 4) {
    console.log("Thursday");
}
else if (weekno == 5) {
    console.log("friday");
}
else if (weekno == 6) {
    console.log("saturday");
}
else if (weekno == 7) {
    console.log("sunday");
}
else {
    console.log("Invalid week number");
}
//switch
var weekday = "sunday";
switch (weekday) {
    case "sunday":
        console.log("1");
        break;
    case "monday":
        console.log("2");
        break;
    case "tuesday":
        console.log("3");
        break;
    case "wednesday":
        console.log("4");
        break;
    case "thursday":
        console.log("5");
        break;
    case "friday":
        console.log("6");
        break;
    case "saturday":
        console.log("7");
        break;
    default: console.log("Invalid weekday");
}
