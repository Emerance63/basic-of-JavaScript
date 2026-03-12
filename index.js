//Basic Math
//Addition

let itemPrice=25;
let tax = 5;
let total1= itemPrice +tax;
console.log(total1);

//subtraction


let total2 =itemPrice - tax;
console.log(total2);

//multiplication

let total3 =itemPrice *tax;
console.log(total3);

//Division 

let total4= itemPrice /tax;
console.log(total4);

//power

let total5= itemPrice **tax;
console.log(total5);

//Modulus

let isEvent = 10 % 2;
console.log(isEvent);

let flourWeight =500;
let SugarWeight = 200;

//total grams
let total6 = flourWeight +SugarWeight;
console.log(total6 +"grams");

//Division of 3
let total7 = total6/3;
console.log(total7 + "grams");
//
let total8 =total7 % 3; 
console.log(total8);

//Assignment Operators

let bankBalance=1000;//initial balance
bankBalance+=500;
console.log(bankBalance+" "+'updated balance to be add 500');
bankBalance-=150;
console.log(bankBalance + " "+'updated balance to be subtracted by 150');
bankBalance*=2;
console.log(bankBalance +" "+'updated balance to be multiply by 2')

//Comparison Operators
let a =22;
let b ="22";

console.log(a==b);//strictly equality operator Number
let c =22;
let d ="22";

//strictly equality operator checks the value 

console.log(a===b);

//Examples

let userAge=21;
console.log(userAge==21);

console.log(userAge >=18)

console.log(userAge!==13)

//Logical Operator

let hasTicket = true;
let isVip = false;
// and condition

console.log(hasTicket&&isVip); //both  conditions must be true

//and condition
console.log(hasTicket|| isVip)//at least one condition 

//Example
let isUsername = true;
let isPassword = true;
let isAccontactive =false;
console.log(isUsername&&isPassword);

let cartTotal =100;
let ispremiumMember=true;
let hasDiscouncode=false;
let isFraudulent =false

console.log(cartTotal >100 ||ispremiumMember&& ! hasDiscouncode ||!isFraudulent )
