'use strict'



//peactice function #1

// const num1 = Number(prompt("enter your number:"));


// function squar(a) {
//     return a * a
// }
// console.log(squar(num1));



//peactice function #2

// const num1 = Number(prompt("enter your number:"));

// function isEven(a) {
//     if (a % 2 === 0) {
//         console.log(`${a} is even`);

//     } else {
//         console.log(`${a} is odd`);
//     }
// }
// console.log(isEven(num1));



//peactice function #3


//function declaration
//  function calcAge1(birthday) {
//     return 2026 - birthday
// }
// console.log(calcAge1(2006)) //20



//function expression
// const calcAge2 = function (birthday) {
//     return 2026 - birthday
// }
// console.log(calcAge2(2007)) //19



//Arrow function

// const calcAge3 = birthday => 2026 - birthday;
// console.log(calcAge3(2008)) //18




//peactice function #4


//function declaration
// function average1(num1, num2) {
//     return (num1 + num2) / 2;
// }
// console.log(average1(5, 7));


//function expression
// const average2 = function (num1, num2) {
//     return (num1 + num2) / 2;
// }
// console.log(average2(5, 9));


//Arrow function
// const average3 = (num1, num2) => (num1 + num2) / 2;
// console.log(average2(10, 16));




//peactice function #5


// const calculateDiscount = (price, discount) => (price * discount) / 100;




// function calculateFinalOrice(price, discount) {
//     const discountAmount = calculateDiscount(price, discount);
//     return price - discountAmount;

// }

// const calculateFinalOrice = function (price, discount) {

//     const discountAmount = calculateDiscount(price, discount);
//     return price - discountAmount;
// }



// console.log(calculateFinalOrice(10000, 20));



//peactice function #6



// const calcAge = birthday => 2026 - birthday;

// const yearUntilRetirement = function (birthday, firstName) {
//     const age = calcAge(birthday);
//     const retirement = 65 - age;

//     if (retirement > 0) {

//         console.log(`${firstName} retired in ${retirement} years`);
//         return retirement;

//     } else {
//         console.log(`${firstName} has alraedy retired  `);
//         return -1;

//     }
// }

// console.log(yearUntilRetirement(2006, 'mahshid'));



//coding challange #functoin

// function calcAverage(a, b, c) {
//     return (a + b + c) / 3;
// }
// console.log(calcAverage(3, 4, 5));
// let scoreDolphin = calcAverage(44, 23, 71);
// let scoreKoala = calcAverage(65, 54, 49);
// console.log(scoreDolphin, scoreKoala);

// const checkWinner = function (avgDolphin, avgKoala) {

//     if (avgDolphin >= 2 * avgKoala) {
//         console.log(`Dolphin win (${avgDolphin} vs ${avgKoala})`);

//     } else if (avgKoala >= 2 * avgDolphin) {
//         console.log(`Dolphin win (${avgKoala} vs ${avgDolphin})`);

//     } else {
//         console.log(`no eam wins...`);

//     }
// }
// checkWinner(scoreDolphin, scoreKoala);
// checkWinner(576, 111); //submit by me

// scoreDolphin = calcAverage(44, 23, 71);
// scoreKoala = calcAverage(65, 54, 49);
// console.log(scoreDolphin, scoreKoala);
// checkWinner(scoreDolphin, scoreKoala)