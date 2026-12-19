let text=  `{"employees" :[`+
`{"firstname":"john" ,"lastname":"marko"},`+
`{"firstname":"raja" ,"lastname":"rani"},`+
`{"firstname":"chinnu", "lastname":"tara"}]}`;

let obj=JSON.parse(text);
console.log(obj.employees[1].firstname+" "+obj.employees[1].lastname);

let data = '{"name": "mkyong", "age": 30, "address": {"streetAddress": "88 8nd Street", "city": "New York"}, "phoneNumber": [{"type": "home", "number": "111 111-1111"}, {"type": "fax", "number": "222 222-2222"}]}';

let obj1=JSON.parse(data);
console.log(obj1.name);
console.log(obj1["name"]);

console.log(obj1.address.streetAddress);
console.log(obj1["address"].streetAddress);

console.log(obj1.phoneNumber[1].number);
