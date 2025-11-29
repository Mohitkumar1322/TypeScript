"use strict";
//Basic type 
//primitvie type (number ,string ,boolean)
// a=[1,2,4,5,3];
// b=a;
//b se akhri member hata do = [1,2,4,5];
//here a will not change as
//a=[1,2,4,5,3];
//[],{},() -> if any bracket put then value is reference
//else all value is primitve
// 12
// harsh 
// mohit 
// true
// {} -> reference
// [] ->reference
// () ->reference
// "apple" ->primitive
// var a=true; //->this is primitve value can be copied but reference we cant copy another method is used to copy
// var b = 69
// var c=b; // c is copy of b
// var ab=[1,2,3];
// var k=ab;  // k k andr ab agyaaa
//Primitive Types
//var is not used now it is only using let and const
// let a=12;
// a="mohit";
// console.log(a);
//3)  Arrays 
// let arr=[1,2,3,"harsh"]; //here array datatype is number and string
//  //blank array
//  let arrr:number[]=[1,2,3,4,];//-> only number of array
//  //4) Tuples
//  let arr2:[string,number] =["mohit",13];
//  //it means fixed size and tell the data type of what value should be there into this 
//5) Enums in TS
//it means enumeration 
var UserRoles;
(function (UserRoles) {
    UserRoles["ADMIN"] = "admin";
    UserRoles["GUESt"] = "guest";
    UserRoles["SUPER"] = "super";
})(UserRoles || (UserRoles = {}));
//in enumeration we can create any number of prototies and give value
var StatusCodes;
(function (StatusCodes) {
    StatusCodes["ABANDONED"] = "abondaned status code 500";
    StatusCodes["NOTFOUND"] = "404 is used";
})(StatusCodes || (StatusCodes = {}));
StatusCodes.NOTFOUND;
//ANY ,unknow ,VOID,NULL,undefinced ,NEVEr
//type batana variable ki
let a; //predefined value into a like only number is there
a = 12;
let b; //here type is any so that any data type cacn be come
b = 1;
//make sure type is not any in programming 
//Unknow DataType
let c;
c = 12;
c = "harsh";
//diff between any and unknow -> with any it can not check for anything but for unknow it will work as 
//Void or return type in a functions 
function abcddd() {
    return 5;
    //here number will return only number as return type is given
}
