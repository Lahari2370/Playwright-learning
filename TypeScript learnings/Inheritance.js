"use strict";
class student {
    name;
    constructor(name) {
        this.name = name;
    }
}
class studentA extends student {
    id;
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    show() {
        console.log(this.name);
        console.log(this.id);
    }
}
var a = new studentA("Type", 101);
a.show();
