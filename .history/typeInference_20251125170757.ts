//annotation 

//inference 
// let d = 12;
// //hrere we havent 
// let w:number|boolean;



// function ab(a:number,b:string){//type annotation
    
// }

//we can tell what can be there in object and that definition can be give in interference

interface User{
    name:string,
    email:string,
    password:string,
    gender?:string // this is option if passed in function or not it will not hamper
}

function getData(obj:User){
    obj.email;
    //object m bhi name,email,password hona chaiye
}
getData({name:"harsh",email:"mohit@",password:"kumar"});//here obj has user inteferrence;



//there is an function which accepting the obj inside it and then for that we need to create the interferernece of what type of object it needs to declare so above i cant pass obj inside the function it can only be done by interference


//Extending the interface 

interface mohit{
    name:string,
    email:string,
    password:string
}

//admin has its own property but also has value of the mohit interface as it extend that interface

interface Admin extends mohit{
    admin:boolean;


}

//intersection of interface if we create two interface with same name it will intersect and it has two both objects

//type Alliases

type sankhya =number;
let bg:sankhya; //this is type alliases we can create the own type 


type value =string|number|null;//this is the solution of type alliases

let ff:value;


