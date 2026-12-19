let s="welcome";
console.log(s);

//concat
console.log(s.concat("to javascript").concat("programming"));

//substring
console.log(s.substring(0,3));
console.log(s.substring(3,7));

//charAt
console.log(s.charAt(2));

//replace
s1="welcome to java";
console.log(s1.replace("java","javascript"));

//split
console.log(s1.split());

//trim
s2="  Welcome  "
console.log(s2.trim());

//touppercase and tolowercase
s3="JAVAscript";
console.log(s3.toLowerCase());
console.log(s3.toUpperCase());

//number methods
n=12;
m=2.3;
o="5";
console.log(Number.isInteger(n));
console.log(Number.isInteger(m));
console.log(Number.isInteger(o));

//parseInt
let x="1352";
console.log(typeof(x));
console.log(typeof(Number.parseInt(x)));

//parseFloat
let y=13.52;
console.log(typeof(y));
console.log(typeof(Number.parseFloat(y)));

//tostring
let z=67;
console.log(typeof(z));
console.log(typeof(Number.toString(z)));