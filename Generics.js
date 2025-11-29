"use strict";
//Generics 
//Generics Function
//Generics interfaces
//Generics classes
// hum ek function banaate hain jo ki generics ka use karti hai//
//jo acccept koi bhi value
function logger(a) {
}
logger("mohit");
logger(12);
//here a is accepting alll the values data types but i want any data type of value into the functions this is problem
//hum ek function ko use krte wqt bta skte hai ki generics 
function abb(a) {
}
abb("hars");
//this is working doing above thing in functions and then after passing the value i can give the data type after which i can recieve the data of any data type
function log(val) {
    console.log(val);
}
log("He"); //this is the way of passing the values
log(34); //still it working as generics
function abbb(obj) { }
abbb({ name: "foo", age: 25, key: "gsdff" });
//Generics class 
class BottleMaker {
    constructor(key) {
        this.key = key;
    }
}
let b2 = new BottleMaker("Hey");
console.log(b1);
