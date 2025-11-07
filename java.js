// Task 1: Flexible String Manipulation
//  with Functions
let firstName = "kamryn"
let lastName = "smithers"

 function formatFullName (lastName, firstName) {

let firUp = firstName.charAt(0).toUpperCase () + firstName.slice(1).toLowerCase();
let lastUp = lastName.charAt(0).toUpperCase()+ lastName.slice(1).toLowerCase ();

return lastUp + " , " + firUp;
return lastName + " , " + firstName;

if (!firstName || !lastName) {
    return "Enter Your Name Neow";
    
}
 }
console.log(formatFullName(lastName, firstName))

//Task 2: Mathematical Operations 
// with Multiple Parameters
let price = 20
let quantity = 8
let taxRate = .10

function calcTotalCosts (price, quantity, taxRate ){
let total = (price * quantity) * (1 + taxRate);
return total;
}
console.log(calcTotalCosts(price, quantity, taxRate));


// Task Task 3: Functions with Conditional Logic
let age = 300
let isEmployed = true

function checkEli (age, isEmployed) {
    if (age >= 18 && isEmployed) {
        return "you are eligible";

    } else if ( age >= 18 && !isEmployed) {
        return "you are conditionally eligible"; 

    } else if (age < 18 ) {
        return "you are not eligible";

    } else {
        return "naw, playa";
    }
}
console.log(checkEli(age, isEmployed))


//  Foe 
let prices = 20
let quantitys = 8
let taxRates = .10
let discount = 10

function calcTotalCost (prices, quantitys, taxRates, discount ){
let total = (prices * quantitys * discount) * (1 + taxRates);
let subtotal = prices * quantitys;

if (discount) {
    subtotal -= discount;
}

return total;

}

console.log(calcTotalCost(prices, quantitys, taxRates, discount));