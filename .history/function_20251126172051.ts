function abcd():string{
    return "";

}
//this will return string so this is how function will be made


function ab(name:string , age:number,gender?:string){

}

ab("mohit",23,"male");
ab("kumar",32);

//Default Paramenters



function abd(name:string , age:number,gender:string="Gandu"){
    console.log(name,age,gender);

}

abd("mohit",23);
abd("kumar",32);



//Rest Parameters

function restPara(...arr2:number[]){
    console.log(arr2);

}
//here rest parameter will take multiple values as an array and store it in arr2
//calling 
restPara(2,3,4,5,2,1);

//spread operator 

var arr1=[2,3,4,5,6,7];

restPara(...arr1);
//here spread operator will spread the array elements and pass it to rest parameter function
//so rest parameter will take multiple values as an array and store it in arr2
//calling
//restPara(2,3,4,5,6,7);


//function overloading
function add(a:number,b:number):number;
function add(a:string,b:string):string;

function add(a:any,b:any):any{
    return a+b;
}

console.log(add(2,3));
console.log(add("mohit ","kumar")); 