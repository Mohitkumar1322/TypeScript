//Class and Object

// class Device{
//     name="lg";
//     price=1200;
//     category="digital";
// }

// class Bottle{
//     radiues=120;
//     price=100;
//     color="white";
// }

// let d1=new Device();
// let d2=new Device();


//Constructor 
//factory -> Machine inside Factory -> cars making

//production from machine can be changed everytime 

//ek aise machine jo ki produce krri h  final consumable product usko hum constructor kehte 

//sanche padhte h upr se biscuit pr that is machine that giving shape this machine is constructor


class BottleMaker{
    constructor(public name:string,public price: number){//class ko chalane k baad constructor sabse phle chalta 
        //here machine is constructor and its molding the object with desired value
        this.name=name;

    }
}



let b1=new BottleMaker("Milton",1200);// consturctor use this and make it object 
let c2=new BottleMaker("King",320);





//This keyword 


class ac{
    name="harsh";
    //properties are made outside and then access inside

    //change name is method not a fundtion ,
    changeName(){
        this.name;
        //accessing the name by this.name as inside the class we can get the 

    }
}




//Access modifiers


class Bottle{
    constructor(public name:string){}// we can do private but still it can be run as it is TYPescirot but 
}

class MetalBottle extends Bottle{
    constructor(name:string){
        super(name); // super keyword is passing name value to parent so basically in  child we use super which passes the value to the super constructor mainly parent
    }

    getValue(){
        console.log(this.name);
    }
}
//object is created here 

let b4=new MetalBottle("chintal");
b4.getValue();




//Readonly property

class Car{
    constructor(public readonly name:string){
        this.name=name;
    }
}   
let c1=new Car("BMW");
//c1.name="Audi"; // cannot assign to read only property we cant give any other property to name as it is readonly





//Parameter properties

class Bike{
    //instead of defining property and then assigning value we can do it in single step using parameter properties
    constructor(public name:string, public price:number){}
}   

let b5=new Bike("KTM",1200000);






//optional properties

class Truck{
    constructor(public name:string, public price?:number){} // price is optional now
}

let t1=new Truck("Tata");
let t2=new Truck("Ashok Leyland",3000000);

//t1.price=2000000; // we can assign value later as it is optional property







//Getter Setters in TYPESCRIPT

//class k andr se value nikal kr de and setter tumse value lekr set karde class m

class Audi{
    constructor(public name:string,public age:number){
        
    }
    getName(){
            return this.name;
    }

    setName(value:string){
        this.name=value;
    }
    //here we can take the value that we can pass though the object creation and set the value to the object with new value with setName it will change the name inside getName() and this will now change the getname();
}


let u2= new Audi("mohit",23);



//Static Members 

class Hero{
    //static value can be access without new keywords initializesatin
    static version =1.0;
     static getRandomMember(){
        return Math.random();
    }
    
}
Hero.getRandomMember();
//we can get the getRandomnumber without initializeing the object


//Abstract CLass and methods

//whenever we create class we create a instance and we can use static members without initializing the instance

//paytm/phonepe is abstract identity 

class Payments{
    constructor(protected amount:number,protected account:number){

    }

    getValidatedAmount(amount:number){
        return this.amount>0;
    }
}

//this is essential class which emans base class which is required not necessary or anything

class Paytm extends Payments{

}


class cookingEssentials{
    constuctor(protected gas:number,public gasNAme:string){
        
    }
}