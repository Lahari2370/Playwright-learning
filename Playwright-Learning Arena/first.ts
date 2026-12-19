let name: String ="lahari";
let experience: boolean=true;
let age:number=24;
console.log(name);
console.log(experience);
console.log(age);

age=25;
console.log(age);

let statuscode:number=500;

if(statuscode === 200)
{
    console.log("test passed");
}
else if(statuscode === 400)
{
    console.log("test failed");
}
else
{
    console.log("not matched");
}
 let status:number[]=[200,300,600,500];
 for(let i:number=0;i<status.length;i++)
 {
    if(status[i] === 200)
    {
    console.log("test passed");
    }
    else{
        console.log("test failed");
    }
 }

 let codes: number[]=[200,300,600];
 let browsers: string[]=["firefox","chrome","edge"]
 let bools:boolean[]=[true,false];

 console.log(codes[0]);
 codes.push(700);
 console.log(codes);

 browsers.pop();
 console.log(browsers);

 console.log(codes.includes(100));

 //arrays
 let marks:number[]=[200,400,500,700];
marks.push(900);

for(let i:number=0;i<marks.length;i++)
{
    console.log(marks[i]);
}
console.log("Has 600",marks.includes(500));
console.log("total marks",marks.length);

//tuples
let employee:[number,string,boolean]=[23,"lahari",true];
console.log(employee);
employee.push("crocs");
console.log(employee);
employee.pop();
console.log(employee);

//objects
 let company:
 {
    id:number,
    name:string,
    department:string
 }
   = {
    id:101,
    name:"lahari",
    department:"hr"
 };
console.log(company.id);
console.log(company.name);
console.log(company.department);

type rates={
    id:number;
    name:string;
    department:string;
};
let rates1:rates={
    id:101,
    name:"lahari",
    department:"tt",
};
let rates2: rates = {
    id: 102,
    name: "Ravi",
    department: "Developer"
};

console.log(rates1.name);
console.log(rates2.name);

//function
function fun():void{
    console.log("hello world");
}
fun();
//function with parameters
function greet(status:boolean):void{
    if(status==true)
    {
        console.log("passed");
    }
    else{
        console.log("failed");
    }
}
greet(false)

function great(test:number):string{
    return test==200? "passed":"failed";
}
let result:string=great(800)
console.log(result);

function getresult(state:number):string{
    if(state>=200 && state<700)
    {
        return "API test passed"
    }
    else{
        return "API test failed";
    }
}
console.log(getresult(200));
console.log(getresult(900));
console.log(getresult(100));

let apiresult:string | number

apiresult=200;
console.log(apiresult);

apiresult="lahari";
console.log(apiresult);

//interface
interface apiresponse {
    message:string;
    apistatus:boolean;
};
let response:apiresponse={
    message:"thank you",
    apistatus:true
};

let resulted:string | boolean
resulted=response.message;
console.log("result", resulted)

resulted=response.apistatus;
console.log("this", resulted);

//try/catch
try{

let setsee:number=200;
if(setsee!==200)
{
    throw new Error("api response failed");

}
console.log("test failed");
}
catch(error)
{
    console.log("api test failed due to 500 error");
}
//promise,asyn,await
async function gmail(): Promise<number>
{
    return 200;
}
async function fname(): Promise<void>
{
   try {
        let statusCode: number = await gmail();

        if (statusCode === 200) {
            console.log("API test passed");
        } else {
            throw new Error("Unexpected status code");
        }
    } catch (error) {
        console.log("API test failed");
    }
}

fname()

//fetch

async function getapi(): Promise<void>
{
try{
    const res=await fetch("https://jsonplaceholder.typicode.com/users/1");
    if(res.status!==200)
    {
        console.log("test got passed");
    }
    else
    {
        console.log("test got failed");
    }
}
    catch(error)
    {
console.log("catched error");
    }
}
getapi();

async function checkEmployeeApi(statusCode:number):Promise<void>
{

    if(statusCode==200 || statusCode==201)
    {
        console.log("Test passed...");
    }
    else{
        console.log("Test failed...");
    }
}
checkEmployeeApi(200);
checkEmployeeApi(404);

