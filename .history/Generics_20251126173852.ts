//Generics 
//Generics Function

//Generics interfaces
//Generics classes

// hum ek function banaate hain jo ki generics ka use karti hai//
//jo acccept koi bhi value

function logger(a:any){

}
logger("mohit");
logger(12);

//here a is accepting alll the values data types but i want any data type of value into the functions this is problem


//hum ek function ko use krte wqt bta skte hai ki generics 

function abb<T>(a:T){//this is generics functions

}

abb<string>("hars");
//this is working doing above thing in functions and then after passing the value i can give the data type after which i can recieve the data of any data type

function log<T>(val:T){
    console.log(val);

}
log<string>("He"); //this is the way of passing the values

log(34); //still it working as generics


//Generics interfaces

interface halwaM<T>{
    name:string;
    age:number;
    key:T;

}

function abbb(obj:halwaM<string>){}

abbb({name:"foo",age:25,key:"gsdff"});


//Generics class 

class BottleMaker<T>{
    constructor(public key:T){}
}

let b2=new BottleMaker<string>("Hey");
console.log(b1);
