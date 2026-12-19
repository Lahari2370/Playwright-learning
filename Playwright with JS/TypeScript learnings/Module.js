"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.C1 = exports.x = void 0;
exports.show = show;
//variable
exports.x = "welcome";
//function
function show() {
    console.log("This is show function...");
}
//class
class C1 {
    a;
    b;
    constructor(a, b) {
        this.a = a;
        this.b = b;
    }
    add = () => {
        return (this.a + this.b);
    };
}
exports.C1 = C1;
