"use strict";
class Employee {
    id;
    name;
    salary;
    //Initialize the variables using constructor
    constructor(eid, ename, esalary) {
        this.id = eid;
        this.name = ename;
        this.salary = esalary;
    }
    //initialize variables using method
    setdata(eid, ename, esalary) {
        this.id = eid;
        this.name = ename;
        this.salary = esalary;
    }
    display() {
        console.log(this.id);
        console.log(this.name);
        console.log(this.salary);
    }
}
//Initialize variable using object variable
var emp = new Employee(106, "tata", 87392);
// emp.id=101
// emp.name="titi"
// emp.salary=20000;
//emp.setdata(105,"set",78268)
emp.display();
