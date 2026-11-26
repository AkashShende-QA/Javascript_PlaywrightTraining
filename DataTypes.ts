

console.log(" Today i learn datatypes using Typescript ");

//1.number

console.log("------------1.Number-------------");

let age:number=100;
let timeout:number=200;
let statuscode:number=201;
console.log("Age is :",age);
console.log("Timeout is :"+timeout);
console.log(`Status code is :${statuscode}`);
console.log(typeof age);
console.log(typeof timeout);
console.log(typeof statuscode);

console.log("--------2.Boolean--------------");


let isActive:boolean=true;
let paymentcompleted:boolean=true
let statusActive:boolean=false;

console.log("Is active :"+isActive);
console.log("Is Payment completed ?:", paymentcompleted);
console.log(`Is status Active? : ${statusActive}`);
console.log(typeof isActive );

console.log("--------------3.String-------------");
let emailId:string=`Akash@gmail.com`;
console.log(`EmailID is : ${emailId}`);
console.log(typeof emailId);

console.log("----------4.Null-----------------");


//null: intentionanlly null value is empty
let browserName=null;
console.log(`browser name is :${browserName}`)
console.log(typeof browserName);//object


// variable declare without assigment the type & value of variable is underfined .

let browserVersion;
console.log(`browser Version is ${browserVersion}`);
console.log(typeof browserVersion);

//Typescript allow almost any type of DATA:

/*
USE CASE: 
typescript allow almost any type of data
*/

let bookingId:any;
bookingId=1234;
bookingId="Akash";
bookingId=true;
bookingId=null;
console.log(`booking ID is :${bookingId}`);//null
 
const studentId:any=101;

console.log(`Student is : ${studentId}`);

let x:any=10;
let n:number=x;
console.log(n);

console.log(n);
console.log(typeof n);

console.log(x);
console.log(typeof x);


//conmparing data  type 
if(typeof x==='number')
{
    console.log(typeof x);
    console.log(x);
}

console.log("---------------unknown Response------------------");

let responseData:unknown;
console.log(typeof responseData);//undefined 

responseData=1234;
responseData="Api Response";
console.log(typeof responseData);//string

// let y:string=responseData;




