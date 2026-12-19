"use strict";
var emp = {
    eid: 201,
    ename: "TS",
    esalary: 28682,
    display() {
        console.log(this.eid + "  " + this.ename + "  " + this.esalary);
    }
};
console.log(emp.eid);
console.log(emp.esalary);
console.log(emp.ename);
console.log(emp.display());
class c1 {
    x;
    y;
    a;
    b;
    sum() {
        return (this.x + this.y);
    }
    sub() {
        return (this.a - this.b);
    }
}
var c = new c1();
c.a = 100;
c.b = 200;
c.x = 10;
c.y = 20;
console.log(c.sum());
console.log(c.sub());
