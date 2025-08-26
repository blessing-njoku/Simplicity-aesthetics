// assignment operators
// logical operators
// ||,&&,|

// control flow
// if, if...else, if..else..if,switch
var name = 50;
if(name > 60){
  console.log("yes it is greater than 60");
}else if(name == 40){
  console.log("yes, i is equal to 40");
}else{
  console.log("no, it is not")
}

var age = "25";
if(age < 30){
  console.log("yes it is greater than 25"); 
}else{
  console.log("no, it is not less than 30");
}

var name = "Esther";
if(name = "abel"){
  console.log("yes it is esther");
}else if(name == 40){
  console.log("yes, i is equal to 40");
}else{
  console.log("no, it is not")
}


// tenary operators
// condition ? output when true: output when false
var result = name > 100? "yes it is" :"No its not";
console.log(result);


var subject ="maths";
var output = subject == "english" ? "yes it is maths" : " no it is not maths";
console.log(output);



// switch statement
let HerYear = 6000;

switch(HerYear){
  case 4000:
  console.log("yes it is 4000");
  break;
   case 2000:
  console.log("yes it is 4000");
  break;
  default:
    console.log("none is there");
    break;

}

let HerColor = "Blue";

switch(HerColor){
  case "Green":
  console.log("yes it is Blue");
  break;
   case "Brown":
  console.log("yes it is Brown");
  break;
  default:
    console.log("no color is present");
    break;

}

// local and global variable
// arrow function and function declaratiobn

// function declaration
function calculate(){
  console.log("yes");
}
calculate();

// arrow function 
const calc = () => {
  console.log("hello");
}
calc();

// grabbing element
const text1 = document.getElementsByTagName("h3");
var text2 = document.getElementsByClassName("lom");
let text3 = document.getElementById("sha");
let text4 = document.querySelectorAll("h1");
var text5 = document.querySelector("#sha");


let name1 = document.getElementsByTagName("p");
const name2 = document.getElementById("vel");
var name3 = document.getElementsByClassName("hello");
console.log("name2");

// for loop
for(let i = 0; i< 2; i++){
  console.log(i);
}

for(let k = 0; k< 8; k++){
  console.log(k);
}


// while loop
// initialization
let a = 0;
// condition
while (a < 12) {
  console.log(a);
  // increament
  a++;
}

let m = 0;
while (m < 10) {
  console.log(m);
  m++;
}

// do...while
// initialization
var z = 0;
do{
  console.log(z);
  // increament
  z++;
}while (z < 5);

var p = 0;
do{
  console.log(p);
  p++;
}while (p < 5);


const list = [1,2,3,4];
console.log(list.length);

console.log(text4);

for(let i = 0; i < list.length; i++){
  console.log(list[i]);
}

for(let i = 0; i < text4.length; i++){
  const items = text4[0];
  const items2 = text4[1];
  const items3 = text4[i];
  items3.style.background = "blue";
  items.style.color = "red";
  items2.style.color = "yellow";

}

const btn_available$123 = document.querySelector("button");

console.log(btn_available$123);

btn_available$123.addEventListener("click", () => {
  alert("hello")
});





