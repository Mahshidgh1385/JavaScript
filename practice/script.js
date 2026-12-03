"use strict";

// Challange #1

// const Information = {
//   name: "mahshid",
//   age: 21,
//   educatoin: "computer-eng",
//   learned: true,
// };

// function getValus(obj) {
//   const typeInformation = [];

//   for (let key in obj) {
//     typeInformation.push(typeof obj[key]);
//   }

//   return typeInformation;
// }
// const userInfo = getValus(Information);

// console.log(userInfo);

//Chalange #2

// const product = {
//   name: "laptop",
//   price: 25000,
//   brand: "lenovo",
//   inStock: true,
// };

// function getProductInfo(obj) {
//   const result = [];

//   for (let key in obj) {
//     result.push(obj[key]);
//   }
//   return result;
// }

// const getInfo = getProductInfo(product);
// console.log(getInfo);

//Chalange #3

// const password = prompt("enter your password:");

// let hasNumber = false;

// for (let i = 0; i < password.length; i++) {
//   if (password[i] >= "0" && password[i] <= "9") {
//     hasNumber = true;
//   }
// }

// if (password.length < 8) {
//   console.log("password is too short");
// } else if (!hasNumber) {
//   console.log("password must contain a number");
// } else {
//   console.log("password is valid");
// }
