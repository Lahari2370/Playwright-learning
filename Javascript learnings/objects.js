let person={

   firstname:"lahari",
   lastname:"mukkam",
   age:24,
   height:23.7,
   weight:89

};
//accessing the object properties
console.log(person["firstname"]);
console.log(person.age);

//adding the property
person["company"]="Nforecone";
console.log(person.company);

//updating the existing property
person["lastname"]="sweety";
console.log(person.lastname);

//delete the property
delete person["lastname"];
console.log(person.lastname);

//accessing all properties
for(let x in person)
{
    console.log(x);//return only property name
    console.log(person[x]);//return only the values
    console.log(x+"  "+"="+person[x]);//return all property names iwth values
}

let employee=
{
    empname:"lahari",
    empid:20,
    empsalary:25000,
    empdep:"QA",

bonus: function()
{
    return ((this.empsalary*10)/100);
}
};
console.log(employee.empid);
console.log(employee.bonus());