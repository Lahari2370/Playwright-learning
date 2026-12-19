"use strict";
class Bank {
    RateofInterest;
    roi() {
        return this.RateofInterest;
    }
}
class BankA extends Bank {
    roi() {
        return 12.5;
    }
}
class BankB extends Bank {
    roi() {
        return 35.0;
    }
}
var a = new BankA();
console.log(a.roi());
var b = new BankB();
console.log(b.roi());
